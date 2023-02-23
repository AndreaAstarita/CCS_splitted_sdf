/**
 * Copyright © 2016, 2018, Oracle and/or its affiliates. All rights reserved. 
 */

var Tax = Tax || {};
Tax = Tax || {};
Tax.Dao = Tax.Dao || {};

Tax.Dao.DeductAndNonDeductTaxCode =  function DeductAndNonDeductTaxCode(params) {
    try {
        Tax.Dao.TaxCode.call(this, params);
        this.recordType = 'salestaxitem';
        this.fields = {
            internalId: 'internalid',
            rate: 'rate',
            nonDeductibleParent: 'custrecord_4110_nondeductible_parent',
            purchaseTaxAccount: 'purchaseaccount',
            nonDeductibleExpenseAccount: 'custrecord_4110_nondeductible_account',
            taxAgency: 'taxagency'
        };
    } catch (e) {
        params.errorHandler.handle(e, 'Tax.Dao.DeductAndNonDeductTaxCode', 'ERROR');
    }
};
Tax.Dao.DeductAndNonDeductTaxCode.prototype = Object.create(Tax.Dao.TaxCode.prototype);

Tax.Dao.DeductAndNonDeductTaxCode.prototype.ListObject = function ListObject(id) { // result object
	return {
		id: id,
		internalId: '',
		rate: '',
		nonDeductibleParent: '',
		purchaseTaxAccount: '',
		nonDeductibleExpenseAccount: '',
		taxAgency: ''
	};
};

Tax.Dao.DeductAndNonDeductTaxCode.prototype.getSearchResult = function getSearchResult(params) {
    try {
        this.prepareSearch(params);
        return this.createMap(this.search());
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Dao.DeductAndNonDeductTaxCode.prototype.getSearchResult', 'ERROR');
    }
};

Tax.Dao.DeductAndNonDeductTaxCode.prototype.prepareSearch = function prepareSearch(params) {
    try {
        if (params) {
            this.params = params;
        }
        if (!this.params.transactionRecord) {
            throw nlapiCreateError('MISSING_PARAMETER', 'params.transactionRecord is required!');
        } else {
            var nexus = this.params.transactionRecord.getFieldValue('nexus');
            if (nexus) {
                var country = nlapiLookupField('nexus', nexus, 'country');
                this.filters.push(new nlobjSearchFilter('country', null, 'is', country, null, 0, 0, 0));
            }
        }
        //Checking for availability of ITR fields?!
        this.filters.push(new nlobjSearchFilter('custrecord_4110_non_deductible', null, 'is', 'T', null, 1, 0, 1));
        this.filters.push(new nlobjSearchFilter('custrecord_4110_nondeductible_parent', null, 'noneof', '@NONE@', null, 0, 1, 0));
        this.columns = [new nlobjSearchColumn(this.fields.internalId),
                        new nlobjSearchColumn(this.fields.rate),
                        new nlobjSearchColumn(this.fields.nonDeductibleParent),
                        new nlobjSearchColumn(this.fields.purchaseTaxAccount),
                        new nlobjSearchColumn(this.fields.nonDeductibleExpenseAccount),
                        new nlobjSearchColumn(this.fields.taxAgency)];
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Dao.DeductAndNonDeductTaxCode.prototype.prepareSearch', 'ERROR');
    }
	
};


Tax.Dao.DeductAndNonDeductTaxCode.prototype.rowToObject = function rowToObject(row) {
    try {
        if (!row) {
            throw nlapiCreateError('MISSING_PARAMETER', 'row is required!');
        }
        var deductAndNonDeductTaxCode = new this.ListObject(row.getId());
        deductAndNonDeductTaxCode.internalId = row.getValue(this.fields.internalId);
        deductAndNonDeductTaxCode.rate = (row.getValue(this.fields.rate) || '').replace('%', '');
        deductAndNonDeductTaxCode.nonDeductibleParent = row.getValue(this.fields.nonDeductibleParent);
        deductAndNonDeductTaxCode.purchaseTaxAccount = row.getValue(this.fields.purchaseTaxAccount);
        deductAndNonDeductTaxCode.nonDeductibleExpenseAccount = row.getValue(this.fields.nonDeductibleExpenseAccount);
        deductAndNonDeductTaxCode.taxAgency = row.getValue(this.fields.taxAgency);
        return deductAndNonDeductTaxCode;
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Dao.DeductAndNonDeductTaxCode.prototype.rowToObject', 'ERROR');
    }
};
