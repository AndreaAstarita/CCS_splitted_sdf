/**
 * Copyright © 2016, 2018, 2019 Oracle and/or its affiliates. All rights
 * reserved.
 */

var Tax = Tax || {};
Tax.Processor = Tax.Processor || {};

/**
 * Notional Tax Processor constructor - set all parameters of objects
 * 
 * @param {object}
 *            params
 */

Tax.Processor.NotionalTax = function NotionalTaxProcessor(params) {
	try {
		if (!params) {
			throw nlapiCreateError('MISSING_PARAMETER', 'params is required!');
		}
	} catch (e) {
		throw e;
	}

	try {
		Tax.Processor.Generic.call(this, params);
		this.processorName = 'Notional Tax';
		this.validator = this.params.validator;

		var notionalDaoParams = {
			errorHandler : this.params.errorHandler
		};
		this.notionalTaxCodeDao = new Tax.Dao.NotionalTaxCode(notionalDaoParams);
		this.taxCodes = {};
		this.customGLLinesBuffer = {};
	} catch (e) {
		params.errorHandler.handle(e, 'Tax.Processor.NotionalTax', 'ERROR');
	}
};

Tax.Processor.NotionalTax.prototype = Object.create(Tax.Processor.Generic.prototype);

/**
 * Main function of processor Check all lines of transaction and add custom GL
 * lines
 */
Tax.Processor.NotionalTax.prototype.process = function process() {
	var context = nlapiGetContext();
	var start = context.getSessionObject("PROCESSSTART");
	if (!start) {
		context.setSessionObject("PROCESSSTART", new Date().getTime());
	}

	try {

		if (!this.validator.canProcess()) {
			return;
		}
		var exchangeRate = this.params.transactionRecord.getFieldValue('exchangerate');

		var sublists = ['expense', 'item', 'line'];
		for (var int = 0; int < sublists.length; int++) {
			var sublist = sublists[int];
			var lineItemCount = this.params.transactionRecord.getLineItemCount(sublist);

			if (lineItemCount == 0) {
				continue;
			}

			for (var i = 1; i <= lineItemCount; i++) {
				var sublistLineFields = this.getSublistLineFields(sublist, i);
                exchangeRate = sublistLineFields.exchangeRate || exchangeRate || 1;
				var data = this.getCustomLineData(sublistLineFields, exchangeRate);

				if (!this.validator.shouldProcessLine(data)) {
					continue;
				}

				this.addNewCustomLinesBuffer(data);
			}
		}
		this.writeCustomLinesFromBuffer();

	} catch (e) {
		this.params.errorHandler.handle(e, 'Tax.Processor.NotionalTax.prototype.process', 'ERROR');
	}

	context.setSessionObject("PROCESSSTOP", new Date().getTime());
};

/**
 * Create object from sublist line
 * 
 * @param sublist
 * @param index
 * @returns {object}
 */
Tax.Processor.NotionalTax.prototype.getSublistLineFields = function getSublistLineFields(sublist, index) {
	try {
		if (!sublist) {
			throw nlapiCreateError('MISSING_PARAMETER', 'sublist is required!');
		}
		if (!index) {
			throw nlapiCreateError('MISSING_PARAMETER', 'index is required!');
		}
		var fields = {
			taxCode : this.params.transactionRecord.getLineItemValue(sublist, 'taxcode', index),
			lineAmount : this.params.transactionRecord.getLineItemValue(sublist, 'amount', index),
			classId : this.params.transactionRecord.getLineItemValue(sublist, 'class', index),
			departmentId : this.params.transactionRecord.getLineItemValue(sublist, 'department', index),
			locationId : this.params.transactionRecord.getLineItemValue(sublist, 'location', index)
		};
		if (sublist == 'item') {
			fields.itemType = this.params.transactionRecord.getLineItemValue(sublist, 'itemtype', index);
		}

		if (sublist == 'line') {
			var amount = this.params.transactionRecord.getLineItemValue(sublist, 'credit', index);
			if (!amount) {
				amount = this.params.transactionRecord.getLineItemValue(sublist, 'debit', index);
			}
			fields.lineAmount = amount;
		}

        if (this.params.transactionRecord.getRecordType().toLowerCase() === 'expensereport') {
            fields.exchangeRate = this.params.transactionRecord.getLineItemValue(sublist, 'exchangerate', index);
        }

		return fields;

	} catch (e) {
		this.params.errorHandler.handle(e, 'Tax.Processor.NotionalTax.prototype.getSublistLineFields', 'ERROR');
	}
};

/**
 * Create object of all necessary information for new GL line
 * 
 * @param sublistLineFields
 * @param exchangeRate
 * @returns {object}
 */
Tax.Processor.NotionalTax.prototype.getCustomLineData = function getCustomLineData(sublistLineFields, exchangeRate) {
    var customLineData = {};

	try {
		if (!sublistLineFields) {
			throw nlapiCreateError('MISSING_PARAMETER', 'sublistLineFields is required!');
		}
		if (!exchangeRate) {
			throw nlapiCreateError('MISSING_PARAMETER', 'exchangeRate is required!');
		}
		var taxCodeObject = {};

		taxCodeObject = this.notionalTaxCodeDao.getTaxCodeData(sublistLineFields.taxCode);
		taxCodeObject.memo = "Notional Tax";

		if (taxCodeObject.reversecharge == "T") {
			taxCodeObject.memo = "Reverse Charge Notional Tax Posting";
		} else if (taxCodeObject.eccode == "T") {
			if (taxCodeObject.country == "FR") {
				taxCodeObject.memo = "Autoliquidation de TVA";
			} else {
				taxCodeObject.memo = "Intracommunity Notional Tax Posting";
			}
		}

		customLineData.taxCode = sublistLineFields.taxCode;
		customLineData.itemType = sublistLineFields.itemType;
		customLineData.rate = taxCodeObject.rate;
		customLineData.parent = taxCodeObject.parent;
		customLineData.notionalTaxAmount = (sublistLineFields.lineAmount * exchangeRate) * (customLineData.rate / 100);
		customLineData.postNotionalTax = taxCodeObject.postNotionalTax == "T";
		customLineData.taxAccount1 = parseInt(taxCodeObject.taxAccount1);
		customLineData.taxAccount2 = parseInt(taxCodeObject.taxAccount2);
		customLineData.memo = taxCodeObject.memo;
		customLineData.classification = {
			classId : sublistLineFields.classId,
			departmentId : sublistLineFields.departmentId,
			locationId : sublistLineFields.locationId
		};
	    customLineData.isNonDeductible = taxCodeObject.isNonDeductible;
		customLineData.reversecharge = taxCodeObject.reversecharge;
		customLineData.hundredPercentNonDeductable = taxCodeObject.hundredPercentNonDeductable;
		 
        if(taxCodeObject.hundredPercentNonDeductable) {			 
             var record = nlapiLoadRecord('taxtype', taxCodeObject.taxType)
			 customLineData.taxAccount1 = parseInt(taxCodeObject.nonDeductibleExpenseAccount);
			 customLineData.taxAccount2 = parseInt(record.getLineItemValue('nexusestax', 'saletaxacct', 1 ));

		}

	} catch (e) {
		this.params.errorHandler.handle(e, 'Tax.Processor.NotionalTax.prototype.getCustomLineData', 'ERROR');
	}

    return customLineData;
};

/**
 * Add all custom GL lines
 * 
 * @param customLineData
 */
Tax.Processor.NotionalTax.prototype.addNewCustomLinesBuffer = function addNewCustomLinesBuffer(customLineData) {
	try {
		var bufferCodeArr = [];
		bufferCodeArr.push(customLineData.taxCode);
		bufferCodeArr.push(customLineData.classification.classId ? customLineData.classification.classId : "0");
		bufferCodeArr.push(customLineData.classification.departmentId ? customLineData.classification.departmentId : "0");
		bufferCodeArr.push(customLineData.classification.locationId ? customLineData.classification.locationId : "0");

		var bufferCodeString = bufferCodeArr.join("");

		if (!this.customGLLinesBuffer[bufferCodeString]) {
			this.customGLLinesBuffer[bufferCodeString] = customLineData;
		} else {
			this.customGLLinesBuffer[bufferCodeString].notionalTaxAmount += customLineData.notionalTaxAmount;
		}

	} catch (e) {
		this.params.errorHandler.handle(e, 'Tax.Processor.NotionalTax.prototype.addNewCustomLinesBuffer', 'ERROR');
	}
};

/**
 * Add all custom GL lines
 * 
 * @param customLineData
 */
Tax.Processor.NotionalTax.prototype.writeCustomLinesFromBuffer = function writeCustomLinesFromBuffer() {

	try {
		for ( var key in this.customGLLinesBuffer) {
			var bufferLine = this.customGLLinesBuffer[key];
			this.addNewCustomLines(bufferLine);
		}
	} catch (e) {
		this.params.errorHandler.handle(e, 'Tax.Processor.NotionalTax.prototype.addNewCustomLines', 'ERROR');
	}
};

/**
 * Add all custom GL lines
 * 
 * @param customLineData
 */
Tax.Processor.NotionalTax.prototype.addNewCustomLines = function addNewCustomLines(customLineData) {
	try {
		if (!customLineData) {
			throw nlapiCreateError('MISSING_PARAMETER', 'customLineData is required!');
		}
		if(!customLineData.hundredPercentNonDeductable) {
		   this.addNewCustomLine(customLineData.taxAccount1, customLineData.notionalTaxAmount, customLineData.classification, true, customLineData.memo, customLineData.taxCode);
		}
		this.addNewCustomLine(customLineData.taxAccount2, customLineData.notionalTaxAmount, customLineData.classification, false, customLineData.memo, customLineData.taxCode);
	} catch (e) {
		this.params.errorHandler.handle(e, 'Tax.Processor.NotionalTax.prototype.addNewCustomLines', 'ERROR');
	}
};

/**
 * Create custom GL line
 * 
 * @param account
 * @param amount
 * @param classification
 * @param isDebit
 * @param memo
 */
Tax.Processor.NotionalTax.prototype.addNewCustomLine = function addNewCustomLine(account, amount, classification, isDebit, memo, taxCode) {
	try {
		if (!account) {
			throw nlapiCreateError('MISSING_PARAMETER', 'account is required!');
		}
		
		if (!amount || isNaN(amount)) {
			throw nlapiCreateError('MISSING_PARAMETER', 'amount is required!');
		}
		else{
			var minAmount = 0.00;
			var floatAmount = parseFloat(Math.round(amount * 100) / 100);
			if (floatAmount == minAmount){
				return;
			}				
		}

		if (!classification) {
			throw nlapiCreateError('MISSING_PARAMETER', 'classification is required!');
		}

		if (isDebit == null) {
			throw nlapiCreateError('MISSING_PARAMETER', 'isDebit is required!');
		}
		if (memo == null) {
			throw nlapiCreateError('MISSING_PARAMETER', 'memo is required!');
		}

		var newCustomLine = this.params.customLines.addNewLine();
		var postingIsDebit = this.shouldReverseAmountPosting(amount) ? !isDebit : isDebit;
		var postingAmount = Math.abs(amount);

		var context = nlapiGetContext();
		var makeClassesMandatory = context.getPreference('classmandatory') == "T";
		var allowPerLineClasses = context.getPreference('classesperline') == "T";
		var makeDepartmentsMandatory = context.getPreference('deptmandatory') == "T";
		var allowPerLineDepartments = context.getPreference('deptsperline') == "T";
		var makeLocationsMandatory = context.getPreference('locmandatory') == "T";
		var allowPerLineLocations = context.getPreference('locsperline') == "T";

		newCustomLine.setAccountId(account);
		postingIsDebit ? newCustomLine.setDebitAmount(postingAmount) : newCustomLine.setCreditAmount(postingAmount);
		newCustomLine.setMemo([memo, taxCode].join('|Tax Code:'));
		newCustomLine.setBookSpecific(false);

		if (classification.classId && (makeClassesMandatory || allowPerLineClasses)) {
			newCustomLine.setClassId(parseInt(classification.classId));
		}
		if (classification.departmentId && (makeDepartmentsMandatory || allowPerLineDepartments)) {
			newCustomLine.setDepartmentId(parseInt(classification.departmentId));
		}
		if (classification.locationId && (makeLocationsMandatory || allowPerLineLocations)) {
			newCustomLine.setLocationId(parseInt(classification.locationId));
		}

	} catch (e) {
		this.params.errorHandler.handle(e, 'Tax.Processor.NotionalTax.prototype.addNewCustomLine', 'ERROR');
	}
};

/**
 * Test if the transaction belongs among reversed transaction
 * 
 * @param amount
 * @returns {Boolean}
 */
Tax.Processor.NotionalTax.prototype.shouldReverseAmountPosting = function shouldReverseAmountPosting(amount) {
	try {
		if (!amount) {
			throw nlapiCreateError('MISSING_PARAMETER', 'amount is required!');
		}

		if (['creditmemo', 'cashrefund', 'vendorcredit'].indexOf(this.params.transactionRecord.getRecordType().toLowerCase()) > -1) {
			return true;
		}

		if (amount < 0) {
			return true;
		}
		return false;
	} catch (e) {
		this.params.errorHandler.handle(e, 'Tax.Processor.NotionalTax.prototype.shouldReverseAmountPosting', 'ERROR');
	}
};