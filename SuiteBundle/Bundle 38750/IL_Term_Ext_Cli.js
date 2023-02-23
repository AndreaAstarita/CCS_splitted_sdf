// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="e87ba5b298bd88b75192f780041191eced661744", TAG="e87ba5b298bd88b75192f780041191eced661744"
//    js\raw\ItalianAccountingLocalization\form\IL_Term_Ext_Cli.js
// -------------------------------------------------------------------------------
var saveRecord = function()
{
  console.log("function saveRecord BEGIN");
  var autoGenerateTermDetails = (nlapiGetFieldValue("custrecord_clu_il_auto_generate_details") == "T");
  var numberOfDueDates = nlapiGetFieldValue("custrecord_clu_il_number_of_installments");

  if(autoGenerateTermDetails == true && numberOfDueDates == "")
  {
    alert("Impossibile salvare, popolare i seguente campo: NUMBER OF INSTALLMENTS\r\noppure disttivirate l'Auto generate term details");
    return false;
  }
  console.log("function saveRecord END");
  return true;
}