/**
 * Copyright © 2016, 2017, Oracle and/or its affiliates. All rights reserved.
 */

var STC = STC || {};
STC.library = STC.library || {};

STC.library.email = function() {

};

/**
 * Send Confirmation email after prompt payment discount is processed in Scheduled Script
 * 
 * @param transactionType
 * @param transactionId
 * @param author
 * @param email
 * @param number
 * @param transactions
 */
STC.library.email.prototype.sendPPDConfirmationEmail = function(transactionType, transactionId, author, email, number, transactions) {
	if (!transactionType) {
		throw nlapiCreateError("TRANSACTIONTYPE_MANDATORY", "TransactionType parameter is mandatory");
	}

	if (!transactionId) {
		throw nlapiCreateError("TRANSACTIONID_MANDATORY", "TransactionId parameter is mandatory");
	}

	if (!author) {
		throw nlapiCreateError("AUTHOR_MANDATORY", "Author parameter is mandatory");
	}

	if (!email) {
		throw nlapiCreateError("EMAIL_MANDATORY", "Email parameter is mandatory");
	}

	if (!transactions) {
		throw nlapiCreateError("TRANSACTIONS_MANDATORY", "Transactions parameter is mandatory");
	}

	if (isNaN(parseInt(number))) {
		number = nlapiLookupField(transactionType, transactionId, "tranid");
	}

	var context = nlapiGetContext();
	var ResMgr = new ResourceMgr(context.getPreference('LANGUAGE'));
	var subject = "";

	if (!number) {
		subject = ResMgr.GetString("PROMPT_PAYMENT_DISCOUNT_EMAIL_SS_CONFIRMATION_SUBJECT");
	} else {
		subject = ResMgr.GetString("PROMPT_PAYMENT_DISCOUNT_EMAIL_SS_CONFIRMATION_FULL_SUBJECT").replace("{PAYMENTNUMBER}", number);
	}

	var body = "<div>" + ResMgr.GetString("PROMPT_PAYMENT_DISCOUNT_EMAIL_SS_CONFIRMATION_BODY") + "</div>";
	body += "<ul>";

	var general = new STC.library.general();
	transactions = general.sortObject(transactions);
	for ( var key in transactions) {
		var transaction = transactions[key];
		transaction.transactionType = (transaction.transactionType == "invoice") ? ResMgr.GetString("PROMPT_PAYMENT_DISCOUNT_EMAIL_SS_CONFIRMATION_INVOICE") : transaction.transactionType;
		transaction.transactionType = (transaction.transactionType == "vendorbill") ? ResMgr.GetString("PROMPT_PAYMENT_DISCOUNT_EMAIL_SS_CONFIRMATION_BILL") : transaction.transactionType;

		body += "<li>" + transaction.transactionType + " #" + transaction.transactionNumber + "</li>";
	}

	body += "</ul>";

	nlapiSendEmail(author, email, subject, body);

};

/**
 * Send warning email there is necessary to fill item's mandatory fields
 * 
 * @param author
 * @param email
 * @param itemID
 * @param itemName
 */
STC.library.email.prototype.sendPPDItemWarningEmail = function(author, email, itemID, itemName) {
	if (!author) {
		throw nlapiCreateError("AUTHOR_MANDATORY", "Author parameter is mandatory");
	}

	if (!email) {
		throw nlapiCreateError("EMAIL_MANDATORY", "Email parameter is mandatory");
	}

	if (!itemID) {
		throw nlapiCreateError("ITEM_MANDATORY", "ItemID parameter is mandatory");
	}

	if (!itemName) {
		throw nlapiCreateError("ITEM_NAME_MANDATORY", "ItemName parameter is mandatory");
	}

	var context = nlapiGetContext();
	var ResMgr = new ResourceMgr(context.getPreference('LANGUAGE'));
	var url = nlapiResolveURL("RECORD", "otherchargeitem", itemID, "EDIT");
	var subject = ResMgr.GetString("PROMPT_PAYMENT_DISCOUNT_EMAIL_ITEM_WARNING_SUBJECT",{"ITEMNAME": itemName});
	var body = "<div>" + ResMgr.GetString("PROMPT_PAYMENT_DISCOUNT_EMAIL_ITEM_WARNING_BODY") + "</div>";
	body += "<div><a href='" + url + "'>" + itemName + "</a></div>";

	nlapiSendEmail(author, email, subject, body);
};