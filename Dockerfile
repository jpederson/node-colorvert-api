# colorvert-api
#
# Build:  docker build -t colorvert-api .
# Run:    docker run --rm -p 3000:3000 colorvert-api
# Try:    curl -s localhost:3000/cmyk/0/100/100/0
#
# Published: jamespederson85/colorvert-api (GitHub Actions, on a v* tag push).
# The Hub namespace comes from the DOCKERHUB_USERNAME secret, not this file.
# Every external input is pinned: the base digest, the Little-CMS commit, and the
# dependency tree via package-lock.json (npm ci). Bump the LCMS_REF arg on purpose,
# rebuild, and re-run the smoke test before tagging a release.
#
# Two stages so the compiler toolchain never ships: the final image carries only
# the transicc binary plus liblcms2, which is what the API actually executes.

FROM node:26-bookworm-slim@sha256:0042e17d232a87a2cd485be1da7900fca4d10a4ad11b29e9285da1d2e54798c9 AS lcms
ARG LCMS_REF=261092a3f0026a0f7b3075c5369fe2c647df3ebb
RUN apt-get update && apt-get install -y --no-install-recommends \
    git ca-certificates build-essential python3 \
    && rm -rf /var/lib/apt/lists/*
RUN git clone https://github.com/mm2/Little-CMS.git /tmp/lcms \
    && cd /tmp/lcms \
    && git checkout --quiet "$LCMS_REF" \
    && ./configure && make && make check && make install


FROM node:26-bookworm-slim@sha256:0042e17d232a87a2cd485be1da7900fca4d10a4ad11b29e9285da1d2e54798c9

WORKDIR /usr/src/app

# transicc + its only shared library. /usr/local/lib is already in ld.so.conf on
# Debian, but the linker cache is not rebuilt during a build, so the binary would
# exit with "liblcms2.so.2: cannot open shared object file" — which surfaces as
# "Cannot read properties of undefined (reading '0')" in colorvert/cmyk/lab.js.
COPY --from=lcms /usr/local/bin/transicc /usr/local/bin/transicc
COPY --from=lcms /usr/local/lib/liblcms2.so* /usr/local/lib/
RUN ldconfig && ldd /usr/local/bin/transicc | grep -q "liblcms2.so.2 =>" \
    || { echo "transicc cannot resolve liblcms2" >&2; exit 1; }

# dependencies first, so a source-only change does not reinstall them
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY . .

# unprivileged: nothing here needs root, and 3000 is above 1024
USER node

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD node -e "require('http').get('http://127.0.0.1:3000/hex/336699',r=>process.exit(r.statusCode===200?0:1)).on('error',()=>process.exit(1))"

CMD ["node", "server.js"]
