/**
 * Copyright © 2016, 2017, Oracle and/or its affiliates. All rights reserved.
 */

var STC = STC || {};
STC.library = STC.library || {};

STC.library.general = function() {

};

/**
 * Create hash string from input string
 * 
 * @param {string} input
 * @returns {string} hash
 */
STC.library.general.prototype.hashCode = function(input) {
	return input.split("").reduce(function(a, b) {
		a = ((a << 5) - a) + b.charCodeAt(0);
		return a & a;
	}, 0);
};

/**
 * Sort Object Parameters
 * 
 * @param object
 * @returns {object}
 */
STC.library.general.prototype.sortObject = function(object) {
	var keys = Object.keys(object);
	var result = {};

	keys.sort();

	for (var i = 0; i < keys.length; i++) {
		var key = keys[i];
		result[key] = object[key];
	}

	return result;
};