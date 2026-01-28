/**
 * Copyright 2016 NetSuite Inc. User may not copy, modify, distribute, or re-bundle or otherwise make available this code.
 */

var Tax = Tax || {};
Tax.Validator = Tax.Validator || {};

/**
 * Notional Tax Validator constructor - set all parameters of objects
 * 
 * @param params
 */

Tax.Validator.NotionalTax = function NotionalTaxValidator(params) {
	try {
		Tax.Validator.Generic.call(this);
		this.params = params;
	} catch (e) {
		params.errorHandler.handle(e, 'Tax.Validator.NotionalTax', 'ERROR');
	}
};

Tax.Validator.NotionalTax.prototype = Object.create(Tax.Validator.Generic.prototype);

/**
 * Test if the processor should be added to sequence
 * 
 * @returns {Boolean}
 */
Tax.Validator.NotionalTax.prototype.shouldInsertInSequence = function shouldInsertInSequence() {
	try {
		return this.checkFeatureEnabled('CUSTOMGLLINES') && this.itrExists() && this.isTransactionTypeValid() && this.isBookPrimary();
	} catch (e) {
		this.params.errorHandler.handle(e, 'Tax.Validator.NotionalTax.prototype.shouldInsertInSequence', 'ERROR');
	}
};

/**
 * Test if the functionality should run on this transaction type
 * 
 * @returns {Boolean}
 */
Tax.Validator.NotionalTax.prototype.isTransactionTypeValid = function isTransactionTypeValid() {
	try {
		return ['invoice', 'cashsale', 'creditmemo', 'cashrefund', 'vendorbill', 'check', 'expensereport', 'vendorcredit', 'journalentry', 'salesorder', 'purchaseorder']
				.indexOf(this.params.transactionRecord.getRecordType().toLowerCase()) > -1;
	} catch (e) {
		this.params.errorHandler.handle(e, 'Tax.Validator.NotionalTax.prototype.isTransactionTypeValid', 'ERROR');
	}
};

/**
 * Test if the book is primary
 * 
 * @returns {Boolean}
 */
Tax.Validator.NotionalTax.prototype.isBookPrimary = function isBookPrimary() {
	try {
		if (!this.params.book.isPrimary()) {
			return false;
		}
		return true;
	} catch (e) {
		this.params.errorHandler.handle(e, 'Tax.Validator.NotionalTax.prototype.isBookPrimary', 'ERROR');
	}
};

Tax.Validator.NotionalTax.prototype.canProcess = function canProcess() {
	return true;
};

/**
 * Test if the functionality should run on current line of transaction
 * 
 * @param customLineData
 * @returns {Boolean}
 */
Tax.Validator.NotionalTax.prototype.shouldProcessLine = function shouldProcessLine(customLineData) {
	try {
		if (!customLineData) {
			throw nlapiCreateError('MISSING_PARAMETER', 'customLineData is required!');
		}
        if (customLineData.itemType) {
            var disAllowedItemTypes = ['Description', 'Subtotal', 'Group', 'EndGroup']; //Group, EndGroup, Markup, Description, Subtotal
            if (disAllowedItemTypes.indexOf(customLineData.itemType) > -1) {
                return false;
            }
        }
		if (customLineData.hundredPercentNonDeductable) {
			return true;
	   }
		if (customLineData.postNotionalTax && customLineData.taxAccount1 && customLineData.taxAccount2 && customLineData.parent) {
			return true;
		}
		return false;
	} catch (e) {
		this.params.errorHandler.handle(e, 'Tax.Validator.NotionalTax.prototype.shouldProcessLine', 'ERROR');
	}
};
