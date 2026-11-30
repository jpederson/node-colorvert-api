var cvert = require( "colorvert" );
var R = require( "./_respond" );

// rgb endpoint handler
module.exports = function( req, res ) {

	var parts = req.url.substring( 1 ).split( "/" );
	var rv = R.number( parts[ 1 ] ),
		gv = R.number( parts[ 2 ] ),
		bv = R.number( parts[ 3 ] );

	if ( !rv.ok || !gv.ok || !bv.ok ) {
		return R.fail( res, "rgb requires three numeric values r/g/b, e.g. /rgb/0/160/224" );
	}
	if ( !R.inRange( rv.value, 0, 255 ) || !R.inRange( gv.value, 0, 255 ) || !R.inRange( bv.value, 0, 255 ) ) {
		return R.fail( res, "rgb values must each be between 0 and 255" );
	}

	cvert.rgb_to_all( parts[ 1 ], parts[ 2 ], parts[ 3 ], function( err, response ) {

		if ( err ) {
			return R.error( res, err );
		}

		console.log( "Converted rgb( " + parts[ 1 ] + ", " + parts[ 2 ] + ", " + parts[ 3 ] + " )." );
		return R.ok( res, response );

	});

};
