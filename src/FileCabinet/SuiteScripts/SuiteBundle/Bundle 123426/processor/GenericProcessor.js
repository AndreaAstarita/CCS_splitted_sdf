/**
 * Copyright 2016 NetSuite Inc.  User may not copy, modify, distribute, or re-bundle or otherwise make available this code.
 */

var Tax = Tax || {};
Tax.Processor = Tax.Processor || {};

Tax.Processor.Generic = function GenericProcessor(params) {
    this.params = params;
    this.next = null;
    this.requiredData = {};
};

Tax.Processor.Generic.prototype.setNext = function setNext(nextProcessor) {
    this.next = nextProcessor;
};

Tax.Processor.Generic.prototype.runProcess = function runProcess() {
    try {
        this.process();
        if (this.next) {
            this.next.runProcess();
        }
    } catch (e) {
        this.params.errorHandler.handle(e, 'Tax.Processor.Generic.prototype.runProcess', 'ERROR');
    }
};

Tax.Processor.Generic.prototype.process = function process() {
    
};