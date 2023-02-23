/**
 * Copyright © 2016, 2017, Oracle and/or its affiliates. All rights reserved.
 */
var STC = STC || {};
STC.model = STC.model || {};

STC.model.taxschedules = function() {

};

/**
 * Get Tax Schedules ID
 * 
 * @returns Tax Schedule ID
 */
STC.model.taxschedules.prototype.getTaxSchedule = function() {
	var taxSchedule = this.findTaxSchedule();

	if (taxSchedule) {
		return taxSchedule;
	} else {
		throw nlapiCreateError("TAX_SCHEDULE_NOT_FOUND", "Tax Schedule was not found");
	}
};

/**
 * Find Tax Schedule
 * 
 * @returns null || taxScheduleID
 */
STC.model.taxschedules.prototype.findTaxSchedule = function() {
	var taxSchedule = null;
	var filters = [];
	var columns = [];

	var search = nlapiSearchRecord("taxschedule", null, filters, columns);

	if (search) {
		taxSchedule = search[0].getId();
	}

	return taxSchedule;
};