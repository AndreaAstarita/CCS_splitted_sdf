/**
 * Copyright © 2016, 2017, Oracle and/or its affiliates. All rights reserved.
 */

var STC = STC || {};
STC.model = STC.model || {};

STC.model.nexusConfiguration = function() {
	this.nexuses = {};
	this.nexusesOrdered = [];

	this._loadConfiguration();
};

/**
 * Get Configuration for Nexus
 * 
 * @param nexusID
 * @returns {object}
 */
STC.model.nexusConfiguration.prototype.getNexusConfiguration = function(nexusID) {
	if (this.nexuses[nexusID]) {
		return this.nexuses[nexusID];
	} else {
		throw nlapiCreateError("NEXUS_NOT_FOUND", "Nexus with " + nexusID + " wasn't found");
	}
};

/**
 * Get configuration for all nexuses
 * 
 * @returns {Array}
 */
STC.model.nexusConfiguration.prototype.getAllNexusesConfiguration = function() {
	return this.nexusesOrdered;
};

/**
 * Load configuration from custom record type
 */
STC.model.nexusConfiguration.prototype._loadConfiguration = function() {
	var configuration = {};
	var nexusesord = [];
	var nexuses = {};

	var columns = [];
	columns.push(new nlobjSearchColumn("custrecord_stc_nexusconf_nexus"));
	columns.push(new nlobjSearchColumn("custrecord_stc_nexusconf_sales"));
	columns.push(new nlobjSearchColumn("custrecord_stc_nexusconf_purchase"));
	columns.push(new nlobjSearchColumn("custrecord_stc_nexusconf_creditmemo"));

	var search = nlapiSearchRecord("customrecord_stc_nexus_configuration", null, null, columns);

	for ( var key in search) {
		var nexussetting = search[key];

		var result = {
			"nexusid" : nexussetting.getValue("custrecord_stc_nexusconf_nexus"),
			"internalid" : nexussetting.getId(),
			"sales" : (nexussetting.getValue("custrecord_stc_nexusconf_sales") == "T"),
			"purchase" : (nexussetting.getValue("custrecord_stc_nexusconf_purchase") == "T"),
			"creditmemo" : (nexussetting.getValue("custrecord_stc_nexusconf_creditmemo") == "T")
		};

		configuration[result.nexusid] = result;
	}

	var allNexuses = this._getAllNexuses();
	for ( var key in allNexuses) {
		var nexusobj = allNexuses[key];
		var nexus = {
			"nexusid" : nexusobj.nexusid,
			"internalid" : null,
			"sales" : false,
			"purchase" : false,
			"creditmemo" : false,
			"description" : nexusobj.description,
		};

		if (configuration[nexus.nexusid]) {
			var config = configuration[nexus.nexusid];
			nexus.internalid = config.internalid;
			nexus.sales = config.sales;
			nexus.purchase = config.purchase;
			nexus.creditmemo = config.creditmemo;
		}

		nexuses[nexus.nexusid] = nexus;
		nexusesord.push(nexus);

	}

	this.nexuses = nexuses;
	this.nexusesOrdered = nexusesord;
};

/**
 * Return all nexuses from account
 * 
 * @returns {Array}
 */
STC.model.nexusConfiguration.prototype._getAllNexuses = function() {
	var nexuses = [];

	var columns = [];

	columns.push(new nlobjSearchColumn("internalid", null, 'group'));
	columns.push(new nlobjSearchColumn("description", null, 'group').setSort());

	var search = nlapiSearchRecord("nexus", null, null, columns);
	for ( var key in search) {
		var nexusSearch = search[key];
		var nexus = {
			"nexusid" : nexusSearch.getValue("internalid", null, 'group'),
			"description" : nexusSearch.getValue("description", null, 'group'),
		};

		nexuses.push(nexus);
	}

	return nexuses;
};

/**
 * Submit nexus configuration
 * 
 * @param nexusObj
 */
STC.model.nexusConfiguration.prototype.submitNexus = function(nexusObj) {
	if (!nexusObj.hasOwnProperty("nexusid")) {
		throw nlapiCreateError("NEXUSID_MANDATORY", "Nexusid property is not set");
	}

	if (!nexusObj.hasOwnProperty("sales")) {
		throw nlapiCreateError("SALES_MANDATORY", "Sales property is not set");
	}

	if (!nexusObj.hasOwnProperty("purchase")) {
		throw nlapiCreateError("PURCHASE_MANDATORY", "Purchase property is not set");
	}

	if (!nexusObj.hasOwnProperty("creditmemo")) {
		throw nlapiCreateError("CREDITMEMO_MANDATORY", "Credit memo property is not set");
	}

	var savedNexus = this.nexuses[nexusObj.nexusid];

	if (savedNexus == null || savedNexus.internalid == null) {
		this._createNexusSettings(nexusObj);
	} else if (savedNexus.sales != nexusObj.sales || savedNexus.purchase != nexusObj.purchase || savedNexus.creditmemo != nexusObj.creditmemo) {
		this._saveNexusSettings(savedNexus.internalid, nexusObj);
	}
};

/**
 * Create new setting for nexus
 * 
 * @param nexusObj
 */
STC.model.nexusConfiguration.prototype._createNexusSettings = function(nexusObj) {
	if (!nexusObj.hasOwnProperty("nexusid")) {
		throw nlapiCreateError("NEXUSID_MANDATORY", "Nexusid property is not set");
	}

	if (!nexusObj.hasOwnProperty("sales")) {
		throw nlapiCreateError("SALES_MANDATORY", "Sales property is not set");
	}

	if (!nexusObj.hasOwnProperty("purchase")) {
		throw nlapiCreateError("PURCHASE_MANDATORY", "Purchase property is not set");
	}

	if (!nexusObj.hasOwnProperty("creditmemo")) {
		throw nlapiCreateError("CREDITMEMO_MANDATORY", "Credit Memo property is not set");
	}


	var record = nlapiCreateRecord("customrecord_stc_nexus_configuration");
	record.setFieldValue("custrecord_stc_nexusconf_nexus", nexusObj.nexusid);
	record.setFieldValue("custrecord_stc_nexusconf_sales", nexusObj.sales);
	record.setFieldValue("custrecord_stc_nexusconf_purchase", nexusObj.purchase);
	record.setFieldValue("custrecord_stc_nexusconf_creditmemo", nexusObj.creditmemo);
	nlapiSubmitRecord(record);

};

/**
 * Update Existing setting for nexus
 * 
 * @param internalid
 * @param nexusObj
 */
STC.model.nexusConfiguration.prototype._saveNexusSettings = function(internalid, nexusObj) {
	if (!internalid) {
		throw nlapiCreateError("INTERNALID_MANDATORY", "Internalid is mandatory parameter");
	}

	if (!nexusObj.hasOwnProperty("nexusid")) {
		throw nlapiCreateError("NEXUSID_MANDATORY", "Nexusid property is not set");
	}

	if (!nexusObj.hasOwnProperty("sales")) {
		throw nlapiCreateError("SALES_MANDATORY", "Sales property is not set");
	}

	if (!nexusObj.hasOwnProperty("purchase")) {
		throw nlapiCreateError("PURCHASE_MANDATORY", "Purchase property is not set");
	}

	if (!nexusObj.hasOwnProperty("creditmemo")) {
		throw nlapiCreateError("CREDITMEMO_MANDATORY", "Credit memo property is not set");
	}

	var record = nlapiLoadRecord("customrecord_stc_nexus_configuration", internalid);
	record.setFieldValue("custrecord_stc_nexusconf_sales", nexusObj.sales);
	record.setFieldValue("custrecord_stc_nexusconf_purchase", nexusObj.purchase);
	record.setFieldValue("custrecord_stc_nexusconf_creditmemo", nexusObj.creditmemo);
	nlapiSubmitRecord(record);

};