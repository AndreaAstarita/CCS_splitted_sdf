/**
 * Copyright 2016 NetSuite Inc. User may not copy, modify, distribute, or re-bundle or otherwise make available this code.
 */

var Tax = Tax || {};
Tax = Tax || {};
Tax.Dao = Tax.Dao || {};

Tax.Dao.EngineSequence =  function EngineSequence(params) {
    try {
        if (!params) {
            throw nlapiCreateError('MISSING_PARAMETER', 'params is required!');
        }
        Tax.Dao.Record.call(this, params);
        this.recordType = 'customrecord_engine_sequence'; //for testing. set custom record type!
        this.fields = { // custom record properties
                name: 'name',
                type: 'custrecord_engine_sequence_type',
                meta: 'custrecord_engine_sequence_meta'
        };
    } catch (e) {
        params.errorHandler.handle(e, 'Tax.Dao.EngineSequence', 'ERROR');
    }
};
Tax.Dao.EngineSequence.prototype = Object.create(Tax.Dao.Record.prototype);

Tax.Dao.EngineSequence.prototype.ListObject = function ListObject(id) { // result object
	return {
		id: id,
		name: '',
		type: '',
		meta: ''
	};
};

Tax.Dao.EngineSequence.prototype.getSearchResult = function getSearchResult(params) {
    try {
        this.prepareSearch(params);
        return this.createList(this.search())[0];
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Dao.EngineSequence.prototype.getSearchResult', 'ERROR');
    }
};

Tax.Dao.EngineSequence.prototype.prepareSearch = function prepareSearch(params) {
    try {
        if (params) {
            this.params = params;
        }
        this.columns = [new nlobjSearchColumn(this.fields.name),
                        new nlobjSearchColumn(this.fields.type),
                        new nlobjSearchColumn(this.fields.meta)];
        if (this.params.name) {
            this.filters.push(new nlobjSearchFilter(this.fields.name, null, 'is', this.params.name));
        }

        if (this.params.type) {
            this.filters.push(new nlobjSearchFilter(this.fields.type, null, 'is', this.params.type));
        }
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Dao.EngineSequence.prototype.prepareSearch', 'ERROR');
    }
	
};

Tax.Dao.EngineSequence.prototype.rowToObject = function rowToObject(row) {
    try {
        if (!row) {
            throw nlapiCreateError('MISSING_PARAMETER', 'row is required!');
        }
        var engineSequence = new this.ListObject(row.getId());
        engineSequence.name = row.getValue(this.fields.name);
        engineSequence.type = row.getValue(this.fields.type);
        engineSequence.meta = JSON.parse(row.getValue(this.fields.meta));
        return engineSequence;
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Dao.EngineSequence.prototype.rowToObject', 'ERROR');
    }
};




