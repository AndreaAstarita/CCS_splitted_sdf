/**
 * Copyright 2016 NetSuite Inc. User may not copy, modify, distribute, or re-bundle or otherwise make available this code.
 */

var Tax = Tax || {};
Tax = Tax || {};
Tax.Dao = Tax.Dao || {};

Tax.Dao.Record =  function Record(params) {
    try {
        Tax.Dao.Base.call(this, params);
        this.recordType = '';
        this.id = null;
        this.columns = [];
        this.filters = [];
    } catch (e) {
        params.errorHandler.handle(e, 'Tax.Dao.Record', 'ERROR');
    }
	
};
Tax.Dao.Record.prototype = Object.create(Tax.Dao.Base.prototype);

Tax.Dao.Record.prototype.search = function search(params) {
    try {
        if (!this.recordType) {
            throw nlapiCreateError('INVALID_RECORD_TYPE', 'Please provide the name of the record.');
        }       
        return nlapiSearchRecord(this.recordType, this.id, this.filters, this.columns);
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Dao.Record.prototype.search', 'ERROR');
    }
};