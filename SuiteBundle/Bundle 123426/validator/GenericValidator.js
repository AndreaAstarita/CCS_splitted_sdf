/**
 * Copyright 2016 NetSuite Inc. User may not copy, modify, distribute, or re-bundle or otherwise make available this code.
 */

var Tax = Tax || {};
Tax.Validator = Tax.Validator || {};

Tax.Validator.Generic = function GenericValidator(params) {
    this.params = params;
};

Tax.Validator.Generic.prototype.checkFeatureEnabled = function checkFeatureEnabled(featureId) {
    try {
        if (!featureId) {
            throw nlapiCreateError('MISSING_PARAMETER', 'featureId is required!');
        }
        var bool = true;
        var feature = nlapiGetContext().getFeature(featureId);
        if (!feature) {
            bool = false;
        }
        return bool;
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Validator.Generic.prototype.checkFeatureEnabled', 'ERROR');
    }
};

Tax.Validator.Generic.prototype.itrExists = function itrExists() {
    try {
        var sr = nlapiSearchRecord('file', null, new nlobjSearchFilter('name', null, 'is', 'e5775970-8e28-40ff-ad4a-956e88304834'));
        return sr ? true : false;
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Validator.Generic.prototype.itrExists', 'ERROR');
    }
};