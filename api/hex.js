var cvert = require( "colorvert" );
var R = require( "./_respond" );

// hex endpoint handler
module.exports = function( req, res ) {

	var parts = req.url.substring( 1 ).split( "/" );
	var hex = parts[ 1 ];

	// validate: 3 or 6 hex digits
	if ( !hex || !/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test( hex ) ) {
		return R.fail( res, "hex must be 3 or 6 hex digits, e.g. /hex/00a0e0" );
	}

	cvert.hex_to_all( hex, function( err, response ) {

		if ( err ) {
			return R.error( res, err );
		}

		console.log( "Converted hex( " + hex + " )." );
		return R.ok( res, response );

	});

};
