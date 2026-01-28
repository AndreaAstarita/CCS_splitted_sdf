/**
 * Copyright © 2016, 2017, Oracle and/or its affiliates. All rights reserved.
 */

var STC = STC || {};
STC.model = STC.model || {};

STC.model.account = function() {

};

/**
 * Find Account By Name
 * 
 * @param name
 * @returns null || {int}
 */
STC.model.account.prototype.findAccountByName = function(name) {
	if (!name) {
		throw nlapiCreateError("NAME_MANDATORY", "Name parameter is mandatory");
	}

	var accountId = null;

	var filters = [];
	filters.push(new nlobjSearchFilter("name", null, "is", name));
	var search = nlapiSearchRecord("account", null, filters, null);

	if (search) {
		accountId = search[0].getId();
	}

	return accountId;
};

/**
 * Create new account
 * 
 * @param name
 * @param type
 * @returns Account id
 */
STC.model.account.prototype.createAccount = function(name, type) {
	if (!name) {
		throw nlapiCreateError("NAME_MANDATORY", "Name parameter is mandatory");
	}

	if (!type) {
		throw nlapiCreateError("TYPE_MANDATORY", "Type parameter is mandatory");
	}

	var record = nlapiCreateRecord("account");
	record.setFieldValue("acctname", name);
	record.setFieldValue("accttype", type);

	var context = nlapiGetContext();
	var isOW = (context.getSetting("FEATURE", "SUBSIDIARIES") == "T");

	if (isOW) {
		record.setFieldValue("subsidiary", 1);
		record.setFieldValue("includechildren", "T");
	}

	return nlapiSubmitRecord(record, true, true);
};