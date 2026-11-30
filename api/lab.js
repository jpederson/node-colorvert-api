var cvert = require( "colorvert" );
var R = require( "./_respond" );

// lab endpoint handler
module.exports = function( req, res ) {

	var parts = req.url.substring( 1 ).split( "/" );
	var lv = R.number( parts[ 1 ] ),
		av = R.number( parts[ 2 ] ),
		bv = R.number( parts[ 3 ] );

	if ( !lv.ok || !av.ok || !bv.ok ) {
		return R.fail( res, "lab requires three numeric values l/a/b, e.g. /lab/50/20/-30" );
	}
	if ( !R.inRange( lv.value, 0, 100 ) || !R.inRange( av.value, -128, 127 ) || !R.inRange( bv.value, -128, 127 ) ) {
		return R.fail( res, "lab requires l 0-100, a -128..127, b -128..127" );
	}

	cvert.lab_to_all( parts[ 1 ], parts[ 2 ], parts[ 3 ], function( err, response ) {

		if ( err ) {
			return R.error( res, err );
		}

		console.log( "Converted lab( " + parts[ 1 ] + ", " + parts[ 2 ] + ", " + parts[ 3 ] + " )." );
		return R.ok( res, response );

	});

};
