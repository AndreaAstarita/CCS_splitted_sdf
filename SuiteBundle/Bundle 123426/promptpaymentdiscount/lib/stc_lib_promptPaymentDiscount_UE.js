/**
 * Copyright © 2016, 2017, Oracle and/or its affiliates. All rights reserved.
 */

var STC = STC || {};
STC.library = STC.library || {};

STC.library.promptPaymentDiscount_UE = function() {
	this.general = new STC.library.general();
	this.promptPaymentDiscount = new STC.library.promptPaymentDiscount();
};

/**
 * UE on before submit function - Triggers update of payment transaction if is it enabled type of transaction and the prompt payment discount is enabled
 * 
 */
STC.library.promptPaymentDiscount_UE.prototype.processBeforeSubmit = function(type) {
	var UEType = type.toString();
	if (this.promptPaymentDiscount.UETypes.updateAction.indexOf(UEType) > -1) {
		this.updatePaymentTransaction();
	}

};

/**
 * UE on after submit function - Triggers create or delete of discount transaction if is it enabled type
 */
STC.library.promptPaymentDiscount_UE.prototype.processAfterSubmit = function(type) {
	var UEType = type.toString();
	if (this.promptPaymentDiscount.UETypes.updateAction.indexOf(UEType) > -1) {
		this.processUpdate();
	}
	if (this.promptPaymentDiscount.UETypes.deleteAction.indexOf(UEType) > -1) {
		this.processDelete();
	}
};

/**
 * Check payment lines, remove discounts, create object with updated lines and push to the session
 */
STC.library.promptPaymentDiscount_UE.prototype.updatePaymentTransaction = function() {
	var prevLines = [];
	var currLines = [];

	var oldRecord = nlapiGetOldRecord();
	if (oldRecord) {
		var lineItemCount = oldRecord.getLineItemCount('apply');
		for (var line = 1; line <= lineItemCount; line++) {
			if (oldRecord.getLineItemValue("apply", 'apply', line) == "T") {
				prevLines.push(oldRecord.getLineItemValue('apply', 'internalid', line));
			}
		}
	}

	var record = nlapiGetNewRecord();

	var paymentTransactionType = record.getRecordType().toLowerCase();
	var paymentTransactionId = record.getId();
	var paymentDate = record.getFieldValue("trandate");
	var paymentNexus = record.getFieldValue("nexus");

	if (!oldRecord && paymentNexus == 1) {
		var lineNo = record.findLineItemValue("apply", "apply", "T");
		if (lineNo>0) {
			var transactionID = record.getLineItemValue('apply', 'internalid', lineNo);
			paymentNexus = nlapiLookupField("transaction", transactionID, "nexus");
		}
		
	}

	if (paymentNexus && !this.promptPaymentDiscount.canProcessPaymentTransaction(paymentTransactionType, paymentNexus)) {
		return false;
	}
	var singleLineCreditmemo = this.promptPaymentDiscount.singleLineCreditmemo;
	var transactions = [];
	var deleteTransactions = [];

	var hash = record.getFieldValue("entity") + record.getFieldValue("customer") + record.getFieldValue("trandate") + record.getFieldValue("subsidiary");
	var lineItemCount = record.getLineItemCount('apply');

	hash += lineItemCount;

	for (var line = 1; line <= lineItemCount; line++) {

		var lineObj = {};
		lineObj.applyChecked = (record.getLineItemValue("apply", 'apply', line) == "T");
		lineObj.line = parseFloat(record.getLineItemValue("apply", 'line', line));
		lineObj.lineAmount = parseFloat(record.getLineItemValue("apply", 'amount', line));
		lineObj.lineDue = parseFloat(record.getLineItemValue("apply", 'due', line));
		lineObj.lineDiscount = parseFloat(record.getLineItemValue("apply", 'disc', line));
		lineObj.transactionId = record.getLineItemValue('apply', 'internalid', line);
		lineObj.lineDiscDate = record.getLineItemValue('apply', 'discdate', line);

		if (lineObj.applyChecked) {
			currLines.push(lineObj.transactionId);
		}

		hash += lineObj.transactionId + lineObj.lineAmount;

		if (!lineObj.applyChecked || isNaN(lineObj.lineDiscount) || lineObj.lineDiscDate == "" || (nlapiStringToDate(lineObj.lineDiscDate) < nlapiStringToDate(paymentDate))) {
			continue;
		}

		var transaction = {};

		transaction.line = lineObj.line;
		transaction.transactionID = lineObj.transactionId;
		transaction.discount = lineObj.lineDiscount;
		transaction.amount = lineObj.lineAmount;
			transaction.singleLineCreditmemo = singleLineCreditmemo;

		transactions.push(transaction);

		record.setLineItemValue("apply", 'disc', line, 0);
		record.setLineItemValue("apply", "amount", line, lineObj.lineAmount);
	}

	for ( var key in prevLines) {
		var line = prevLines[key];

		if (currLines.indexOf(line) == -1) {
			deleteTransactions.push(line);
		}
	}

	var hashString = this.general.hashCode(String(hash));
	if (transactions.length > 0 || deleteTransactions.length > 0) {
		var context = this.getContext();
		var actions = {};

		actions.update = transactions;

		if (!paymentNexus) {
			actions.tovoid = deleteTransactions;
		} else {
			actions.del = deleteTransactions;
		}

		var author = context.getUser();
		var email = context.getEmail();

		var object = JSON.stringify(this.promptPaymentDiscount.createObject("update", paymentTransactionType, paymentTransactionId, "", actions, {}, author, email));
		context.setSessionObject("stc_ppc_object_" + hashString, object);
	}
};

/**
 * Create or Update Discount transaction for all payment affected lines
 */
STC.library.promptPaymentDiscount_UE.prototype.processUpdate = function() {

	var record = nlapiGetNewRecord();

	var context = this.getContext();

	var hash = record.getFieldValue("entity") + record.getFieldValue("customer") + record.getFieldValue("trandate") + record.getFieldValue("subsidiary");
	var lineItemCount = record.getLineItemCount('apply');

	hash += lineItemCount;

	for (var line = 1; line <= lineItemCount; line++) {

		var lineObj = {};
		lineObj.lineAmount = parseFloat(record.getLineItemValue("apply", 'amount', line));
		lineObj.transactionId = record.getLineItemValue('apply', 'internalid', line);

		hash += lineObj.transactionId + lineObj.lineAmount;
	}

	var hashString = this.general.hashCode(String(hash));
	var data = context.getSessionObject("stc_ppc_object_" + hashString);

	if (!data) {
		return false;
	}

	context.setSessionObject("stc_ppc_object_" + hashString, "");
	var dataObject = JSON.parse(data);
	dataObject.id = record.getId();
	dataObject.number = record.getFieldValue("tranid");

	var callback = function() {
		if (context.getRemainingUsage() < 100) {
			throw nlapiCreateError("GOVERNANCE_REACHED", "Governance reached");
		}
	};

	try {

		if (dataObject.actions.update) {
			this.promptPaymentDiscount.applyPromptPaymentDiscount(dataObject.type, record.getId(), dataObject.actions.update, dataObject.messages, callback);
		}

		if (dataObject.actions.del) {
			this.promptPaymentDiscount.removePromptPaymentDiscount(dataObject.type, record.getId(), dataObject.actions.del, dataObject.messages, callback);
		}

		if (dataObject.actions.tovoid) {
			this.promptPaymentDiscount.voidPromptPaymentDiscount(dataObject.type, record.getId(), dataObject.actions.tovoid, dataObject.messages, callback);
		}
	} catch (e) {
		if (e.name == "GOVERNANCE_REACHED") {
			this.promptPaymentDiscount.schedule("update", dataObject.type, dataObject.id, dataObject.number, dataObject.actions, dataObject.messages, dataObject.author, dataObject.email);
			nlapiSetRedirectURL('TASKLINK', 'LIST_SCRIPTSTATUS');
		} else {
			throw e;
		}
	}

	nlapiLogExecution("ERROR", "Messages", JSON.stringify(dataObject.messages));
};

/**
 * Find and delete all payment related discount transactions
 */
STC.library.promptPaymentDiscount_UE.prototype.processDelete = function() {
	var context = this.getContext();
	var recordId = nlapiGetRecordId();
	var recordType = nlapiGetRecordType();

	var transactions = this.promptPaymentDiscount.findAllCreditTransactionsByPayment(recordId);

	var callback = function() {
		if (context.getRemainingUsage() < 100) {
			throw nlapiCreateError("GOVERNANCE_REACHED", "Governance reached");
		}
	};

	try {
		this.promptPaymentDiscount.deleteCreditTransactions(transactions, callback);
	} catch (e) {
		if (e.name == "GOVERNANCE_REACHED") {
			var author = context.getUser();
			var email = context.getEmail();

			this.promptPaymentDiscount.schedule("delete", recordType, recordId, "", transactions, {}, author, email);
			nlapiSetRedirectURL('TASKLINK', 'LIST_SCRIPTSTATUS');
		} else {
			throw e;
		}
	}

};

/**
 * Get context and return
 * 
 * @returns context object
 */
STC.library.promptPaymentDiscount_UE.prototype.getContext = function() {
	if (!this.context) {
		this.context = nlapiGetContext();
	}

	return this.context;
};