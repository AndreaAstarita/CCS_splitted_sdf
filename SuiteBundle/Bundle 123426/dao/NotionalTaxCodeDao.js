/**
 * Copyright © 2016, 2017, Oracle and/or its affiliates. All rights reserved.
 */

var Tax = Tax || {};
Tax = Tax || {};
Tax.Dao = Tax.Dao || {};

Tax.Dao.NotionalTaxCode = function NotionalTaxCode(params) {
	try {
		Tax.Dao.TaxCode.call(this, params);
		this.taxCodes = {};
		this.recordType = 'salestaxitem';
		this.fields = {
			internalId : 'internalid',
			rate : 'rate',
			postNotionalTaxAmount : 'custrecord_post_notional_tax_amount',
			taxDebitAccount : 'custrecord_notional_tax_debit_account',
			taxCreditAccount : 'custrecord_notional_tax_credit_account',
			notionalTaxDerivedFrom : 'parent',
			notionalTaxDerivedFrom_alt : 'custrecord_4110_parent_alt',
			iseccode : 'iseccode',
			isreversecharge : 'isreversecharge',
			country: 'country',
			isNonDeductible: 'custrecord_4110_non_deductible',
			taxType: 'taxtype',
			hundredPercentNonDeductable: 'custrecord_100_percent_non_deductable',
			nonDeductibleExpenseAccount: 'custrecord_4110_nondeductible_account'
		};
	} catch (e) {
		params.errorHandler.handle(e, 'Tax.Dao.NotionalTaxCode', 'ERROR');
	}
};
Tax.Dao.NotionalTaxCode.prototype = Object.create(Tax.Dao.TaxCode.prototype);

Tax.Dao.NotionalTaxCode.prototype.ListObject = function ListObject(id) { // result object
	return {
		internalId : '',
		rate : '',
		postNotionalTaxAmount : '',
		taxDebitAccount : '',
		taxCreditAccount : '',
		notionalTaxDerivedFrom : '',
		iseccode : '',
		isreversecharge : '',
		country : '',
		isNonDeductible: '',
		taxType: '',
		hundredPercentNonDeductable: '',
		nonDeductibleExpenseAccount: ''
	};
};

Tax.Dao.NotionalTaxCode.prototype.getSearchResult = function getSearchResult(params) {
	try {
		this.prepareSearch(params);
		return this.createMap(this.search());
	} catch (e) {
		this.params.errorHandler.handle(e, 'Tax.Dao.NotionalTaxCode.prototype.getSearchResult', 'ERROR');
	}
};

Tax.Dao.NotionalTaxCode.prototype.prepareSearch = function prepareSearch(params) {
	try {
		if (params) {
			this.params = params;
		}
		if (!this.params.taxcode) {
			throw nlapiCreateError('MISSING_PARAMETER', 'params.taxcode is required!');
		}

		this.filters.push(new nlobjSearchFilter('internalid', null, 'is', this.params.taxcode, null, 1, 0, 1));

		this.columns = [new nlobjSearchColumn(this.fields.internalId), new nlobjSearchColumn(this.fields.rate), new nlobjSearchColumn(this.fields.postNotionalTaxAmount),
				new nlobjSearchColumn(this.fields.taxDebitAccount), new nlobjSearchColumn(this.fields.taxCreditAccount), new nlobjSearchColumn(this.fields.notionalTaxDerivedFrom),
				new nlobjSearchColumn(this.fields.iseccode), new nlobjSearchColumn(this.fields.isreversecharge), new nlobjSearchColumn(this.fields.country),
				new nlobjSearchColumn(this.fields.isNonDeductible), new nlobjSearchColumn(this.fields.hundredPercentNonDeductable), new nlobjSearchColumn(this.fields.nonDeductibleExpenseAccount)];
	} catch (e) {
		this.params.errorHandler.handle(e, 'Tax.Dao.NotionalTaxCode.prototype.prepareSearch', 'ERROR', true);
	}

};

Tax.Dao.NotionalTaxCode.prototype.rowToObject = function rowToObject(row) {
	try {
		if (!row) {
			throw nlapiCreateError('MISSING_PARAMETER', 'row is required!');
		}
		var NotionalTaxCode = new this.ListObject(row.getId());
		NotionalTaxCode.internalId = row.getValue(this.fields.internalId);
		NotionalTaxCode.rate = row.getValue(this.fields.rate);
		NotionalTaxCode.postNotionalTaxAmount = row.getValue(this.fields.postNotionalTaxAmount);
		NotionalTaxCode.taxDebitAccount = row.getValue(this.fields.taxDebitAccount);
		NotionalTaxCode.taxCreditAccount = row.getValue(this.fields.taxCreditAccount);
		NotionalTaxCode.notionalTaxDerivedFrom = row.getValue(this.fields.notionalTaxDerivedFrom);
		NotionalTaxCode.iseccode = row.getValue(this.fields.iseccode);
		NotionalTaxCode.isreversecharge = row.getValue(this.fields.isreversecharge);
		NotionalTaxCode.country = row.getValue(this.fields.country);
		NotionalTaxCode.isNonDeductible = row.getValue(this.fields.isNonDeductible);
		NotionalTaxCode.taxType = row.getValue(this.fields.taxType);
		NotionalTaxCode.hundredPercentNonDeductable = row.getValue(this.fields.hundredPercentNonDeductable);
		NotionalTaxCode.nonDeductibleExpenseAccount = row.getValue(this.fields.nonDeductibleExpenseAccount);
		
		return NotionalTaxCode;
	} catch (e) {
		this.params.errorHandler.handle(e, 'Tax.Dao.NotionalTaxCode.prototype.rowToObject', 'ERROR', true);
	}
};

Tax.Dao.NotionalTaxCode.prototype.getTaxCodeData = function(taxCode) {
	var taxCodeObject = {};
	if (this.taxCodes[taxCode]) {
		taxCodeObject = this.taxCodes[taxCode];
	} else {
		this.params.taxcode = taxCode;
		var taxCodeRec = this.getResults(taxCode);

		taxCodeObject.taxAccount1 = taxCodeRec.taxDebitAccount;
		taxCodeObject.taxAccount2 = taxCodeRec.taxCreditAccount;
		taxCodeObject.postNotionalTax = taxCodeRec.postNotionalTaxAmount;
		taxCodeObject.parent = taxCodeRec.notionalTaxDerivedFrom;
		taxCodeObject.rate = 0;
		if (taxCodeObject.parent) {
			taxCodeObject.rate = parseFloat(nlapiLookupField("salestaxitem", taxCodeObject.parent, "rate"));
		}

		taxCodeObject.eccode = taxCodeRec.iseccode;
		taxCodeObject.reversecharge = taxCodeRec.isreversecharge;
		taxCodeObject.country = taxCodeRec.country;
		taxCodeObject.isNonDeductible = taxCodeRec.isNonDeductible;
		taxCodeObject.taxType = taxCodeRec.taxType;
		taxCodeObject.hundredPercentNonDeductable = taxCodeRec.hundredPercentNonDeductable =="T";
		taxCodeObject.nonDeductibleExpenseAccount = taxCodeRec.nonDeductibleExpenseAccount;

		this.taxCodes[taxCode] = taxCodeObject;
	}

	return taxCodeObject;
};

Tax.Dao.NotionalTaxCode.prototype.getResults = function(taxCode) {

	var fields = [];
	fields.push(this.fields.internalId);
	fields.push(this.fields.rate);
	fields.push(this.fields.postNotionalTaxAmount);
	fields.push(this.fields.taxDebitAccount);
	fields.push(this.fields.taxCreditAccount);
	fields.push(this.fields.notionalTaxDerivedFrom);
	fields.push(this.fields.notionalTaxDerivedFrom_alt);
	fields.push(this.fields.iseccode);
	fields.push(this.fields.isreversecharge);
	fields.push(this.fields.country);
	fields.push(this.fields.isNonDeductible);
	fields.push(this.fields.taxType);
	fields.push(this.fields.hundredPercentNonDeductable);
	fields.push(this.fields.nonDeductibleExpenseAccount);

	var lookup = nlapiLookupField("salestaxitem", taxCode, fields);
	
	var result = {};
	result.internalId = lookup[this.fields.internalId];
	result.rate = lookup[this.fields.rate];
	result.postNotionalTaxAmount = lookup[this.fields.postNotionalTaxAmount];
	result.taxDebitAccount = lookup[this.fields.taxDebitAccount];
	result.taxCreditAccount = lookup[this.fields.taxCreditAccount];
	result.notionalTaxDerivedFrom = lookup[this.fields.notionalTaxDerivedFrom] ? lookup[this.fields.notionalTaxDerivedFrom] : lookup[this.fields.notionalTaxDerivedFrom_alt];
	result.iseccode = lookup[this.fields.iseccode];
	result.isreversecharge = lookup[this.fields.isreversecharge];
	result.country = lookup[this.fields.country];
	result.isNonDeductible = lookup[this.fields.isNonDeductible];
	result.taxType = lookup[this.fields.taxType];
	result.hundredPercentNonDeductable = lookup[this.fields.hundredPercentNonDeductable];
	result.nonDeductibleExpenseAccount = lookup[this.fields.nonDeductibleExpenseAccount];

	
	return result;
};