/**
 * Copyright © 2016, 2017, Oracle and/or its affiliates. All rights reserved.
 */

var STC = STC || {};
STC.library = STC.library || {};

STC.library.precalculation = function() {

};

/**
 * Calculate Amounts for transaction's applied discount
 * 
 * @param total
 * @param tax
 * @param totaldiscount
 * @returns {object} calculated results
 */

STC.library.precalculation.prototype.calculateDiscountedTransaction = function(shippingDetails, totaldiscount) {
	if (isNaN(parseFloat(shippingDetails.total)) || parseFloat(shippingDetails.total) == 0) {
		throw nlapiCreateError("TOTAL_MANDATORY", "Total parameter has to be set");
	}

	if (isNaN(parseFloat(shippingDetails.taxtotal))) {
		shippingDetails.taxtotal = 0;
	}

	if (isNaN(parseFloat(shippingDetails.shippingcost))) {
		shippingDetails.shippingcost = 0;
	}

	if (isNaN(parseFloat(shippingDetails.shippingTax))) {
		shippingDetails.shippingTax = 0;
	}

	if (isNaN(parseFloat(totaldiscount))) {
		totaldiscount = 0;
	}
	
	var total = parseFloat(shippingDetails.total);
	var tax = parseFloat(shippingDetails.taxtotal) - parseFloat(shippingDetails.shippingTax);
	var shippingcost = parseFloat(shippingDetails.shippingcost);
    var shippingTax = parseFloat(shippingDetails.shippingTax);

	totaldiscount = parseFloat(totaldiscount);

	var discsubtotal = 0;
	var discrate = totaldiscount / total;
	var disctotal = (1 - discrate) * total;
	var disctax = (1 - discrate) * tax;
	var discShippingCost = (1 - discrate) * shippingcost;
	var discShippingTax =  (1 - discrate) * shippingTax;

	if(shippingDetails.includeTaxforDiscount == 'F' && shippingDetails.includeShippingforDiscount == 'T'){
		discsubtotal = disctotal - discShippingTax - discShippingCost;
		disctotal = disctotal + shippingDetails.taxtotal - shippingTax;
		disctax = tax;
	}
	else if(shippingDetails.includeTaxforDiscount == 'T' && shippingDetails.includeShippingforDiscount == 'F'){
		discsubtotal = disctotal - disctax;
		disctotal = disctotal + shippingcost + shippingTax;
	}
	else if(shippingDetails.includeTaxforDiscount == 'F' && shippingDetails.includeShippingforDiscount == 'F'){
		discsubtotal = disctotal;
		disctotal = disctotal + tax + shippingTax + shippingcost;
		disctax = tax;
	}
	else{
		discsubtotal = disctotal - disctax - discShippingTax - discShippingCost;
		disctotal = disctotal;
	}

	var result = {
		total : disctotal,
		tax : disctax,
		subtotal : discsubtotal,
	};

	return result;
};

/**
 * Calculate total discount from total and rate
 * 
 * @param total
 * @param rate
 * @returns {Number}
 */
STC.library.precalculation.prototype.calcDiscountFromRate = function(total, rate) {
	if (isNaN(parseFloat(total))) {
		throw nlapiCreateError("TOTAL_MANDATORY", "Total parameter has to be set");
	}

	if (isNaN(parseFloat(rate))) {
		throw nlapiCreateError("RATE_MANDATORY", "Rate parameter has to be set");
	}

	total = parseFloat(total);
	rate = parseFloat(rate);

	var discount = total * (rate / 100);
	return discount;
};