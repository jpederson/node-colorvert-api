// Shared helpers for the colorvert API handlers.
// Centralizes validation and response shaping so each endpoint stays tiny.

// 400 with a JSON body. Callers `return` immediately after invoking this.
function fail( res, message ) {
	console.log( "Invalid Input: " + message );
	res.status( 400 ).type( "application/json" ).send( JSON.stringify( { error: message }, null, 4 ) );
}

// 500 with a JSON body for a conversion/runtime error.
function error( res, err ) {
	console.log( "Conversion Error: " + err );
	res.status( 500 ).type( "application/json" ).send( JSON.stringify( { error: String( err ) }, null, 4 ) );
}

// 200 JSON for a successful conversion.
function ok( res, payload ) {
	res.type( "application/json" ).send( JSON.stringify( payload, null, 4 ) );
}

// Parse a required numeric path segment -> { ok, value }.
function number( raw ) {
	if ( raw === undefined || raw === null || raw === "" ) {
		return { ok: false };
	}
	var n = Number( raw );
	if ( !isFinite( n ) ) {
		return { ok: false };
	}
	return { ok: true, value: n };
}

function inRange( n, min, max ) {
	return n >= min && n <= max;
}

module.exports = { fail: fail, error: error, ok: ok, number: number, inRange: inRange };
