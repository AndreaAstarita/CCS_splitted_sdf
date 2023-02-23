/**
 * Copyright 2020 NetSuite Inc. User may not copy, modify, distribute, or re-bundle or otherwise make available this code.
 */
 var StrMsgs = {};
 
 var MiscAccountID = 76;

 function PageInit(type){
     StrMsgs = JSON.parse(nlapiGetFieldValue('custpage_cs_msgs'));
 };

function OnFieldChanged(type, name, line) {

    if (name === 'custrecord_100_percent_non_deductable' || name === 'subsidiary') {
        var nonDeductable = nlapiGetFieldValue('custrecord_100_percent_non_deductable');
       
        if  (nonDeductable == "T") {
			
             if (name !='subsidiary' ) {
              nlapiSetFieldValue("custrecord_4110_non_deductible", false);
              nlapiSetFieldValue("custpage_4110_nondeductible_parent", '');
              nlapiSetFieldValue("reversecharge", true);
			  try{              
                  var accRecord = nlapiLoadRecord("account",MiscAccountID );
				  } catch (ex) {
							var errorMsg = ex.getCode != null ? ex.getCode() + ': ' + ex.getDetails() : 'Error: ' + (ex.message != null ? ex.message : ex);
							nlapiLogExecution('AUDIT', 'tax_codes_cs', errorMsg);
						}
              if(accRecord && accRecord.getFieldValue("accttype") == 'Expense'){
                  nlapiSetFieldValue("custrecord_4110_nondeductible_account",MiscAccountID);
               }
              var fieldIds = ["reversecharge","custrecord_4110_non_deductible",
		          "custpage_4110_nondeductible_parent"
		       ];
		       for(var i = 0; i < fieldIds.length; i++){
                  SetStatus(fieldIds[i],"disabled");
    	        }                           

             }
            } else if (name != 'subsidiary') {
              nlapiSetFieldValue("reversecharge", false);
              var fieldIds = ["reversecharge","custrecord_4110_non_deductible",
              "custpage_4110_nondeductible_parent"
           ];
           for(var i = 0; i < fieldIds.length; i++){
              SetStatus(fieldIds[i],"Normal");
            }

                         
        }               
    }
   
  	
};

function SetStatus(ID, displayType){
    field = nlapiGetField(ID);
	if(field) {
		field.setDisplayType(displayType);
	}
}

function SaveRecord(){
    var notionalRate = nlapiGetFieldValue('parent');  
    var nonDeductable = nlapiGetFieldValue('custrecord_100_percent_non_deductable');
    var nonDeductableExpAccount = nlapiGetFieldValue('custrecord_4110_nondeductible_account');    
    
    if (nonDeductable == 'T' && (notionalRate == '' || nonDeductableExpAccount =='')) {
        if (notionalRate == '' && nonDeductableExpAccount !='') {
            showAlertBox("message", "Information", StrMsgs['TAX_CODE_100_PERCENT_NON_DEDUCTABLE_WARNING_MESSAGE'], 1)
        }
        else if (notionalRate == '' && nonDeductableExpAccount ==''){
            showAlertBox("message", "Information", StrMsgs['TAX_CODE_100_PERCENT_NOTIONAL_AND_EXP_WARNING_MESSAGE'], 1)
        }
        else if (nonDeductableExpAccount == '') {
            showAlertBox("message", "Information", StrMsgs['TAX_CODE_100_PERCENT_NON_DEDUCTABLE_EXP_WARNING_MESSAGE'], 1)
        }
        return false;
    }

    var nonDeductableRateDerivedFrom = nlapiGetFieldValue('custpage_4110_nondeductible_parent');
    var reverseCharge = nlapiGetFieldValue('reversecharge');
	var partialNonDeductable = nlapiGetFieldValue('custrecord_4110_non_deductible');

    if( nonDeductableRateDerivedFrom != -1 & reverseCharge == "T" && partialNonDeductable !="T") {
        if(!notionalRate) {
            showAlertBox("message", "Information", StrMsgs['TAX_CODE_NOTIONAL_RATE_DERIVED_FROM_WARNING_MESSAGE'], 1)
            return false;
        }
    } 

	return true;    
};


 