/**
 * Copyright © 2016, 2017, Oracle and/or its affiliates. All rights reserved.
 */

var STC = STC || {};
STC.library = STC.library || {};

STC.library.promptPaymentDiscount = function() {
	this.UETypes = {};
	this.UETypes.updateAction = ['create', 'edit'];
	this.UETypes.deleteAction = ['delete'];

	this.allowedSalesPaymentTransactions = ['customerpayment'];
	this.allowedPurchasePaymentTransactions = ['vendorpayment'];

	this.general = new STC.library.general();
};

/**
 * Check if the Prompt Payment Discount is enabled for account
 * 
 * @returns {Boolean}
 */
STC.library.promptPaymentDiscount.prototype.isPromptPaymentDiscountEnabled = function() {
	var configuration = nlapiLoadConfiguration("accountingpreferences");
	return (configuration.getFieldValue("TERMDISCOUNTSINCLUDETAX") == "T");
};

/**
 * 
 * @param transactionType
 * @param nexus
 * @returns
 */
STC.library.promptPaymentDiscount.prototype.canProcessPaymentTransaction = function(transactionType, nexus) {
	if (!transactionType) {
		throw nlapiCreateError("TYPE_MANDATORY", "TransactionType parameter is mandatory");
	}

	if (!nexus) {
		throw nlapiCreateError("NEXUS_MANDATORY", "Nexus parameter is mandatory");
	}

	var transactions = this.allowedSalesPaymentTransactions.concat(this.allowedPurchasePaymentTransactions);

	if (transactions.indexOf(transactionType) == -1) {
		return false;
	}

	var nexusConfigurationModel = new STC.model.nexusConfiguration();
	var nexusconfig = nexusConfigurationModel.getNexusConfiguration(nexus);
	this.singleLineCreditmemo = nexusconfig.creditmemo; 

	if (this.allowedSalesPaymentTransactions.indexOf(transactionType) > -1) {
		return nexusconfig.sales;
	}

	if (this.allowedPurchasePaymentTransactions.indexOf(transactionType) > -1) {
		return nexusconfig.purchase;
	}
};

/**
 * Set discount transaction for payment transaction lines
 * 
 * @param paymentTransactionType
 * @param paymentTransationID
 * @param transactions
 * @param callback
 */
STC.library.promptPaymentDiscount.prototype.applyPromptPaymentDiscount = function(paymentTransactionType, paymentTransationID, transactions, messages, callback) {
	var itemModel = new STC.model.item();
	var discountItem = itemModel.getDiscountItem();

	for (var i = transactions.length - 1; i >= 0; i--) {

		var transaction = transactions[i];
		this.singleLineCreditmemo = transaction.singleLineCreditmemo;
		
		var transLookup = nlapiLookupField("transaction", transaction.transactionID, ["recordtype", "transactionnumber"]);
		this.setDiscountTransaction(transLookup.recordtype, transaction.transactionID, transaction.discount, paymentTransactionType, paymentTransationID, discountItem);

		var message = {};
		message.transactionType = transLookup.recordtype;
		message.transactionID = transaction.transactionID;
		message.transactionNumber = transLookup.transactionnumber;
		messages[transLookup.transactionnumber] = message;

		transactions.splice(i, 1);

		if (typeof callback === "function") {
			callback();
		}
	};
};

/**
 * Remove Credit Transaction
 * 
 * @param paymentTransactionType
 * @param paymentTransationID
 * @param transactions
 * @param messages
 * @param callback
 */
STC.library.promptPaymentDiscount.prototype.removePromptPaymentDiscount = function(paymentTransactionType, paymentTransationID, transactions, messages, callback) {

	for (var i = transactions.length - 1; i >= 0; i--) {

		var transaction = transactions[i];
		var creditTransaction = this.findCreditTransaction(paymentTransationID, transaction);

		if (creditTransaction) {

			this.deleteRecord(creditTransaction.type, creditTransaction.id);
			var transLookup = nlapiLookupField("transaction", transaction, ["recordtype", "transactionnumber"]);

			var message = {};
			message.transactionType = transLookup.recordtype;
			message.transactionID = transaction.transactionID;
			message.transactionNumber = transLookup.transactionnumber;
			messages[transLookup.transactionnumber] = message;
		}

		transactions.splice(i, 1);

		if (typeof callback === "function") {
			callback();
		}
	};
};

/**
 * Void Credit Transaction
 * 
 * @param paymentTransactionType
 * @param paymentTransationID
 * @param transactions
 * @param messages
 * @param callback
 */
STC.library.promptPaymentDiscount.prototype.voidPromptPaymentDiscount = function(paymentTransactionType, paymentTransationID, transactions, messages, callback) {
	var itemModel = new STC.model.item();
	var discountItem = itemModel.getDiscountItem();
	for (var i = transactions.length - 1; i >= 0; i--) {

		var transaction = transactions[i];
		var creditTransaction = this.findCreditTransaction(paymentTransationID, transaction);

		if (creditTransaction) {

			var transLookup = nlapiLookupField("transaction", transaction, ["recordtype", "transactionnumber"]);
			this.updateCreditTransaction(creditTransaction.type, creditTransaction.id, transLookup.recordtype, transaction, 0, discountItem);

			var message = {};
			message.transactionType = transLookup.recordtype;
			message.transactionID = transaction.transactionID;
			message.transactionNumber = transLookup.transactionnumber;
			messages[transLookup.transactionnumber] = message;
		}

		transactions.splice(i, 1);

		if (typeof callback === "function") {
			callback();
		}
	};
};

/**
 * On the basis of enabled transactions type determines which compensation transaction should be created for discounted transaction
 * 
 * @param transactionType
 * @param transactionId
 * @param discount
 * @param paymentTransactionType
 * @param paymentTransactionId
 * @param discountItem
 */
STC.library.promptPaymentDiscount.prototype.setDiscountTransaction = function(transactionType, transactionId, discount, paymentTransactionType, paymentTransactionId, discountItem) {

	if (!transactionType) {
		throw nlapiCreateError("TYPE_MANDATORY", "Type parameter is mandatory");
	}

	if (!transactionId) {
		throw nlapiCreateError("ID_MANDATORY", "ID parameter is mandatory");
	}

	if (isNaN(parseFloat(discount))) {
		throw nlapiCreateError("DISCOUNT_MANDATORY", "Discount parameter is mandatory");
	}

	if (!paymentTransactionType) {
		throw nlapiCreateError("PAYMENT_TRANSACTION_TYPE_MANDATORY", "paymentTransactionType parameter is mandatory");
	}

	if (!paymentTransactionId) {
		throw nlapiCreateError("PAYMENT_TRANSACTION_MANDATORY", "paymentTransactionId parameter is mandatory");
	}

	if (!discountItem) {
		throw nlapiCreateError("DISCOUNT_ITEM_MANDATORY", "paymentTransactionId parameter is mandatory");
	}

	var creditTransactionType = "";

	if (this.allowedSalesPaymentTransactions.indexOf(paymentTransactionType) > -1) {
		creditTransactionType = "creditmemo";
	} else if (this.allowedPurchasePaymentTransactions.indexOf(paymentTransactionType) > -1) {
		creditTransactionType = "vendorcredit";
	}

	var creditMemo = this.findCreditTransaction(paymentTransactionId, transactionId);

	var paymentDate = null;
	if(paymentTransactionId){
		var paymentDate = nlapiLookupField(paymentTransactionType, paymentTransactionId, "trandate");
	}
	if (creditMemo) {
		this.updateCreditTransaction(creditMemo.type, creditMemo.id, transactionType, transactionId, discount, discountItem, paymentDate);
	} else if (parseFloat(discount) > 0) {
		this.createCreditTransaction(transactionType, transactionId, creditTransactionType, discount, paymentTransactionId, discountItem, paymentDate);
	}

};

/**
 * Create creditmemo transaction from sales transaction or vendorcredit from purchase transaction and apply the discount
 * 
 * @param transactionType
 * @param transactionId
 * @param creditTransactionType
 * @param discount
 * @param paymentTransactionId
 * @param discountItem
 */
STC.library.promptPaymentDiscount.prototype.createCreditTransaction = function(transactionType, transactionId, creditTransactionType, discount, paymentTransactionId, discountItem, paymentDate) {
	if (!transactionType) {
		throw nlapiCreateError("TYPE_MANDATORY", "Type parameter is mandatory");
	}

	if (!transactionId) {
		throw nlapiCreateError("ID_MANDATORY", "ID parameter is mandatory");
	}

	if (!creditTransactionType) {
		throw nlapiCreateError("CREDIT_TRANSACTION_TYPE_MANDATORY", "CreditTransactionType parameter is mandatory");
	}

	if (isNaN(parseFloat(discount))) {
		throw nlapiCreateError("DISCOUNT_MANDATORY", "Discount parameter is mandatory");
	}

	if (!discountItem) {
		throw nlapiCreateError("DISCOUNT_ITEM_MANDATORY", "paymentTransactionId parameter is mandatory");
	}

	var creditTransaction = nlapiTransformRecord(transactionType, transactionId, creditTransactionType, {
		recordmode : 'dynamic'
	});

	if (paymentTransactionId) {
		creditTransaction.setFieldValue("custbody_stc_payment_transaction_id", paymentTransactionId);
	}

	var discRate = discount / parseFloat(creditTransaction.getFieldValue("total"));
	var sublists = ["item", "expense"];

	for ( var key in sublists) {
		var sublist = sublists[key];
		var lineItemCount = creditTransaction.getLineItemCount(sublist);

		if(this.singleLineCreditmemo){
			if(lineItemCount > 0)
			{

				var creditLines = {};
				var linesInCreditMemo = 1;
				for (var line = 1; line <= lineItemCount; line++) {

					var record = creditTransaction;
					creditTransaction.selectLineItem(sublist, line);
					var itemType = creditTransaction.getCurrentLineItemValue(sublist, "itemtype");
					var item = creditTransaction.getCurrentLineItemValue(sublist, "item");

					var unsupportedItemTypes = ['Description', 'Subtotal', 'Group', 'EndGroup'];

					if (unsupportedItemTypes.indexOf(itemType) > -1) {
						creditTransaction.selectLineItem(sublist, linesInCreditMemo);
						creditTransaction.setCurrentLineItemValue(sublist, "item", item);
						linesInCreditMemo++;
						creditTransaction.commitLineItem(sublist);
						continue;
					}

					var lineRate = creditTransaction.getCurrentLineItemValue(sublist, "rate");

					var conditionalItemTypes = ['Discount', 'Markup'];
					if ((conditionalItemTypes.indexOf(itemType) > -1) && (lineRate.indexOf('%') > -1)) {
						creditTransaction.selectLineItem(sublist, linesInCreditMemo);
						creditTransaction.setCurrentLineItemValue(sublist, "item", item);
						linesInCreditMemo++;
						creditTransaction.commitLineItem(sublist);
						continue;
					}

					var lineAmount = creditTransaction.getCurrentLineItemValue(sublist, "amount");
					var lineQuantity = creditTransaction.getCurrentLineItemValue(sublist, "quantity");
					var lineTaxCode = creditTransaction.getCurrentLineItemValue(sublist, "taxcode");
					var lineDepartment = creditTransaction.getCurrentLineItemValue(sublist, "department");
					var lineClass = creditTransaction.getCurrentLineItemValue(sublist, "class");
					var lineLocation = creditTransaction.getCurrentLineItemValue(sublist, "location");
					var taxRate = creditTransaction.getCurrentLineItemValue(sublist, "taxrate1");
					var taxAmount = creditTransaction.getCurrentLineItemValue(sublist, "tax1amt");
					var grossAmount = creditTransaction.getCurrentLineItemValue(sublist, "grossamt");

					if(!(lineTaxCode in creditLines)){
						creditLines[lineTaxCode] = {
							lineNumber: linesInCreditMemo,
							lineAmount: parseFloat(lineAmount),
							taxCode: lineTaxCode,
							grossAmount: parseFloat(grossAmount),
							lineQuantity: parseFloat(lineQuantity),
							lineDepartment: lineDepartment,
							lineClass: lineClass,
							lineLocation: lineLocation
						}
						linesInCreditMemo++;
					}
					else
					{
						creditLines[lineTaxCode].lineAmount += parseFloat(lineAmount);
						creditLines[lineTaxCode].grossAmount += parseFloat(grossAmount);
					}
				}


			
				for (var key in creditLines){
					
					creditTransaction.selectLineItem(sublist, creditLines[key].lineNumber);

					creditTransaction.setCurrentLineItemValue(sublist, "item", discountItem);
					creditTransaction.setCurrentLineItemValue(sublist, "quantity", creditLines[key].lineQuantity);
					creditTransaction.setCurrentLineItemValue(sublist, "taxcode", creditLines[key].taxCode);
					creditTransaction.setCurrentLineItemValue(sublist, "rate", "");

					if (creditLines[key].grossAmount) {
						creditTransaction.setCurrentLineItemValue(sublist, "grossamt", parseFloat(creditLines[key].grossAmount) * parseFloat(discRate));
					} else {
						creditTransaction.setCurrentLineItemValue(sublist, "grossamt", 0);
					}

					if (creditLines[key].lineDepartment != null) {
						creditTransaction.setCurrentLineItemValue(sublist, "department", creditLines[key].lineDepartment);
					}
				
					if (creditLines[key].lineClass != null) {
						creditTransaction.setCurrentLineItemValue(sublist, "class", creditLines[key].lineClass);
					}
				
					if (creditLines[key].lineLocation != null) {
						creditTransaction.setCurrentLineItemValue(sublist, "location", creditLines[key].lineLocation);
					}
				
					creditTransaction.commitLineItem(sublist);


				}
				for(var line = creditTransaction.getLineItemCount(sublist); line >= linesInCreditMemo; line--)
				{
					creditTransaction.removeLineItem(sublist, line);
				}
			}
		}
		else{
			for (var line = 1; line <= lineItemCount; line++) {
				this.updateSublistLine(creditTransaction, sublist, line, discRate, discountItem);
			}
		}
	}

	var lineNo = creditTransaction.findLineItemValue("apply", "apply", "T");

	creditTransaction.selectLineItem("apply", lineNo);
	totalDiscount = parseFloat(discount);

	creditTransaction.setCurrentLineItemValue("apply", "amount", totalDiscount);
	creditTransaction.commitLineItem("apply");

	if(paymentDate)
		creditTransaction.setFieldValue("trandate", paymentDate);

	nlapiSubmitRecord(creditTransaction, true, true);
};

/**
 * Update of the existing transaction to new value
 * 
 * @param transactionType
 * @param transactionId
 * @param discount
 */
STC.library.promptPaymentDiscount.prototype.updateCreditTransaction = function(transactionType, transactionId, origTransactionType, origTransactionId, discount, discountItem, paymentDate) {
	if (!transactionType) {
		throw nlapiCreateError("TYPE_MANDATORY", "Type parameter is mandatory");
	}

	if (!transactionId) {
		throw nlapiCreateError("ID_MANDATORY", "ID parameter is mandatory");
	}

	if (!origTransactionType) {
		throw nlapiCreateError("ORIGINAL_TYPE_MANDATORY", "Original Type parameter is mandatory");
	}

	if (!origTransactionId) {
		throw nlapiCreateError("ORIGINAL_ID_MANDATORY", "Original ID parameter is mandatory");
	}

	if (isNaN(parseFloat(discount))) {
		throw nlapiCreateError("DISCOUNT_MANDATORY", "Discount parameter is mandatory");
	}

	if (!discountItem) {
		throw nlapiCreateError("DISCOUNT_ITEM_MANDATORY", "Discount item parameter is mandatory");
	}

	var creditTransaction = nlapiLoadRecord(transactionType, transactionId, {
		recordmode : 'dynamic'
	});

	var lineNo = creditTransaction.findLineItemValue("apply", "internalid", origTransactionId);

	var sublists = ["item", "expense"];
	for ( var key in sublists) {
		var sublist = sublists[key];

		var lineItemCount = creditTransaction.getLineItemCount(sublist);
		for (var line = 1; line <= lineItemCount; line++) {
			creditTransaction.removeLineItem(sublist, 1);
		}
	}

	creditTransaction.selectLineItem("apply", lineNo);
	creditTransaction.setCurrentLineItemValue("apply", "apply", "F");
	creditTransaction.commitLineItem("apply");

	var newCreditTransaction = nlapiTransformRecord(origTransactionType, origTransactionId, transactionType, {
		recordmode : 'dynamic'
	});

	var discRate = discount / parseFloat(newCreditTransaction.getFieldValue("total"));
	var sublists = ["item", "expense"];

	for ( var key in sublists) {
		var sublist = sublists[key];

		var lineItemCount = newCreditTransaction.getLineItemCount(sublist);

		for (var line = 1; line <= lineItemCount; line++) {
			this.updateSublistLine(newCreditTransaction, sublist, line, discRate, discountItem);

			newCreditTransaction.selectLineItem(sublist, line);
			var lineItem = newCreditTransaction.getCurrentLineItemValue(sublist, "item");
			var lineQuantity = newCreditTransaction.getCurrentLineItemValue(sublist, "quantity");
			var lineRate = newCreditTransaction.getCurrentLineItemValue(sublist, "rate");
			var lineAmount = newCreditTransaction.getCurrentLineItemValue(sublist, "amount");
			var lineTaxCode = newCreditTransaction.getCurrentLineItemValue(sublist, "taxcode");
			var lineDepartment = newCreditTransaction.getCurrentLineItemValue(sublist, "department");
			var lineClass = newCreditTransaction.getCurrentLineItemValue(sublist, "class");
			var lineLocation = newCreditTransaction.getCurrentLineItemValue(sublist, "location");
			var taxRate = newCreditTransaction.getCurrentLineItemValue(sublist, "taxrate1");
			var taxAmount = newCreditTransaction.getCurrentLineItemValue(sublist, "tax1amt");

			creditTransaction.selectNewLineItem(sublist);
			creditTransaction.setCurrentLineItemValue(sublist, "item", lineItem);
			creditTransaction.setCurrentLineItemValue(sublist, "quantity", lineQuantity);
			creditTransaction.setCurrentLineItemValue(sublist, "rate", lineRate);
			creditTransaction.setCurrentLineItemValue(sublist, "amount", lineAmount);
			creditTransaction.setCurrentLineItemValue(sublist, "taxcode", lineTaxCode);
			creditTransaction.setCurrentLineItemValue(sublist, "taxrate1", taxRate);
			creditTransaction.setCurrentLineItemValue(sublist, "tax1amt", taxAmount);
			creditTransaction.setCurrentLineItemValue(sublist, "department", lineDepartment);
			creditTransaction.setCurrentLineItemValue(sublist, "class", lineClass);
			creditTransaction.setCurrentLineItemValue(sublist, "location", lineLocation);
			creditTransaction.commitLineItem(sublist);
		}
	}

	if (discount) {
		creditTransaction.selectLineItem("apply", lineNo);
		creditTransaction.setCurrentLineItemValue("apply", "apply", "T");
		totalDiscount = parseFloat(discount);
		creditTransaction.setCurrentLineItemValue("apply", "amount", totalDiscount);
		creditTransaction.commitLineItem("apply");
	}

	if(paymentDate)
		creditTransaction.setFieldValue("trandate", paymentDate);

	nlapiSubmitRecord(creditTransaction, true, true);
};

/**
 * Update of the existing transaction to new value
 * 
 * @param transactionType
 * @param transactionId
 * @param discount
 */
STC.library.promptPaymentDiscount.prototype.updateSublistLine = function(record, sublist, line, discountRate, discountItem) {
	if (!record) {
		throw nlapiCreateError("RECORD_MANDATORY", "Record parameter is mandatory");
	}

	if (!sublist) {
		throw nlapiCreateError("SUBLIST_MANDATORY", "Sublist parameter is mandatory");
	}

	if (!line) {
		throw nlapiCreateError("LINE_MANDATORY", "Line parameter is mandatory");
	}

	if (isNaN(parseFloat(discountRate))) {
		throw nlapiCreateError("DISCOUNT_RATE_MANDATORY", "Discount Rate parameter is mandatory");
	}

	if (!discountItem) {
		throw nlapiCreateError("DISCOUNT_ITEM_MANDATORY", "Discount item parameter is mandatory");
	}

	record.selectLineItem(sublist, line);

	var itemType = record.getCurrentLineItemValue(sublist, "itemtype");

	var unsupportedItemTypes = ['Description', 'Subtotal', 'Group', 'EndGroup'];

	if (unsupportedItemTypes.indexOf(itemType) > -1) {
		return false;
	}

	var lineRate = record.getCurrentLineItemValue(sublist, "rate");

	var conditionalItemTypes = ['Discount', 'Markup'];
	if ((conditionalItemTypes.indexOf(itemType) > -1) && (lineRate.indexOf('%') > -1)) {
		return false;
	}

	var lineAmount = record.getCurrentLineItemValue(sublist, "amount");
	var lineQuantity = record.getCurrentLineItemValue(sublist, "quantity");
	var lineTaxCode = record.getCurrentLineItemValue(sublist, "taxcode");
	var lineDepartment = record.getCurrentLineItemValue(sublist, "department");
	var lineClass = record.getCurrentLineItemValue(sublist, "class");
	var lineLocation = record.getCurrentLineItemValue(sublist, "location");
	var taxRate = record.getCurrentLineItemValue(sublist, "taxrate1");
	var taxAmount = record.getCurrentLineItemValue(sublist, "tax1amt");

	record.setCurrentLineItemValue(sublist, "item", discountItem);
	record.setCurrentLineItemValue(sublist, "quantity", lineQuantity);
	record.setCurrentLineItemValue(sublist, "taxcode", lineTaxCode);
	record.setCurrentLineItemValue(sublist, "rate", "");



		if (lineAmount) {
			record.setCurrentLineItemValue(sublist, "amount", parseFloat(lineAmount) * parseFloat(discountRate));
		} else {
			record.setCurrentLineItemValue(sublist, "amount", 0);
		}
		if (parseFloat(taxRate) == 0 && parseFloat(taxAmount) != 0) {
			record.setCurrentLineItemValue(sublist, "tax1amt", parseFloat(taxAmount) * parseFloat(discountRate));
		}
	

	if (lineDepartment != null) {
		record.setCurrentLineItemValue(sublist, "department", lineDepartment);
	}

	if (lineClass != null) {
		record.setCurrentLineItemValue(sublist, "class", lineClass);
	}

	if (lineLocation != null) {
		record.setCurrentLineItemValue(sublist, "location", lineLocation);
	}

	record.commitLineItem(sublist);

};

/**
 * Find existing credit transaction on the basis of payment id and transaction id
 * 
 * @param paymentTransactionId
 * @param transactionId
 * @returns null or object
 */
STC.library.promptPaymentDiscount.prototype.findCreditTransaction = function(paymentTransactionId, transactionId) {
	if (!paymentTransactionId) {
		throw nlapiCreateError("PAYMENT_TRANSACTION_ID_MANDATORY", "Payment Transaction ID parameter is mandatory");
	}

	if (!transactionId) {
		throw nlapiCreateError("TRANSACTION_ID_MANDATORY", "Transaction ID parameter is mandatory");
	}

	var result = null;

	var columns = [];
	columns.push(new nlobjSearchColumn("internalid", null, 'group'));
	columns.push(new nlobjSearchColumn("recordtype", null, 'group'));

	var filters = [];
	filters.push(new nlobjSearchFilter("custbody_stc_payment_transaction_id", null, "is", paymentTransactionId));
	filters.push(new nlobjSearchFilter("createdfrom", null, "is", transactionId));

	var search = nlapiSearchRecord("transaction", null, filters, columns);
	if (search) {
		result = {};
		var line = search[0];
		result.id = line.getValue("internalid", null, 'group');
		result.type = line.getValue("recordtype", null, 'group');
	}

	return result;
};

/**
 * Find all credit transactions created from the payment
 * 
 * @param paymentTransactionID
 * @returns {Array}
 */
STC.library.promptPaymentDiscount.prototype.findAllCreditTransactionsByPayment = function(paymentTransactionID) {
	if (!paymentTransactionID) {
		throw nlapiCreateError("PAYMENT_TRANSACTION_ID_MANDATORY", "Payment Transaction ID parameter is mandatory");
	}

	var transactions = [];
	var columns = [];
	columns.push(new nlobjSearchColumn("internalid", null, 'group'));
	columns.push(new nlobjSearchColumn("recordtype", null, 'group'));
	var filters = [];
	filters.push(new nlobjSearchFilter("custbody_stc_payment_transaction_id", null, "is", paymentTransactionID));

	var search = nlapiSearchRecord("transaction", null, filters, columns);

	for ( var key in search) {
		var result = search[key];
		var transaction = {};
		transaction.id = result.getValue("internalid", null, 'group');
		transaction.type = result.getValue("recordtype", null, 'group');

		transactions.push(transaction);
	}

	return transactions;
};

/**
 * Process delete of credit transactions
 * 
 * @param transactions
 * @param callback
 */
STC.library.promptPaymentDiscount.prototype.deleteCreditTransactions = function(transactions, callback) {
	if (!transactions) {
		throw nlapiCreateError("TRANSACTIONS_ARRAY_MANDATORY", "Transactions array is mandatory");
	}

	for (var i = transactions.length - 1; i >= 0; i--) {

		var transaction = transactions[i];
		this.deleteRecord(transaction.type, transaction.id);
		transactions.splice(i, 1);

		if (typeof callback === "function") {
			callback();
		}
	};
};

/**
 * Process delete of credit transactions
 * 
 * @param transactions
 * @param callback
 */
STC.library.promptPaymentDiscount.prototype.deleteRecord = function(recordtype, recordid) {
	if (!recordtype) {
		throw nlapiCreateError("RECORD_TYPE_MANDATORY", "Recordtype is mandatory");
	}
	if (!recordid) {
		throw nlapiCreateError("RECORD_ID_MANDATORY", "Recordid is mandatory");
	}

	nlapiDeleteRecord(recordtype, recordid);
};

/**
 * Get context and return
 * 
 * @returns context object
 */
STC.library.promptPaymentDiscount.prototype.getContext = function() {
	if (!this.context) {
		this.context = nlapiGetContext();
	}

	return this.context;
};

/**
 * Create object with payment information
 * 
 * @param action
 * @param transactionType
 * @param transactionId
 * @param transactions
 * @returns {object}
 */
STC.library.promptPaymentDiscount.prototype.createObject = function(actionType, transactionType, transactionId, tranid, actions, messages, author, email) {
	var object = {};
	object.action = actionType;
	object.id = transactionId;
	object.number = tranid;
	object.type = transactionType;

	object.actions = actions;
	object.messages = messages;

	object.author = author;
	object.email = email;

	return object;
};

/**
 * Add object to Scheduled Script Queue
 * 
 * @param object
 * @returns
 */
STC.library.promptPaymentDiscount.prototype.addToQueue = function(object, preference) {
	if (!object) {
		throw nlapiCreateError("OBJECT_MANDATORY", "Object parameter is mandatory");
	}

	if (preference == null || isNaN(parseInt(preference))) {
		preference = 1;
	} else {
		preference = parseInt(preference);
	}

	var string = JSON.stringify(object);
	var dateString = new Date().getTime();

	var modelQueue = new STC.model.queue();
	return modelQueue.addToQueue(dateString, string, preference);
};

/**
 * Reschedule prompt payment discount script
 * 
 * @param transactionType
 * @param transactionId
 * @param transactions
 */
STC.library.promptPaymentDiscount.prototype.schedule = function(actionType, transactionType, transactionId, tranid, actions, messages, author, email) {
	if (!actionType) {
		throw nlapiCreateError("ACTION_MANDATORY", "Action Type parameter is mandatory");
	}

	if (!transactionType) {
		throw nlapiCreateError("TYPE_MANDATORY", "Transaction Type parameter is mandatory");
	}

	if (!transactionId) {
		throw nlapiCreateError("ID_MANDATORY", "Transaction ID parameter is mandatory");
	}

	if (!actions) {
		throw nlapiCreateError("ACTIONS_MANDATORY", "Actions parameter is mandatory");
	}

	var object = this.createObject(actionType, transactionType, transactionId, tranid, actions, messages, author, email);
	this.addToQueue(object, 10);
	nlapiScheduleScript("customscript_stc_ss_ppd_process", "customdeploy_stc_ss_ppd_process");
};
