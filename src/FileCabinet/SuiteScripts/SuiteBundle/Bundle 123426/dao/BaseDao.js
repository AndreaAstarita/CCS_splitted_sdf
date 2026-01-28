/**
 * Copyright © 2016, 2018, Oracle and/or its affiliates. All rights reserved. 
 */

var Tax = Tax || {};
Tax = Tax || {};
Tax.Dao = Tax.Dao || {};

Tax.Dao.Base = function Base(params) {
    this.params = params;
};

Tax.Dao.Base.prototype.prepareSearch = function prepareSearch(params) {
	//perform parameter validations here
	//perform pre-searching routines here, e.g. adding of filters
};

Tax.Dao.Base.prototype.search = function search() {
	return [];
};

Tax.Dao.Base.prototype.getSearchResult = function getSearchResult() {
	return null; //implement in subclass
};


Tax.Dao.Base.prototype.createList = function createList(rows) {
	try {
	    var list = [];
	    for (var i = 0; rows && i < rows.length; i++) {
	        list.push(this.rowToObject(rows[i]));
	    }
	    return list;
	} catch (e) {
	    this.params.errorHandler.handle(e, 'Tax.Dao.Base.prototype.createList', 'ERROR');
	}
};

Tax.Dao.Base.prototype.createMap = function createMap(rows) {
    try {
        var map = {};
        for (var i = 0; rows && i < rows.length; i++) {
            map[rows[i].getId()] = this.rowToObject(rows[i]);
        }
        return map;
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Dao.Base.prototype.createMap', 'ERROR');
    }
};

Tax.Dao.Base.prototype.getList = function getList(params) {
	try {
	    if (!params) {
            throw nlapiCreateError('MISSING_PARAMETER', 'params is required!');
        }
        this.prepareSearch(params);
		return this.createList(this.search());
	} catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Dao.Base.prototype.getList', 'ERROR');
    }
};

Tax.Dao.Base.prototype.getMap = function getMap(params) {
	try {
	    if (!params) {
            throw nlapiCreateError('MISSING_PARAMETER', 'params is required!');
        }
        this.prepareSearch(params);
		return this.createMap(this.search());
	} catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Dao.Base.prototype.getMap', 'ERROR');
    }
};

Tax.Dao.Base.prototype.getRecord = function getRecord(params) {
	try {
	    if (!params) {
            throw nlapiCreateError('MISSING_PARAMETER', 'params is required!');
        }
        if (!params.id) {
	        throw nlapiCreateError('MISSING_PARAMETER', 'params.id is required!');
	    }
	    var record = this.recordToObject(nlapiLoadRecord(this.recordType, params.id));
		return record;
	} catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Dao.Base.prototype.getRecord', 'ERROR');
    }
};

Tax.Dao.Base.prototype.ListObject = function ListObject(row) {
	return row;
};

Tax.Dao.Base.prototype.rowToObject = function rowToObject(row) {
    try {
        if (!row) {
            throw nlapiCreateError('MISSING_PARAMETER', 'row is required!');
        }
        return new this.ListObject(row);
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Dao.Base.prototype.rowToObject', 'ERROR');
    }
};

Tax.Dao.Base.prototype.recordToObject = function recordToObject(record) {
    try {
        if (!record) {
            throw nlapiCreateError('MISSING_PARAMETER', 'record is required!');
        }
        var objRecord = new this.ListObject(record.getId());
        for (var field in this.fields) {
            objRecord[field] = record.getFieldValue(this.fields[field]);
        }
        return objRecord;
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Dao.Base.prototype.recordToObject', 'ERROR');
    }
};













