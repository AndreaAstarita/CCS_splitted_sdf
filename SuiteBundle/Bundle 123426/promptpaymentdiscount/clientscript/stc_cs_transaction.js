/**
 * Copyright © 2016, 2017, Oracle and/or its affiliates. All rights reserved.
 */

/**
 * The recordType (internal id) corresponds to the "Applied To" record in your script deployment.
 * 
 * @appliedtorecord recordType
 * 
 * @returns {Boolean} True to continue save, false to abort save
 */
function pageInit() {
	calculateDiscount();
}

function fieldChanged(type, name) {
	var fields = ["terms", "total", "taxtotal"];

	if (fields.indexOf(name) > -1) {
		calculateDiscount();
	}
}

function recalc() {
	calculateDiscount();
}

/**
 * Calculate discount and set fields values
 */
function calculateDiscount() {
    var discount = nlapiGetFieldValue("custbody_stc_discountpercent");
    var terms = nlapiGetFieldValue("terms");
    var taxtotal = parseFloat(nlapiGetFieldValue("taxtotal"));
    var shippingcost = parseFloat(nlapiGetFieldValue("shippingcost"));
    var shippingrate = parseFloat(nlapiGetFieldValue('shippingtax1rate'));
    if (isNaN(shippingrate)) {
		shippingrate = 0.0;
    }
    var shippingtax = 0;
    
    if(shippingcost){
        shippingtax = parseFloat((shippingrate * shippingcost)/ 100);
    }
    var context = nlapiGetContext();
    var includeShippingforDiscount = context.getPreference('TERMDISCOUNTSINCLUDESHIPPING');
    var includeTaxforDiscount = context.getPreference('TERMDISCOUNTSINCLUDETAX');

    if (isNaN(shippingcost)) {
		shippingcost = 0.0;
    }
    
    if (isNaN(taxtotal)) {
		taxtotal = 0.0;
    }
    
    var total = parseFloat(nlapiGetFieldValue("total"));

	if(includeTaxforDiscount == 'F' && includeShippingforDiscount == 'T'){
		total = total - taxtotal + shippingtax;
	}
	else if(includeTaxforDiscount == 'T' && includeShippingforDiscount == 'F'){
		total = total - shippingcost - shippingtax;
	}
	else if(includeTaxforDiscount == 'F' && includeShippingforDiscount == 'F'){
		total = total - taxtotal - shippingcost;
	}

	var shippingDetails = {
		total : total,
		taxtotal : taxtotal,
		shippingcost : shippingcost,
		shippingTax : shippingtax,
		includeTaxforDiscount : includeTaxforDiscount,
		includeShippingforDiscount : includeShippingforDiscount
	};
    
    if (total) {
        if (terms && !discount) {
            var url = nlapiResolveURL("SUITELET", "customscript_stc_sl_termvalidation", "customdeploy_stc_sl_termvalidation", true);
            var response = nlapiRequestURL(url, {"terms": terms});
            discount = parseFloat(response.getBody());
        }
        
        if (isNaN(parseFloat(discount))) {
            discount = 0;
        }

        var library = new STC.library.precalculation();
        disc_total = library.calcDiscountFromRate(total, discount);
        disc_total = nlapiFormatCurrency(JSON.stringify(disc_total));

        var result = library.calculateDiscountedTransaction(shippingDetails, disc_total);
       
        result.subtotal = nlapiFormatCurrency(JSON.stringify(result.subtotal));
		result.tax = nlapiFormatCurrency(JSON.stringify(result.tax));
		result.total = nlapiFormatCurrency(JSON.stringify(result.total));

        nlapiSetFieldValue("custbody_stc_amount_after_discount", result.subtotal);
        nlapiSetFieldValue("custbody_stc_tax_after_discount", result.tax);
        nlapiSetFieldValue("custbody_stc_total_after_discount", result.total);
    }
}
