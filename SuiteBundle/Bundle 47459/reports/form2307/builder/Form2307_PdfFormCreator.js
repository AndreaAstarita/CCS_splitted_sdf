/**
 * Copyright 2015 NetSuite Inc.  User may not copy, modify, distribute, or re-bundle or otherwise make available this code.
 */

var WTax = WTax || {};
WTax.Form2307 = WTax.Form2307 || {};

WTax.Form2307.PdfFormCreator = function _PdfFormCreator(converter, viewCreator) {
    WTax.Form2307.FormCreator.call(this, converter, viewCreator);
    this.TEMPLATE = {
        FORM    : 'Form2307_PdfTemplate.xml',
        FORMOLD : 'Form2307_PdfTemplate.xml',
        FORM2019 : 'Form2307_PdfTemplate2019.xml',
        HEADER  : '',
        ROW     : ''
    };
};

WTax.Form2307.PdfFormCreator.prototype = Object.create(WTax.Form2307.FormCreator.prototype);

WTax.Form2307.PdfFormCreator.prototype.getForm = function _getForm(requestObj) {
	var rawData = this.converter.getAllRequestParams(requestObj);
	
	var taxDaoParams = { FiscalCalendarId: rawData.fiscalCalendarId };
	var taxDao = new WTax.DAO.TaxPeriodDao();
	
	rawData.periodObj = taxDao.getPeriodById(rawData.taxPeriodId, taxDaoParams);
	var is2019 = nlapiStringToDate(rawData.periodObj.endDate) > new Date(FORM2307_2019_EFFECTIVITY);	
	
	this.TEMPLATE.FORM = (is2019 ? this.TEMPLATE.FORM2019 : this.TEMPLATE.FORMOLD);	
	return WTax.Form2307.FormCreator.prototype.getForm.call(this, requestObj);
}

WTax.Form2307.PdfFormCreator.prototype.processRequest = function _processRequest(requestObj, responseObj) {
    try {
        var pdf = this.getForm(requestObj);
        var pdfFile = nlapiXMLToPDF('<?xml version="1.0"?>\n<!DOCTYPE pdf PUBLIC "-//big.faceless.org//report" "report-1.1.dtd">\n' + pdf.form);
        responseObj.setContentType('PDF', pdf.fileName, 'attachment');
        responseObj.write(pdfFile.getValue());
    } catch (ex) {
        nlapiLogExecution('ERROR', 'WTax.Form2307.PdfFormCreator.processRequest', ex.toString());
        throw nlapiCreateError('FORM_2307_PDF_ERROR', 'Unable to create pdf form');
    } 
};

