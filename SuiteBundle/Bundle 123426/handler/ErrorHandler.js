/**
 * Copyright 2016 NetSuite Inc.  User may not copy, modify, distribute, or re-bundle or otherwise make available this code.
 */

var Tax = Tax || {};

Tax.ErrorHandler = function ErrorHandler() {};

Tax.ErrorHandler.prototype.handle = function handle(exception, functionName, paramlogLevel, shouldThrow) {
    var logLevel = paramlogLevel ? paramlogLevel : 'ERROR';
    this.log(exception, functionName, logLevel, shouldThrow);
};

Tax.ErrorHandler.prototype.log = function log(exception, functionName, logLevel, shouldThrow) {
    var errorMsg = exception.getCode != null ? exception.getCode() + ': ' + exception.getDetails() : logLevel + ': ' + (exception.message != null ? exception.message : exception);
    nlapiLogExecution(logLevel, functionName, errorMsg);
    if (shouldThrow) {
        throw exception;
    }
};