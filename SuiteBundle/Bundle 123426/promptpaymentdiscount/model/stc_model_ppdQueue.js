/**
 * Copyright © 2016, 2017, Oracle and/or its affiliates. All rights reserved.
 */

var STC = STC || {};
STC.model = STC.model || {};

STC.model.queue = function() {

};

/**
 * Find first record from queue
 * 
 * @returns null || {object}
 */
STC.model.queue.prototype.findFirstFromQueue = function() {
	var result = null;

	var columns = [];
	columns.push(new nlobjSearchColumn("custrecord_stc_ppd_queue_preference").setSort(true));
	columns.push(new nlobjSearchColumn("custrecord_stc_ppd_queue_inserted").setSort());
	columns.push(new nlobjSearchColumn("custrecord_stc_ppd_queue_object"));

	var search = nlapiSearchRecord("customrecord_stc_ppd_queue", null, null, columns);

	if (search) {
		var line = {};
		line.id = search[0].getId();
		line.string = search[0].getValue("custrecord_stc_ppd_queue_object");

		result = line;
	}

	return result;
};

/**
 * Delete record from queue
 */
STC.model.queue.prototype.deleteFromQueue = function(recordid) {
	if (!recordid) {
		throw nlapiCreateError("RECORDID_MANDATORY", "RecordId parameter is mandatory");
	}

	nlapiDeleteRecord("customrecord_stc_ppd_queue", recordid);
};

/**
 * Add item to queue
 * 
 * @param dateString
 * @param object
 * @param preference
 * @returns recordId
 */
STC.model.queue.prototype.addToQueue = function(dateString, object, preference) {
	if (!dateString) {
		throw nlapiCreateError("DATESTRING_MANDATORY", "DateString parameter is mandatory");
	}
	if (!object) {
		throw nlapiCreateError("OBJECT_MANDATORY", "Object parameter is mandatory");
	}
	if (!preference) {
		throw nlapiCreateError("PREFERENCE_MANDATORY", "Preference parameter is mandatory");
	}

	var record = nlapiCreateRecord("customrecord_stc_ppd_queue");
	record.setFieldValue("custrecord_stc_ppd_queue_inserted", dateString);
	record.setFieldValue("custrecord_stc_ppd_queue_object", object);
	record.setFieldValue("custrecord_stc_ppd_queue_preference", preference);
	return nlapiSubmitRecord(record);
};