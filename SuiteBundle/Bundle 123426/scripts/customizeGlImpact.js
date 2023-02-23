/**
 * Copyright © 2016, 2018, Oracle and/or its affiliates. All rights reserved. 
 */

function customizeGlImpact(transactionRecord, standardLines, customLines, book) {
    var errorHandler = new Tax.ErrorHandler();
    try {
        if (!transactionRecord) {
            throw nlapiCreateError('MISSING_PARAMETER', 'transactionRecord is required!');
        }
        if (!standardLines) {
            throw nlapiCreateError('MISSING_PARAMETER', 'standardLines is required!');
        }
        if (!customLines) {
            throw nlapiCreateError('MISSING_PARAMETER', 'customLines is required!');
        }
        if (!book) {
            throw nlapiCreateError('MISSING_PARAMETER', 'book is required!');
        }
        var params = {
            transactionRecord: transactionRecord,
            standardLines: standardLines,
            customLines: customLines,
            book: book,
            errorHandler: errorHandler
        };
        
        var calculationEngine = new Tax.Engine.Calculation(params);
        calculationEngine.startEngine();
    } catch (e) {
        errorHandler.handle(e, 'customizeGlImpact', 'ERROR');
    }
}