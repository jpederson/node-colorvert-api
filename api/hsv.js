var cvert = require( "colorvert" );
var R = require( "./_respond" );

// hsv endpoint handler
module.exports = function( req, res ) {

	var parts = req.url.substring( 1 ).split( "/" );
	var hv = R.number( parts[ 1 ] ),
		sv = R.number( parts[ 2 ] ),
		vv = R.number( parts[ 3 ] );

	if ( !hv.ok || !sv.ok || !vv.ok ) {
		return R.fail( res, "hsv requires three numeric values h/s/v, e.g. /hsv/197/100/87" );
	}
	if ( !R.inRange( hv.value, 0, 360 ) || !R.inRange( sv.value, 0, 100 ) || !R.inRange( vv.value, 0, 100 ) ) {
		return R.fail( res, "hsv requires h 0-360, s 0-100, v 0-100" );
	}

	cvert.hsv_to_all( parts[ 1 ], parts[ 2 ], parts[ 3 ], function( err, response ) {

		if ( err ) {
			return R.error( res, err );
		}

		console.log( "Converted hsv( " + parts[ 1 ] + ", " + parts[ 2 ] + ", " + parts[ 3 ] + " )." );
		return R.ok( res, response );

	});

};
