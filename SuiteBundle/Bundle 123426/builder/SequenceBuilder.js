/**
 * Copyright 2016 NetSuite Inc.  User may not copy, modify, distribute, or re-bundle or otherwise make available this code.
 */

var Tax = Tax || {};
Tax.Builder = Tax.Builder || {};

Tax.Builder.Sequence = function SequenceBuilder(engineSequence, params) {
    try {
        if (!engineSequence) {
            throw nlapiCreateError('MISSING_PARAMETER', 'engineSequence is required!');
        }
        if (!engineSequence.meta) {
            throw nlapiCreateError('MISSING_PARAMETER', 'engineSequence.meta is required!');
        }
        this.meta = engineSequence.meta;
        this.processorChain = [];
        this.params = params;
        this.initializeSequence();
        this.buildSequence();
    } catch (e) {
        params.errorHandler.handle(e, 'Tax.Builder.Sequence', 'ERROR');
    }
};

Tax.Builder.Sequence.prototype.initializeSequence = function initializeSequence() {
    try {
        var processor = null;
        var daoResultMap = {};
        for (var i = 0; i < this.meta.length; i++) {
            var eachProcessorMap = this.meta[i];
            this.params.validator = findClass(Tax, eachProcessorMap.validator, this.params);
            if (! this.params.validator.shouldInsertInSequence()) {
                continue;
            }
            processor = findClass(Tax, eachProcessorMap.processor, this.params);
            var daos = eachProcessorMap.daos;
            var eachDao = null;
            var resultSet = null;
            for (var j = 0; j < daos.length; j++) {
                eachDao = daos[j];
                if (!daoResultMap[eachDao]) {
                    resultSet = findClass(Tax, eachDao, this.params).getSearchResult();
                    daoResultMap[eachDao] = resultSet;
                    processor.requiredData[eachDao] = resultSet;
                } else {
                    processor.requiredData[eachDao] = daoResultMap[eachDao];
                }
            }
            this.processorChain.push(processor);
        }
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Builder.Sequence.prototype.initializeSequence', 'ERROR');
    }
};

Tax.Builder.Sequence.prototype.buildSequence = function buildSequence() {
    try {
        var index = 0;
        var currentProcessor = null;
        var nextProcessor = null;
        while (this.processorChain[index+1]) {
            currentProcessor = this.processorChain[index];
            nextProcessor = this.processorChain[index+1];
            currentProcessor.setNext(nextProcessor);
            index++;
        }
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Builder.Sequence.prototype.buildSequence', 'ERROR');
    }
};

Tax.Builder.Sequence.prototype.startSequence = function startSequence() {
    try {
        if (this.processorChain.length > 0) {
            this.processorChain[0].runProcess();
        }
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Builder.Sequence.prototype.startSequence', 'ERROR');
    }
};