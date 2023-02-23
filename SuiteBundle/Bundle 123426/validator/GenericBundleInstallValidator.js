/**
 * Copyright 2016 NetSuite Inc. User may not copy, modify, distribute, or re-bundle or otherwise make available this code.
 */

var Tax = Tax || {};
Tax.Validator = Tax.Validator || {};

Tax.Validator.GenericBundleInstall = function GenericBundleInstallValidator() {
    Tax.Validator.Generic.call(this);
    this.canProceed = true;
    this.shouldThrowError = false;
    this.shouldSendEmail = false;
    this.emailParams = {
        author: null,
        recipient: null,
        subject: '',
        body: ''
    };
    this.errorCode = 'INSTALLATION_ERROR';
    this.errorMessage = '';
};

Tax.Validator.GenericBundleInstall.prototype = Object.create(Tax.Validator.Generic.prototype);

Tax.Validator.GenericBundleInstall.prototype.defaultChecking = function defaultChecking() {

};

Tax.Validator.GenericBundleInstall.prototype.checkBeforeInstall = function checkBeforeInstall() {

};

Tax.Validator.GenericBundleInstall.prototype.checkBeforeUpdate = function checkBeforeUpdate() {

};

Tax.Validator.GenericBundleInstall.prototype.postProcess = function postProcess() {
    if (this.canProceed) {
        return;
    } else {
        this.sendEmail();
        this.throwError();
    }
};

Tax.Validator.GenericBundleInstall.prototype.sendEmail = function sendEmail() {
    if (this.shouldSendEmail) {
        var params = this.emailParams;
        nlapiSendEmail(params.author, params.recipient, params.subject, params.body);
    }
};

Tax.Validator.GenericBundleInstall.prototype.throwError = function throwError() {
    if (this.shouldThrowError) {
        throw nlapiCreateError(this.errorCode, this.errorMessage);
    }
};