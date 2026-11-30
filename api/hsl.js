var cvert = require( "colorvert" );
var R = require( "./_respond" );

// hsl endpoint handler
module.exports = function( req, res ) {

	var parts = req.url.substring( 1 ).split( "/" );
	var hv = R.number( parts[ 1 ] ),
		sv = R.number( parts[ 2 ] ),
		lv = R.number( parts[ 3 ] );

	if ( !hv.ok || !sv.ok || !lv.ok ) {
		return R.fail( res, "hsl requires three numeric values h/s/l, e.g. /hsl/196/100/43" );
	}
	if ( !R.inRange( hv.value, 0, 360 ) || !R.inRange( sv.value, 0, 100 ) || !R.inRange( lv.value, 0, 100 ) ) {
		return R.fail( res, "hsl requires h 0-360, s 0-100, l 0-100" );
	}

	cvert.hsl_to_all( parts[ 1 ], parts[ 2 ], parts[ 3 ], function( err, response ) {

		if ( err ) {
			return R.error( res, err );
		}

		console.log( "Converted hsl( " + parts[ 1 ] + ", " + parts[ 2 ] + ", " + parts[ 3 ] + " )." );
		return R.ok( res, response );

	});

};
