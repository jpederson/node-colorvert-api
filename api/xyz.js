var cvert = require( "colorvert" );
var R = require( "./_respond" );

// xyz endpoint handler
module.exports = function( req, res ) {

	var parts = req.url.substring( 1 ).split( "/" );
	var xv = R.number( parts[ 1 ] ),
		yv = R.number( parts[ 2 ] ),
		zv = R.number( parts[ 3 ] );

	if ( !xv.ok || !yv.ok || !zv.ok ) {
		return R.fail( res, "xyz requires three numeric values x/y/z, e.g. /xyz/52/71/197" );
	}
	// XYZ here uses the module's 0-100-ish scale; allow generous headroom.
	if ( !R.inRange( xv.value, 0, 1000 ) || !R.inRange( yv.value, 0, 1000 ) || !R.inRange( zv.value, 0, 1000 ) ) {
		return R.fail( res, "xyz values must each be between 0 and 1000" );
	}

	cvert.xyz_to_all( parts[ 1 ], parts[ 2 ], parts[ 3 ], function( err, response ) {

		if ( err ) {
			return R.error( res, err );
		}

		console.log( "Converted xyz( " + parts[ 1 ] + ", " + parts[ 2 ] + ", " + parts[ 3 ] + " )." );
		return R.ok( res, response );

	});

};
