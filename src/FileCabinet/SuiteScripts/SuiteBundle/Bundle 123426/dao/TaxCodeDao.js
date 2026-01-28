/**
 * Copyright 2016 NetSuite Inc. User may not copy, modify, distribute, or re-bundle or otherwise make available this code.
 */

var Tax = Tax || {};
Tax = Tax || {};
Tax.Dao = Tax.Dao || {};

Tax.Dao.TaxCode =  function TaxCode(params) {
    try {
        Tax.Dao.Record.call(this, params);
        this.recordType = 'salestaxitem';
        this.fields = {
                itemid: 'itemid',
                nexusCountry: 'nexuscountry',
                rate: 'rate',
                available: 'available',
                exempt: 'exempt',
                service: 'service',
                eccode: 'eccode',
                export: 'export',
                exclude: 'excludefromtaxreports',
                reverseCharge: 'reversecharge',
                parent: 'parent',
                import: 'custrecord_4110_import',
                government: 'custrecord_4110_government',
                capitalGoods: 'custrecord_4110_capital_goods',
                noTaxInvoice: 'custrecord_4110_no_tax_invoice',
                purchaserIssued: 'custrecord_4110_purchaser_issued',
                duplicate: 'custrecord_4110_duplicate',
                triplicate: 'custrecord_4110_triplicate',
                otherTaxEvidence: 'custrecord_4110_other_tax_evidence',
                cashRegister: 'custrecord_4110_cash_register',
                reducedRate: 'custrecord_4110_reduced_rate',
                superReduced: 'custrecord_4110_super_reduced',
                surcharge: 'custrecord_4110_surcharge',
                nonOperation: 'custrecord_4110_non_operation',
                noTaxCredit: 'custrecord_4110_no_tax_credit',
                electronic: 'custrecord_4110_electronic',
                specialTerritory: 'custrecord_4110_special_territory',
                unknownTaxCredit: 'custrecord_4110_unknown_tax_credit',
                suspended: 'custrecord_4110_suspended',
                nonTaxable: 'custrecord_4110_non_taxable',
                partialCredit: 'custrecord_4110_partial_credit',
                duty: 'custrecord_4110_duty',
                paid: 'custrecord_4110_paid',
                outsideCustoms: 'custrecord_4110_outside_customs',
                nonResident: 'custrecord_4110_non_resident',
                nonRecoverable: 'custrecord_4110_non_recoverable',
                reverseChargeAlt: 'custrecord_4110_reverse_charge_alt',
                nonDeductible: 'custrecord_4110_non_deductible',
                nonDeductibleParent: 'custrecord_4110_nondeductible_parent',
                category: 'custrecord_4110_category',
                parentAlt: 'custrecord_4110_parent_alt'
        };
    } catch (e) {
        params.errorHandler.handle(e, 'Tax.Dao.TaxCode', 'ERROR');
    }
};
Tax.Dao.TaxCode.prototype = Object.create(Tax.Dao.Record.prototype);

Tax.Dao.TaxCode.prototype.ListObject = function ListObject(id) { // result object
	return {
		id: id,
		itemid: '',
		nexusCountry: '',
		rate: '',
		available: '',
		exempt: '',
		service: '',
		eccode: '',
		export: '',
		exclude: '',
		reverseCharge: '',
		parent: '',
		import: '',
		government: '',
		capitalGoods: '',
		noTaxInvoice: '',
		purchaserIssued: '',
		duplicate: '',
		triplicate: '',
		otherTaxEvidence: '',
		cashRegister: '',
		reducedRate: '',
		superReduced: '',
		surcharge: '',
		nonOperation: '',
		noTaxCredit: '',
		electronic: '',
		specialTerritory: '',
		unknownTaxCredit: '',
		suspended: '',
		nonTaxable: '',
		partialCredit: '',
		duty: '',
		paid: '',
		outsideCustoms: '',
		nonResident: '',
		nonRecoverable: '',
		reverseChargeAlt: '',
		nonDeductible: '',
		nonDeductibleParent: '',
		category: '',
		parentAlt: ''
	};
};

//Tax.Dao.TaxCode.prototype.prepareSearch = function prepareSearch(params) {
//
//};
//
//Tax.Dao.TaxCode.prototype.rowToObject = function rowToObject(row) {
//    var details = new this.ListObject(row.getId());
//    details.name = row.getValue(this.fields.name);
//
//    return details;
//};










