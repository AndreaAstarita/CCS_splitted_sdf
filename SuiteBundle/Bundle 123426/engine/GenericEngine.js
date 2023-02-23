/**
 * Copyright 2016 NetSuite Inc.  User may not copy, modify, distribute, or re-bundle or otherwise make available this code.
 */

var Tax = Tax || {};
Tax.Engine = Tax.Engine || {};
Tax.Dao = Tax.Dao || {};
Tax.Adapter = Tax.Adapter || {};
Tax.Builder = Tax.Builder || {};

Tax.Engine.Generic = function GenericEngine(params) {
    try {
        this.prepareEngine(params);
        this.initializeSequenceBuilder();
    } catch (e) {
        params.errorHandler.handle(e, 'Tax.Engine.Generic', 'ERROR');
    }
};

Tax.Engine.Generic.prototype.prepareEngine = function prepareEngine(params) {
    this.name = 'GenericEngine';
    this.type = 'GenericType';
    this.params = params;
};

Tax.Engine.Generic.prototype.initializeSequenceBuilder = function initializeSequenceBuilder() {
    try {
        var sequenceParams = {
            name: this.name,
            type: this.type,
            errorHandler: this.params.errorHandler
        };
        var engineSequence = new Tax.Dao.EngineSequence(sequenceParams).getSearchResult();
        this.sequenceBuilder = new Tax.Builder.Sequence(engineSequence, this.params);
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Engine.Generic.prototype.initializeSequenceBuilder', 'ERROR');
    }
};

Tax.Engine.Generic.prototype.startEngine = function startEngine() {
    try {
        this.sequenceBuilder.startSequence();
        this.stopEngine();
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Engine.Generic.prototype.startEngine', 'ERROR');
    }
};

Tax.Engine.Generic.prototype.stopEngine = function stopEngine() {
    
};

