/**
 * Copyright © 2016, 2018, Oracle and/or its affiliates. All rights reserved.
 */

var Tax = Tax || {};
Tax.Validator = Tax.Validator || {};

Tax.Validator.NonDeductible = function NonDeductibleValidator(params) {
    try {
        Tax.Validator.Generic.call(this);
        this.params = params;
        this.APPROVAL_STATUS = {
            PENDING_APPROVAL: 1,
            REJECTED: 3
          };
        this.accountingConfig = nlapiLoadConfiguration('accountingpreferences');
    } catch (e) {
        params.errorHandler.handle(e, 'Tax.Validator.NonDeductible', 'ERROR');
    }
};

Tax.Validator.NonDeductible.prototype = Object.create(Tax.Validator.Generic.prototype);

Tax.Validator.NonDeductible.prototype.shouldInsertInSequence = function shouldInsertInSequence() {
    try {
        return this.checkFeatureEnabled('CUSTOMGLLINES') &&
               this.itrExists() &&
               this.isTransactionTypeValid() &&
               !this.isITRNondeductible() &&
               this.isBookPrimary();
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Validator.NonDeductible.prototype.shouldInsertInSequence', 'ERROR');
    }
};

Tax.Validator.NonDeductible.prototype.isTransactionTypeValid = function isTransactionTypeValid() {
    try {
        return ['vendorbill', 'vendorcredit', 'check', 'expensereport'].indexOf(this.params.transactionRecord.getRecordType().toLowerCase()) > -1;
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Validator.NonDeductible.prototype.isTransactionTypeValid', 'ERROR');
    }
};

Tax.Validator.NonDeductible.prototype.isBookPrimary = function isBookPrimary() {
    try {
        if (!this.params.book.isPrimary()) {
            return false;
        }
        return true;
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Validator.NonDeductible.prototype.isBookPrimary', 'ERROR');
    }
};

Tax.Validator.NonDeductible.prototype.canProcess = function canProcess(taxCodes) {
    if (!taxCodes || Object.keys(taxCodes).length === 0) {
        return false;
    }
    return true;
};

Tax.Validator.NonDeductible.prototype.shouldProcessLine = function shouldProcessLine(taxCodes, sublistLineFields, deductibleTax, hundredPercentNonDeductable) {
    try {
        if (!taxCodes) {
            throw nlapiCreateError('MISSING_PARAMETER', 'taxCodes is required!');
        }
        if (!sublistLineFields) {
            throw nlapiCreateError('MISSING_PARAMETER', 'sublistLineFields is required!');
        }
        if (!hundredPercentNonDeductable && (!deductibleTax || (deductibleTax && !deductibleTax.nonDeductibleParent))) {
            return false;
        }
        if (!hundredPercentNonDeductable && ((!deductibleTax.nonDeductibleExpenseAccount && !sublistLineFields.expenseAccount) ||
            taxCodes[deductibleTax.nonDeductibleParent].rate == '0.00' ||
            sublistLineFields.taxAmount == '0.00' ||
            sublistLineFields.taxAmount == '')) {
            return false;
        }
        if (sublistLineFields.itemType) {
            var disAllowedItemTypes = ['Description', 'Subtotal', 'Group', 'EndGroup']; //Group, EndGroup, Markup, Description, Subtotal
            if (disAllowedItemTypes.indexOf(sublistLineFields.itemType) > -1) {
                return false;
            }
        }
        if (this.params.transactionRecord.getRecordType().toLowerCase() === 'expensereport' && !this.isExpenseReportApproved()) {
            return false;
          }
        return true;
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Validator.NonDeductible.prototype.shouldProcessLine', 'ERROR');
    }
};

Tax.Validator.NonDeductible.prototype.isExpenseReportApproved = function() {
    var result = false;
    var isExpenseReport = this.params.transactionRecord.getRecordType().toLowerCase() === 'expensereport';

    try {
        if (isExpenseReport) {
            var isCustomApprovalExpense = this.accountingConfig.getFieldValue('CUSTOMAPPROVALEXPENSE') === 'T';

            if (isCustomApprovalExpense) {
                var approvalStatus = this.params.transactionRecord.getFieldValue('approvalstatus');
                result = approvalStatus != this.APPROVAL_STATUS.PENDING_APPROVAL && approvalStatus != this.APPROVAL_STATUS.REJECTED;
            } else {
                result = this.params.transactionRecord.getFieldValue('accountingapproval') === 'T';
            }            
        }
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Validator.NonDeductible.prototype.isTransactionApproved', 'ERROR');
    }

    return result;
};

Tax.Validator.NonDeductible.prototype.isITRNondeductible = function() {
    try {
        if (this.params.transactionRecord.getFieldValue('custbody_nondeductible_ref_genjrnl')) {
            return true;
        }
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Validator.NonDeductible.prototype.isITRNondeductible', 'ERROR');
    }
};

