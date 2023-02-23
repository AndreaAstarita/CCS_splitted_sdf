/**
 * Copyright 2016 NetSuite Inc.  User may not copy, modify, distribute, or re-bundle or otherwise make available this code.
 */

var Tax = Tax || {};
Tax.Engine = Tax.Engine || {};

Tax.Engine.Calculation = function CalculationEngine(params) {
    try {
        Tax.Engine.Generic.call(this, params);
    } catch (e) {
        params.errorHandler.handle(e, 'Tax.Engine.Calculation', 'ERROR');
    }
};

Tax.Engine.Calculation.prototype = Object.create(Tax.Engine.Generic.prototype);

Tax.Engine.Calculation.prototype.prepareEngine = function prepareEngine(params) {
    try {
        Tax.Engine.Generic.prototype.prepareEngine.call(this, params);
        this.name = 'CalculationEngine';
        this.type = 'Calculation';
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Engine.Calculation.prototype.prepareEngine', 'ERROR');
    }
};