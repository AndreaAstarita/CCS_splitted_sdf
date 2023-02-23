/**
 * Copyright © 2016, 2018, 2019 Oracle and/or its affiliates. All rights reserved.
 */

var Tax = Tax || {};
Tax.Processor = Tax.Processor || {};

Tax.Processor.NonDeductible = function NonDeductibleProcessor(params) {
     if (!params) {
        throw nlapiCreateError('MISSING_PARAMETER', 'params is required!');
    }
    try {
        Tax.Processor.Generic.call(this, params);
        this.processorName = 'Non-Deductible Tax';
        this.validator =  this.params.validator;
    } catch (e) {
        params.errorHandler.handle(e, 'Tax.Processor.NonDeductible', 'ERROR');
    }
};

Tax.Processor.NonDeductible.prototype = Object.create(Tax.Processor.Generic.prototype);

Tax.Processor.NonDeductible.prototype.process = function process() {
    try {
        var taxCodes = this.requiredData['Tax.Dao.DeductAndNonDeductTaxCode'];
        if (!this.validator.canProcess(taxCodes)) {
            return;
        }
        var exchangeRate = this.params.transactionRecord.getFieldValue('exchangerate');
        var sublists = ['expense', 'item'];
        var notionalDaoParams = {
            errorHandler : this.params.errorHandler
        };
        this.notionalTaxCodeDao = new Tax.Dao.NotionalTaxCode(notionalDaoParams);
        for (var int = 0; int < sublists.length; int++) {
            var sublist = sublists[int];
            var lineItemCount = this.params.transactionRecord.getLineItemCount(sublist);
            if (lineItemCount == 0) {
                continue;
            }
            for (var i = 1; i <= lineItemCount; i++) {
                var sublistLineFields = this.getSublistLineFields(sublist, i);
                exchangeRate = sublistLineFields.exchangeRate || exchangeRate || 1;
                var deductibleTax = taxCodes[sublistLineFields.taxCode];
                var taxCode = this.params.transactionRecord.getLineItemValue(sublist, 'taxcode', i)
                this.taxCodeObject = this.notionalTaxCodeDao.getTaxCodeData(taxCode);
                this.hundredPercentNonDeductable = this.taxCodeObject.hundredPercentNonDeductable;

                if(this.hundredPercentNonDeductable) {
                    sublistLineFields.taxAmount = (sublistLineFields.lineAmount*exchangeRate)*(this.taxCodeObject.rate/100);
                    deductibleTax = sublistLineFields.taxCode ;
                } 
                
                if(this.taxCodeObject.reversecharge =="T" && deductibleTax.nonDeductibleParent) {
                    sublistLineFields.taxAmount = (sublistLineFields.lineAmount)*(this.taxCodeObject.rate/100);
                }
                if (!this.validator.shouldProcessLine(taxCodes, sublistLineFields, deductibleTax, this.hundredPercentNonDeductable)) {
                    continue;
                }
                this.addNewCustomLines(this.getCustomLineData(taxCodes, sublistLineFields, deductibleTax, exchangeRate));
            }
        }
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Processor.NonDeductible.prototype.process', 'ERROR');
    }
};

Tax.Processor.NonDeductible.prototype.getSublistLineFields = function getSublistLineFields(sublist, index) {
    try {
        if (!sublist) {
            throw nlapiCreateError('MISSING_PARAMETER', 'sublist is required!');
        }
        if (!index) {
            throw nlapiCreateError('MISSING_PARAMETER', 'index is required!');
        }
        var fields = {
            taxCode: this.params.transactionRecord.getLineItemValue(sublist, 'taxcode', index),
            taxAmount: this.params.transactionRecord.getLineItemValue(sublist, 'tax1amt', index),
            expenseAccount: this.params.transactionRecord.getLineItemValue(sublist, 'custcol_nondeductible_account', index),
            classId: this.params.transactionRecord.getLineItemValue(sublist, 'class', index),
            departmentId: this.params.transactionRecord.getLineItemValue(sublist, 'department', index),
            locationId: this.params.transactionRecord.getLineItemValue(sublist, 'location', index),
            lineAmount : this.params.transactionRecord.getLineItemValue(sublist, 'amount', index)
        };
        if (sublist == 'item') {
            fields.itemType = this.params.transactionRecord.getLineItemValue(sublist, 'itemtype', index);
        }
        if (this.params.transactionRecord.getRecordType().toLowerCase() === 'expensereport') {
            fields.exchangeRate = this.params.transactionRecord.getLineItemValue(sublist, 'exchangerate', index);
        }
        return fields;
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Processor.NonDeductible.prototype.getSublistLineFields', 'ERROR');
    }
};

Tax.Processor.NonDeductible.prototype.getCustomLineData = function getCustomLineData(taxCodes, sublistLineFields, deductibleTax, exchangeRate) {
    try {
        if (!taxCodes) {
            throw nlapiCreateError('MISSING_PARAMETER', 'taxCodes is required!');
        }
        if (!sublistLineFields) {
            throw nlapiCreateError('MISSING_PARAMETER', 'sublistLineFields is required!');
        }
        if (!deductibleTax) {
            throw nlapiCreateError('MISSING_PARAMETER', 'deductibleTax is required!');
        }
        if (!exchangeRate && !sublistLineFields.exchangeRate) {
            throw nlapiCreateError('MISSING_PARAMETER', 'exchangeRate or sublistLineFields.exchangeRate is required!');
        }
        var customLineData = {};
        var nonDeductibleTax = taxCodes[deductibleTax.nonDeductibleParent];
        var lineExchangeRate = exchangeRate || sublistLineFields.exchangeRate;
		
        if(this.hundredPercentNonDeductable) {
            customLineData.nonDeductibleTaxAmount = sublistLineFields.taxAmount;
            customLineData.nonDeductibleTaxId = sublistLineFields.taxCode;
            customLineData.nonDeductibleTaxAccount = parseInt(sublistLineFields.expenseAccount ? sublistLineFields.expenseAccount : this.taxCodeObject.nonDeductibleExpenseAccount);
        }
        else {
           if (this.params.transactionRecord.getRecordType().toLowerCase() === 'expensereport')
           {
              customLineData.nonDeductibleTaxAmount = (sublistLineFields.taxAmount) * (nonDeductibleTax.rate / 100);
           }
           else {
              customLineData.nonDeductibleTaxAmount = (sublistLineFields.taxAmount * lineExchangeRate) * (nonDeductibleTax.rate / 100);
           }
           customLineData.deductibleTaxAccount = parseInt(deductibleTax.purchaseTaxAccount);
           customLineData.nonDeductibleTaxAccount = parseInt(sublistLineFields.expenseAccount ? sublistLineFields.expenseAccount : deductibleTax.nonDeductibleExpenseAccount);
           customLineData.deductibleTaxId = deductibleTax.internalId;
           customLineData.nonDeductibleTaxId = nonDeductibleTax.internalId;
	    }
        customLineData.cdlIds = {classId: sublistLineFields.classId,
                                 departmentId: sublistLineFields.departmentId,
                                 locationId: sublistLineFields.locationId};
        return customLineData;
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Processor.NonDeductible.prototype.getCustomLineData', 'ERROR');
    }
};

Tax.Processor.NonDeductible.prototype.addNewCustomLines = function addNewCustomLines(customLineData) {
    try {
        if (!customLineData) {
            throw nlapiCreateError('MISSING_PARAMETER', 'customLineData is required!');
        }
        if(!this.hundredPercentNonDeductable) {
           this.addDeductibleLine(customLineData, false);
        }
        this.addNonDeductibleLine(customLineData, true);
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Processor.NonDeductible.prototype.addNewCustomLines', 'ERROR');
    }
};

Tax.Processor.NonDeductible.prototype.addDeductibleLine = function addDeductibleLine(customLineData, isDebit) {
    try {
        if (!customLineData) {
            throw nlapiCreateError('MISSING_PARAMETER', 'customLineData is required!');
        }
        if (isDebit == null) {
            throw nlapiCreateError('MISSING_PARAMETER', 'isDebit is required!');
        }
        this.addNewCustomLine(customLineData.deductibleTaxAccount, customLineData.nonDeductibleTaxAmount, customLineData.deductibleTaxId, customLineData.cdlIds, isDebit);
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Processor.NonDeductible.prototype.addDeductibleLine', 'ERROR');
    }
};

Tax.Processor.NonDeductible.prototype.addNonDeductibleLine = function addNonDeductibleLine(customLineData, isDebit) {
    try {
        if (!customLineData) {
            throw nlapiCreateError('MISSING_PARAMETER', 'customLineData is required!');
        }
        if (isDebit == null) {
            throw nlapiCreateError('MISSING_PARAMETER', 'isDebit is required!');
        }
        this.addNewCustomLine(customLineData.nonDeductibleTaxAccount, customLineData.nonDeductibleTaxAmount, customLineData.nonDeductibleTaxId, customLineData.cdlIds, isDebit);
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Processor.NonDeductible.prototype.addNonDeductibleLine', 'ERROR');
    }
};

Tax.Processor.NonDeductible.prototype.addNewCustomLine = function addNewCustomLine(account, amount, taxId, cdlIds, isDebit) {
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
        
        if (!taxId) {
            throw nlapiCreateError('MISSING_PARAMETER', 'taxId is required!');
        }
        if (!cdlIds) {
            throw nlapiCreateError('MISSING_PARAMETER', 'cdlIds is required!');
        }
        if (isDebit == null) {
            throw nlapiCreateError('MISSING_PARAMETER', 'isDebit is required!');
        }
        var newCustomLine = this.params.customLines.addNewLine();
        var postingIsDebit = this.shouldReverseAmountPosting(amount) ? !isDebit : isDebit;
        var postingAmount = Math.abs(amount);
        var context = nlapiGetContext();
        var makeClassesMandatory = context.getPreference('classmandatory');
        var allowPerLineClasses = context.getPreference('classesperline');
        var makeDepartmentsMandatory = context.getPreference('deptmandatory');
        var allowPerLineDepartments = context.getPreference('deptsperline');
        var makeLocationsMandatory = context.getPreference('locmandatory');
        var allowPerLineLocations = context.getPreference('locsperline');

        newCustomLine.setAccountId(account);
        postingIsDebit ? newCustomLine.setDebitAmount(postingAmount) : newCustomLine.setCreditAmount(postingAmount);
        newCustomLine.setMemo([this.processorName, taxId].join('|Tax Code:'));
        newCustomLine.setBookSpecific(false);
        if (cdlIds.classId && (makeClassesMandatory || allowPerLineClasses)) {
            newCustomLine.setClassId(parseInt(cdlIds.classId));
        }
        if (cdlIds.departmentId && (makeDepartmentsMandatory || allowPerLineDepartments)) {
            newCustomLine.setDepartmentId(parseInt(cdlIds.departmentId));
        }
        if (cdlIds.locationId && (makeLocationsMandatory || allowPerLineLocations)) {
            newCustomLine.setLocationId(parseInt(cdlIds.locationId));
        }
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Processor.NonDeductible.prototype.addNewCustomLine', 'ERROR');
    }
};

Tax.Processor.NonDeductible.prototype.shouldReverseAmountPosting = function shouldReverseAmountPosting(amount) {
    try {
        if (!amount) {
            throw nlapiCreateError('MISSING_PARAMETER', 'amount is required!');
        }
        if (this.params.transactionRecord.getRecordType().toLowerCase() == 'vendorcredit') {
            return true;
        }
        if (amount < 0) {
            return true;
        }
        return false;
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Processor.NonDeductible.prototype.shouldReverseAmountPosting', 'ERROR');
    }
};