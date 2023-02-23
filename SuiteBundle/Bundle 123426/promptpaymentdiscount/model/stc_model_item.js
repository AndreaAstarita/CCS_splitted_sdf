/**
 * Copyright © 2016, 2017, Oracle and/or its affiliates. All rights reserved.
 */
var STC = STC || {};
STC.model = STC.model || {};

STC.model.item = function() {
	this.name = "Prompt Payment Discount Item";
	this.incomeaccount = "Sales Discounts";
	this.incomeaccounttype = "OthIncome";
	this.expenseaccount = "Purchase Discounts";
	this.expenseaccounttype = "OthIncome";
};

/**
 * Get Prompt Payment Discount Item ID
 * 
 * @returns itemID
 * 
 */
STC.model.item.prototype.getDiscountItem = function() {
	var itemId = this.findDiscountItem();

	if (itemId) {
		return itemId;
	} else {
		throw nlapiCreateError("ITEM_NOT_FOUND", "Discount item was not found");
	}
};

/**
 * Find Prompt Payment Discount item
 * 
 * @returns null || itemID
 */
STC.model.item.prototype.findDiscountItem = function() {
	var itemId = null;
	var filters = [];
	filters.push(new nlobjSearchFilter("custitem_prompt_payment_discount_item", null, "is", "T"));

	var search = nlapiSearchRecord("item", null, filters);

	if (search) {
		itemId = search[0].getId();
	}

	return itemId;
};

/**
 * Find Prompt Payment Discount item by name
 * 
 * @returns null || itemID
 */
STC.model.item.prototype.findDiscountItemByName = function() {
	var itemId = null;
	var filters = [];
	filters.push(new nlobjSearchFilter("itemid", null, "is", this.name));

	var search = nlapiSearchRecord("item", null, filters);

	if (search) {
		itemId = search[0].getId();
	}

	return itemId;
};

/**
 * Set Prompt Payment Discount Item
 */
STC.model.item.prototype.setDiscountItem = function() {
	if (this.findDiscountItem()) {
		throw nlapiCreateError("ITEM_ALREADY_EXISTS", "Discount item already exists");
	}

	if (this.findDiscountItemByName()) {
		throw nlapiCreateError("ITEM_WITH_NAME_ALREADY_EXISTS", "Item with name '" + this.name + "' already exists");
	}

	this.createDiscountItem();
};

/**
 * Create Prompt Payment Discount Ttem
 */
STC.model.item.prototype.createDiscountItem = function() {
	var accountModel = new STC.model.account();

	var record = nlapiCreateRecord("otherchargeitem");
	record.setFieldValue("itemid", this.name);
	record.setFieldValue("custitem_prompt_payment_discount_item", "T");
	record.setFieldValue("includechildren", "T");

	var account = accountModel.findAccountByName(this.incomeaccount);
	if (!account) {
		account = accountModel.createAccount(this.incomeaccount, this.incomeaccounttype);
	}
	record.setFieldValue("incomeaccount", account);

	var account = accountModel.findAccountByName(this.expenseaccount);
	if (!account) {
		account = accountModel.createAccount(this.expenseaccount, this.expenseaccounttype);
	}
	record.setFieldValue("expenseaccount", account);

	var taxscheduleModel = new STC.model.taxschedules();
	var taxSchedule = taxscheduleModel.getTaxSchedule();
	record.setFieldValue("taxschedule", taxSchedule);

	var itemId = 0;

	try {
		itemId = nlapiSubmitRecord(record);
	} catch (e) {
		itemId = nlapiSubmitRecord(record, true, true);
		var context = nlapiGetContext();
		var email = context.getEmail();
		var author = context.getUser();

		var emailLibrary = new STC.library.email();
		emailLibrary.sendPPDItemWarningEmail(author, email, itemId, this.name);
	}
};