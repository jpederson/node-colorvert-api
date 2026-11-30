var cvert = require( "colorvert" );
var R = require( "./_respond" );

// cmyk endpoint handler
module.exports = function( req, res ) {

	var parts = req.url.substring( 1 ).split( "/" );
	var cv = R.number( parts[ 1 ] ),
		mv = R.number( parts[ 2 ] ),
		yv = R.number( parts[ 3 ] ),
		kv = R.number( parts[ 4 ] );

	if ( !cv.ok || !mv.ok || !yv.ok || !kv.ok ) {
		return R.fail( res, "cmyk requires four numeric values c/m/y/k, e.g. /cmyk/0/91/75/0" );
	}
	if ( !R.inRange( cv.value, 0, 100 ) || !R.inRange( mv.value, 0, 100 ) ||
			!R.inRange( yv.value, 0, 100 ) || !R.inRange( kv.value, 0, 100 ) ) {
		return R.fail( res, "cmyk values must each be between 0 and 100" );
	}

	cvert.cmyk_to_all( parts[ 1 ], parts[ 2 ], parts[ 3 ], parts[ 4 ], function( err, response ) {

		if ( err ) {
			return R.error( res, err );
		}

		console.log( "Converted cmyk( " + parts[ 1 ] + ", " + parts[ 2 ] + ", " + parts[ 3 ] + ", " + parts[ 4 ] + " )." );
		return R.ok( res, response );

	});

};
