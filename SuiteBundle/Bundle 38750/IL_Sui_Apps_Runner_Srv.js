// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="e87ba5b298bd88b75192f780041191eced661744", TAG="e87ba5b298bd88b75192f780041191eced661744"
//    js\raw\Framework\conf\FW_Constants.js
//    js\raw\Framework\func\FW_Func_Array.js
//    js\raw\Framework\func\FW_Func_Crypto.js
//    js\raw\Framework\func\FW_Func_Number.js
//    js\raw\Framework\func\FW_Func_VerboseDebug.js
//    js\raw\Framework\func\FW_Func_String.js
//    js\raw\Framework\func\FW_Func_DateTime.js
//    js\raw\Framework\func\FW_Func_Serialization.js
//    js\raw\Framework\func\FW_Func_SerializerEngine.js
//    js\raw\Framework\func\FW_Func_Record.js
//    js\raw\Framework\tab\FW_Config.js
//    js\raw\Framework\func\FW_Func_Config.js
//    js\raw\Framework\func\FW_Func_Debug.js
//    js\raw\Framework\func\FW_Func_Email.js
//    js\raw\Framework\tab\FW_Entity.js
//    js\raw\Framework\tab\FW_Translation.js
//    js\raw\Framework\func\FW_Func_Translation.js
//    js\raw\Framework\func\FW_Func_Common.js
//    js\raw\ItalianAccountingLocalization\conf\IL_Constants.js
//    js\raw\ItalianAccountingLocalization\tab\IL_ClientReport.js
//    js\raw\ItalianAccountingLocalization\func\IL_Func_ClientReports_commons.js
//    js\raw\ItalianAccountingLocalization\func\IL_Func_ReportsDebugger.js
//    js\raw\Framework\tab\FW_Subsidiary.js
//    js\raw\Framework\tab\FW_AccountingPeriod.js
//    js\raw\Framework\tab\FW_Item.js
//    js\raw\Framework\tab\FW_Transaction.js
//    js\raw\Framework\tab\FW_TaxPeriod.js
//    js\raw\Framework\tab\FW_TemplateXml.js
//    js\raw\Framework\tab\FW_ScheduledTask.js
//    js\raw\Framework\tab\FW_Invoice.js
//    js\raw\Framework\tab\FW_Estimate.js
//    js\raw\Framework\tab\FW_VendorBill.js
//    js\raw\Framework\tab\FW_SalesOrder.js
//    js\raw\Framework\tab\FW_CreditMemo.js
//    js\raw\Framework\tab\FW_PurchaseOrder.js
//    js\raw\Framework\tab\FW_VendorCredit.js
//    js\raw\Framework\tab\FW_CashSale.js
//    js\raw\Framework\func\FW_Func_Transaction.js
//    js\raw\Framework\func\FW_Func_XMLTemplate.js
//    js\raw\ItalianAccountingLocalization\tab\IL_VAT_Register.js
//    js\raw\ItalianAccountingLocalization\tab\IL_VAT_Settlement.js
//    js\raw\ItalianAccountingLocalization\func\IL_Func_ClientReports.js
//    js\raw\ItalianAccountingLocalization\sui\IL_Sui_Apps_Runner_Srv.js
// -------------------------------------------------------------------------------
var clu = {};
// --- costanti
clu.cnst = {};
clu.cnst.FW = {};
// --- funzioni
clu.func = {};
clu.func.FW = {};
// --- classi
clu.cla = {};
clu.cla.FW = {};
// --- tipi di record/field
clu.tab = {};
clu.tab.FW = {};
clu.entfld = {};
clu.entfld.FW = {};
clu.tranbodyfld = {};
clu.tranbodyfld.bundle = {};
clu.tranbodyfld.FW = {};
clu.trancolfld = {};
clu.trancolfld.FW = {};
clu.otherfld = {};
clu.otherfld.FW = {};
clu.itemfld = {};
clu.itemfld.FW = {};
clu.crmfld = {};
clu.crmfld.FW = {};
// --- tipi di script
// CLIENT / UE
clu.form = {};
clu.form.FW = {};
// SCHEDULED
clu.proc = {};
clu.proc.FW = {};
// WIZARD (suitelet)
clu.wiz = {};
clu.wiz.FW = {};
// PORTLET
clu.por = {};
clu.por.FW = {};
// SUITELET
clu.sui = {};
clu.sui.FW = {};
// MASS UPDATE
clu.upd = {};
clu.upd.FW = {};
// --- ricerche/report
clu.search = {};
clu.search.FW = {};
// INSTALL SCRIPT
clu.inst = {};
clu.inst.FW = {};
// RESTLET
clu.rest = {};
clu.rest.FW = {};




// ----------------------------------------------------------
// ALTRE COSTANTI
// ----------------------------------------------------------
clu.cnst.checkbox = {};
clu.cnst.checkbox.checked = 'T';
clu.cnst.checkbox.unchecked = 'F';

clu.cnst.pageOp = {};
clu.cnst.pageOp.view = 'view';
clu.cnst.pageOp.edit = 'edit';
clu.cnst.pageOp.create = 'create';
clu.cnst.pageOp.copy = 'copy';
clu.cnst.pageOp.directListEdit = 'xedit';
clu.cnst.pageOp.del = 'delete';
clu.cnst.pageOp.print = 'print';
clu.cnst.pageOp.email = 'email';
clu.cnst.pageOp.approve = 'approve';
clu.cnst.pageOp.pack = 'pack';
clu.cnst.pageOp.ship = 'ship';

clu.cnst.debug = {};
clu.cnst.debug.all = false;
clu.cnst.debug.none = false;
clu.cnst.debug.FW = {};
clu.cnst.debug.FW.all = false;
clu.cnst.debug.FW.none = false;

clu.cnst.adminEmails = ['diagnostic@clustin.com'];

// ----------------------------------------------------------
// DATI CLUSTIN
// ----------------------------------------------------------
clu.cnst.clustinData = {};
clu.cnst.clustinData.FiscalCode = '03405810049';


// ----------------------------------------------------------
// BUNDLE TRANSACTION BODY FIELDS
// ----------------------------------------------------------
// International Tax Reports
clu.tranbodyfld.bundle.ITR_NatureOfTransactionCode = {};
clu.tranbodyfld.bundle.ITR_NatureOfTransactionCode = 'custbody_notc';
clu.tranbodyfld.bundle.ITR_DeliveryTerms = {};
clu.tranbodyfld.bundle.ITR_DeliveryTerms = 'custbody_delivery_terms';
clu.tranbodyfld.bundle.ITR_TaxCodeNonDeductible = {};
clu.tranbodyfld.bundle.ITR_TaxCodeNonDeductible.id = 'custrecord_4110_non_deductible';
// Withholding Tax
clu.tranbodyfld.bundle.WHT_PaymentInternalIDSourcePayment = {};
clu.tranbodyfld.bundle.WHT_PaymentInternalIDSourcePayment = 'custbody_4601_pymnt_ref_id';
clu.tranbodyfld.bundle.WHT_ReferenceDocumentInternalID = {};
clu.tranbodyfld.bundle.WHT_ReferenceDocumentInternalID = 'custbody_4601_doc_ref_id';


// ----------------------------------------------------------
// MASCHERE
// ----------------------------------------------------------

// --- MASCHERA "[FW] Config"
clu.form.FW.Config = {};
clu.form.FW.Config.vars = {};
clu.form.FW.Config.func = {};



// ----------------------------------------------------------
// SUITELET
// ----------------------------------------------------------

// SUITELET FW Serialization
clu.sui.FW.Serialization = {};
clu.sui.FW.Serialization.func = {};
clu.sui.FW.Serialization.vars = {};
// script legati alla suitelet
clu.sui.FW.Serialization.script = {};
clu.sui.FW.Serialization.script.SRV = {};
clu.sui.FW.Serialization.script.SRV.id = 'customscript_clu_fw1';
clu.sui.FW.Serialization.script.CLI = {};
clu.sui.FW.Serialization.script.CLI.id = 'customscript_clu_fw2';

// SUITELET FW Config
clu.sui.FW.Config = {};
clu.sui.FW.Config.func = {};
clu.sui.FW.Config.vars = {};
// script legati alla suitelet
clu.sui.FW.Config.script = {};
clu.sui.FW.Config.script.SRV = {};
clu.sui.FW.Config.script.SRV.id = 'customscript_clu_fw5';
clu.sui.FW.Config.script.CLI = {};
clu.sui.FW.Config.script.CLI.id = 'customscript_clu_fw6';

// SUITELET FW Submit Field
clu.sui.FW.SubmitField = {};
clu.sui.FW.SubmitField.func = {};
clu.sui.FW.SubmitField.vars = {};


// ----------------------------------------------------------
// SCHEDULED
// ----------------------------------------------------------

// ---
// SCHEDULED FW Scheduled Tasks
// ---
clu.proc.FW.SchTasks = {};
clu.proc.FW.SchTasks.func = {};
clu.proc.FW.SchTasks.vars = {};
// script legati allo scheduled task
clu.proc.FW.SchTasks.script = {};
clu.proc.FW.SchTasks.script.SRV = {};
clu.proc.FW.SchTasks.script.SRV.id = 'customscript_clu_fwXXXXXXXXXXXX';
clu.proc.FW.SchTasks.script.SRV.deployments = {};
clu.proc.FW.SchTasks.script.SRV.deployments.SchTasks_NotScheduled = {};
clu.proc.FW.SchTasks.script.SRV.deployments.SchTasks_NotScheduled.id = 'customdeploy_clu_fwXXXXXXX_XXXXXXXX';
clu.proc.FW.SchTasks.script.SRV.params = {};
clu.proc.FW.SchTasks.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.FW.SchTasks.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_fwXXXXXXXXXX_XXXXXXXXX';


// ----------------------------------------------------------
// MASS UPDATES
// ----------------------------------------------------------
// update per aggiornamento campi non aggiornabili da interfaccia NS
clu.upd.FW.SetFields = {};
clu.upd.FW.SetFields.func = {};
clu.upd.FW.SetFields.vars = {};
// script legati all'update
clu.upd.FW.SetFields.script = {};
clu.upd.FW.SetFields.script.SRV = {};
clu.upd.FW.SetFields.script.SRV.id = 'customscript_clu_fw8';
clu.upd.FW.SetFields.script.SRV.params = {};
clu.upd.FW.SetFields.script.SRV.params.FieldId = {};
clu.upd.FW.SetFields.script.SRV.params.FieldId.id = 'custscript_clu_fw8_1';
clu.upd.FW.SetFields.script.SRV.params.FieldValue = {};
clu.upd.FW.SetFields.script.SRV.params.FieldValue.id = 'custscript_clu_fw8_2';
clu.upd.FW.SetFields.script.SRV.params.UseLoadRecord = {};
clu.upd.FW.SetFields.script.SRV.params.UseLoadRecord.id = 'custscript_clu_fw8_3';
clu.upd.FW.SetFields.script.SRV.params.InterruptUpdate = {};
clu.upd.FW.SetFields.script.SRV.params.InterruptUpdate.id = 'custscript_clu_fw8_4';
// ----------------------------------------------------------



// ----------------------------------------------------------
// SAVED SEARCH
// ----------------------------------------------------------
clu.search.FW.ScheduledTask_AscendingQueue = {};
clu.search.FW.ScheduledTask_AscendingQueue.id = 'customsearch_clu_fw1';
// ----------------------------------------------------------
clu.search.FW.AggregateLock_DescendingQueue = {};
clu.search.FW.AggregateLock_DescendingQueue.id = 'customsearch_clu_fw2';
// ----------------------------------------------------------
clu.search.FW.AggregateWorkflow_DescendingQueue = {};
clu.search.FW.AggregateWorkflow_DescendingQueue.id = 'customsearch_clu_fw3';
// ----------------------------------------------------------

clu.func.FW.array = new Object();

clu.func.FW.array.indexOf = function(p_oaArray, // array in cui cercare
                                     p_oObj,  // oggetto da cercare
                                     p_bCompareAsStrings // se vale true, viene eseguita una conversione
                                                         // a stringa di ogni elemento e di quello da cercare,
                                                         // prima della comparazione
                                     ) {
  // -----------------------------------------------
  var oObjToCompareWith = null;
  var oObjToLookFor = p_oObj;
  // -----------------------------------------------
  if (p_bCompareAsStrings)
  {
    oObjToLookFor = ''+oObjToLookFor;
  }
  // -----------------------------------------------
  for (var iCount = 0; iCount < p_oaArray.length; iCount++)
  {
    oObjToCompareWith = p_oaArray[iCount];
    // -----------------------------------------------
    if (p_bCompareAsStrings)
    {
      oObjToCompareWith = ''+oObjToCompareWith;
    }
    // -----------------------------------------------
    if (oObjToCompareWith == oObjToLookFor)
    {
      return iCount;
    }
    // -----------------------------------------------
  }
  // -----------------------------------------------
  return -1;
}

clu.func.FW.array.isArray = function(p_oObj) {
    if (!p_oObj)
      return false;
    
    return p_oObj.constructor == Array;
}

clu.func.FW.array.containsKey = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oMap'}, // hashtable in cui cercare
                            {id: 'oKey'}, // chiave da cercare
                            {id: 'bCompareAsString'} // se vale true, viene eseguita una conversione
                                                     // a stringa di ogni chiave e di quella da cercare
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oaAllKeys = clu.func.FW.array.getAllKeys({oMap: _P.oMap});
  
  return (clu.func.FW.array.indexOf(_L.oaAllKeys, _P.oKey, _P.bCompareAsString) >= 0);
}

// ---------------------------------------------------------
// restituisce true se in _P.oMap sono presenti tutte le chiavi
// specificate in _P.oaKeys
// ---------------------------------------------------------
clu.func.FW.array.containsAllKeys = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oMap'}, // hashtable in cui cercare
                            {id: 'oaKeys'}, // array di chiavi da cercare
                            {id: 'bCompareAsString'} // se vale true, viene eseguita una conversione
                                                     // a stringa di ogni chiave e di quelle da cercare
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oaAllKeys = clu.func.FW.array.getAllKeys({oMap: _P.oMap});
  
  for (_L.iCount = 0; _L.iCount < _P.oaKeys.length; _L.iCount++)
  {
    _L.oKeyToFind = _P.oaKeys[_L.iCount];
    if (clu.func.FW.array.indexOf(_L.oaAllKeys, _L.oKeyToFind, _P.bCompareAsString) < 0)
    {
      return false;
    }
  }
  
  return true;
}

// ---------------------------------------------------------
// restituisce true se in _P.oMap e' presente almeno una chiave
// tra quelle specificate in _P.oaKeys
// ---------------------------------------------------------
clu.func.FW.array.containsAtLeastOneKey = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oMap'}, // hashtable in cui cercare
                            {id: 'oaKeys'}, // array di chiavi da cercare
                            {id: 'bCompareAsString'} // se vale true, viene eseguita una conversione
                                                     // a stringa di ogni chiave e di quelle da cercare
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oaAllKeys = clu.func.FW.array.getAllKeys({oMap: _P.oMap});
  
  for (_L.iCount = 0; _L.iCount < _P.oaKeys.length; _L.iCount++)
  {
    _L.oKeyToFind = _P.oaKeys[_L.iCount];
    if (clu.func.FW.array.indexOf(_L.oaAllKeys, _L.oKeyToFind, _P.bCompareAsString) >= 0)
    {
      return true;
    }
  }
  
  return false;
}

clu.func.FW.array.getAllKeys = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oMap'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.saKeys = new Array();
  for (_L.sKey in _P.oMap)
  {
    if (_P.oMap.hasOwnProperty(_L.sKey))
    {
      _L.saKeys.push(_L.sKey);
    }
  }
  return _L.saKeys;
}

clu.func.FW.array.getAllValues = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oMap'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oaValues = new Array();
  for (_L.sKey in _P.oMap)
  {
    if (_P.oMap.hasOwnProperty(_L.sKey))
    {
      _L.oaValues.push(_P.oMap[_L.sKey]);
    }
  }
  return _L.oaValues;
}

clu.func.FW.array.keyCount = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oMap'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.saAllKeys = clu.func.FW.array.getAllKeys({oMap: _P.oMap});
  return _L.saAllKeys.length;
  
  //_L.nKeyCount = 0;
  //for (_L.sKey in _P.oMap)
  //{
  //  if (_P.oMap.hasOwnProperty(_L.sKey))
  //  {
  //    _L.nKeyCount++;
  //  }
  //}
  //return _L.nKeyCount;
}

clu.func.FW.array.removeByElement = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oaArray'},
                            {id: 'oElement'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oaArray = _P.oaArray;
  
  for(_L.iCount = 0; _L.iCount < _L.oaArray.length; _L.iCount++)
  {
    if (_L.oaArray[_L.iCount] == _P.oElement)
    {
      _L.oaArray.splice(_L.iCount, 1);
      break;
    }
  }
  return _L.oaArray;
}

clu.func.FW.array.containsElement = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oaArray'},
                            {id: 'oElement'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  //_L.oaArray = _P.oaArray;
  //
  //for(_L.iCount = 0; _L.iCount < _L.oaArray.length; _L.iCount++)
  //{
  //  if (_L.oaArray[_L.iCount] == _P.oElement)
  //  {
  //    return true;
  //  }
  //}
  //return false;
  return (_P.oaArray.indexOf(_P.oElement) >= 0);
}

clu.func.FW.array.removeMapElementsByKey = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oMap'},
                            {id: 'oaKeyToRemove'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oMapToRet = new Array();
  
  for (_L.oKey in _P.oMap)
  {
    if (clu.func.FW.array.indexOf(_P.oaKeyToRemove, _L.oKey) == -1)
    {
      _L.oMapToRet[_L.oKey] = _P.oMap[_L.oKey];
    }
  }
  
  return _L.oMapToRet;
}

// ---------------------------------------------------------
// dato l'array _P.oaArray, restituisce un'hashtable cosi' composta:
// - chiave: valore dell'elemento duplicato (_P.oaArray[idx])
// - valore: object composto da:
//           .nCount = numero di occorrenze dell'elemento
// ---------------------------------------------------------
clu.func.FW.array.getDuplicateElements = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oaArray'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oMapElementsCount = new Array();
  
  for (_L.iCount = 0; _L.iCount < _P.oaArray.length; _L.iCount++)
  {
    _L.oElementValue = _P.oaArray[_L.iCount];
    if (typeof(_L.oMapElementsCount[_L.oElementValue]) == 'undefined')
    {
      _L.oMapElementsCount[_L.oElementValue] =
      {
        nCount: 0
      };
    }
    _L.oMapElementsCount[_L.oElementValue].nCount++;
  }
  
  _L.oMapDuplicateElements = new Array();
  for (_L.oElementValue in _L.oMapElementsCount)
  {
    if (_L.oMapElementsCount[_L.oElementValue].nCount > 1)
    {
      _L.oMapDuplicateElements[_L.oElementValue] = _L.oMapElementsCount[_L.oElementValue];
    }
  }
  
  return _L.oMapDuplicateElements;
}

// ---------------------------------------------------------
// aggiunge l'elemento _P.oElement all'array _P.oaArray se
// non ancora presente
// ATTENZIONE: VIENE MODIFICATO L'ARRAY ORIGINALE
// ---------------------------------------------------------
clu.func.FW.array.pushIfNotExists = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oaArray'},
                   {id: 'oElement'},
                   {id: 'bCompareAsStrings', defVal: false}];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.bExists = false;
  
  if (_P.bCompareAsStrings)
  {
    _L.bExists = (clu.func.FW.array.indexOf(_P.oaArray, _P.oElement, _P.bCompareAsStrings) != -1);
  }
  else
  {
    _L.bExists = (_P.oaArray.indexOf(_P.oElement) != -1);
  }
  
  if (!_L.bExists)
  {
    _P.oaArray.push(_P.oElement);
  }
}

// ---------------------------------------------------------
// checks if two arrays are equal, in a shallow way:
// - it does not go recursively if elemnts of the arrays
//   are arrays themselves (this can be enhanced, addind a
//   new parameter)
// - if different instances of objects with same members
//   result in being different (in general, {b:1} != {b:1})
// - the arrays elements mush have the same order (it can be
//   implemented to behave differently adding a new
//   parameter)
// 
// NOTE: if both arrays are null, true is returned
// ---------------------------------------------------------
clu.func.FW.array.equal = function(_P)
{
  var _L = {
    sFunctionName: 'clu.func.FW.array.equal',
    oaParDescr: [{id: 'oaArray1'},
                 {id: 'oaArray2'}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  if (_P.oaArray1 == null
      && _P.oaArray2 == null)
  {
    return true;
  }
  
  // if one of the arrays is null,
  // but not both, then they are different
  if (_P.oaArray1 == null
      || _P.oaArray2 == null)
  {
    return false;
  }
  
  // length must be the same
  if (_P.oaArray1.length != _P.oaArray2.length)
  {
    return false;
  }
  
  // checking element by element
  for (_L.iCount = 0; _L.iCount < _P.oaArray1.length; _L.iCount++)
  {
    if (_P.oaArray1[_L.iCount] != _P.oaArray2[_L.iCount])
    {
      return false;
    }
  }
  
  return true;
}

// ---------------------------------------------------------
// checks if two hashtables have exactly the same keys
// ---------------------------------------------------------
clu.func.FW.array.haveSameKeys = function (_P) {
  var _L = {
    sFunctionName: 'clu.func.FW.array.haveSameKeys',
    oaParDescr: [{id: 'oMap1'}, // hashtable 1
                 {id: 'oMap2'} // hashtable 2
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  if (clu.func.FW.array.keyCount({oMap: _P.oMap1}) != clu.func.FW.array.keyCount({oMap: _P.oMap2}))
  {
    return false;
  }
  
  for (_L.oKey_Map1 in _P.oMap1)
  {
    if (typeof(_P.oMap2[_L.oKey_Map1]) == 'undefined')
    {
      return false;
    }
  }
  
  return true;
}

// ---------------------------------------------------------
// extracts the element corresponding to the given key in
// the given hashtable
// ---------------------------------------------------------
clu.func.FW.array.getByKey = function (_P) {
  var _L = {
    sFunctionName: 'clu.func.FW.array.getByKey',
    oaParDescr: [{id: 'oMap'}, // hashtable where to look for
                 {id: 'oKey'}, // key to look for
                 {id: 'bCompareAsString'} // if true, _P.oKey and every key in the
                                          // hashtable are casted to string before
                                          // being compared
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oKey_ToLookFor = _P.oKey;
  if (_P.bCompareAsString)
  {
    _L.oKey_ToLookFor = ''+_L.oKey_ToLookFor;
  }
  for (_L.oKey_Current in _P.oMap)
  {
    _L.oElem_Current = _P.oMap[_L.oKey_Current];
    if (_P.bCompareAsString)
    {
      _L.oKey_Current = ''+_L.oKey_Current;
    }
    
    if (_L.oKey_Current == _L.oKey_ToLookFor)
    {
      return _L.oElem_Current;
    }
  }
  
  return null;
}



clu.func.FW.crypto = new Object();
clu.func.FW.crypto.vars = new Object();
clu.func.FW.crypto.func = new Object();


// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// UTF-8
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
clu.func.FW.crypto.utf8_encode = function( argString ) {
    // http://kevin.vanzonneveld.net
    // +   original by: Webtoolkit.info (http://www.webtoolkit.info/)
    // +   improved by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
    // +   improved by: sowberry
    // +    tweaked by: Jack
    // +   bugfixed by: Onno Marsman
    // +   improved by: Yves Sucaet
    // +   bugfixed by: Onno Marsman
    // +   bugfixed by: Ulrich
    // *     example 1: utf8_encode('Kevin van Zonneveld');
    // *     returns 1: 'Kevin van Zonneveld'

    var string = (argString+''); // .replace(/\r\n/g, "\n").replace(/\r/g, "\n");

    var utftext = "";
    var start, end;
    var stringl = 0;

    start = end = 0;
    stringl = string.length;
    for (var n = 0; n < stringl; n++) {
        var c1 = string.charCodeAt(n);
        var enc = null;

        if (c1 < 128) {
            end++;
        } else if (c1 > 127 && c1 < 2048) {
            enc = String.fromCharCode((c1 >> 6) | 192) + String.fromCharCode((c1 & 63) | 128);
        } else {
            enc = String.fromCharCode((c1 >> 12) | 224) + String.fromCharCode(((c1 >> 6) & 63) | 128) + String.fromCharCode((c1 & 63) | 128);
        }
        if (enc !== null) {
            if (end > start) {
                utftext += string.substring(start, end);
            }
            utftext += enc;
            start = end = n+1;
        }
    }

    if (end > start) {
        utftext += string.substring(start, string.length);
    }

    return utftext;
}

clu.func.FW.crypto.utf8_decode = function( str_data ) {
    // http://kevin.vanzonneveld.net
    // +   original by: Webtoolkit.info (http://www.webtoolkit.info/)
    // +      input by: Aman Gupta
    // +   improved by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
    // +   improved by: Norman "zEh" Fuchs
    // +   bugfixed by: hitwork
    // +   bugfixed by: Onno Marsman
    // +      input by: Brett Zamir (http://brett-zamir.me)
    // +   bugfixed by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
    // *     example 1: utf8_decode('Kevin van Zonneveld');
    // *     returns 1: 'Kevin van Zonneveld'

    var tmp_arr = [], i = 0, ac = 0, c1 = 0, c2 = 0, c3 = 0;
    
    str_data += '';
    
    while ( i < str_data.length ) {
        c1 = str_data.charCodeAt(i);
        if (c1 < 128) {
            tmp_arr[ac++] = String.fromCharCode(c1);
            i++;
        } else if ((c1 > 191) && (c1 < 224)) {
            c2 = str_data.charCodeAt(i+1);
            tmp_arr[ac++] = String.fromCharCode(((c1 & 31) << 6) | (c2 & 63));
            i += 2;
        } else {
            c2 = str_data.charCodeAt(i+1);
            c3 = str_data.charCodeAt(i+2);
            tmp_arr[ac++] = String.fromCharCode(((c1 & 15) << 12) | ((c2 & 63) << 6) | (c3 & 63));
            i += 3;
        }
    }

    return tmp_arr.join('');
}


// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// MD5
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
clu.func.FW.crypto.md5 = function(str) {
    // http://kevin.vanzonneveld.net
    // +   original by: Webtoolkit.info (http://www.webtoolkit.info/)
    // + namespaced by: Michael White (http://getsprink.com)
    // +    tweaked by: Jack
    // +   improved by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
    // +      input by: Brett Zamir (http://brett-zamir.me)
    // +   bugfixed by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
    // -    depends on: utf8_encode
    // *     example 1: md5('Kevin van Zonneveld');
    // *     returns 1: '6e658d4bfcb59cc13f96c14450ac40b9'
 
    var xl;
 
    var rotateLeft = function (lValue, iShiftBits) {
        return (lValue<<iShiftBits) | (lValue>>>(32-iShiftBits));
    };
 
    var addUnsigned = function (lX,lY) {
        var lX4,lY4,lX8,lY8,lResult;
        lX8 = (lX & 0x80000000);
        lY8 = (lY & 0x80000000);
        lX4 = (lX & 0x40000000);
        lY4 = (lY & 0x40000000);
        lResult = (lX & 0x3FFFFFFF)+(lY & 0x3FFFFFFF);
        if (lX4 & lY4) {
            return (lResult ^ 0x80000000 ^ lX8 ^ lY8);
        }
        if (lX4 | lY4) {
            if (lResult & 0x40000000) {
                return (lResult ^ 0xC0000000 ^ lX8 ^ lY8);
            } else {
                return (lResult ^ 0x40000000 ^ lX8 ^ lY8);
            }
        } else {
            return (lResult ^ lX8 ^ lY8);
        }
    };
 
    var _F = function (x,y,z) { return (x & y) | ((~x) & z); };
    var _G = function (x,y,z) { return (x & z) | (y & (~z)); };
    var _H = function (x,y,z) { return (x ^ y ^ z); };
    var _I = function (x,y,z) { return (y ^ (x | (~z))); };
 
    var _FF = function (a,b,c,d,x,s,ac) {
        a = addUnsigned(a, addUnsigned(addUnsigned(_F(b, c, d), x), ac));
        return addUnsigned(rotateLeft(a, s), b);
    };
 
    var _GG = function (a,b,c,d,x,s,ac) {
        a = addUnsigned(a, addUnsigned(addUnsigned(_G(b, c, d), x), ac));
        return addUnsigned(rotateLeft(a, s), b);
    };
 
    var _HH = function (a,b,c,d,x,s,ac) {
        a = addUnsigned(a, addUnsigned(addUnsigned(_H(b, c, d), x), ac));
        return addUnsigned(rotateLeft(a, s), b);
    };
 
    var _II = function (a,b,c,d,x,s,ac) {
        a = addUnsigned(a, addUnsigned(addUnsigned(_I(b, c, d), x), ac));
        return addUnsigned(rotateLeft(a, s), b);
    };
 
    var convertToWordArray = function (str) {
        var lWordCount;
        var lMessageLength = str.length;
        var lNumberOfWords_temp1=lMessageLength + 8;
        var lNumberOfWords_temp2=(lNumberOfWords_temp1-(lNumberOfWords_temp1 % 64))/64;
        var lNumberOfWords = (lNumberOfWords_temp2+1)*16;
        var lWordArray=new Array(lNumberOfWords-1);
        var lBytePosition = 0;
        var lByteCount = 0;
        while ( lByteCount < lMessageLength ) {
            lWordCount = (lByteCount-(lByteCount % 4))/4;
            lBytePosition = (lByteCount % 4)*8;
            lWordArray[lWordCount] = (lWordArray[lWordCount] | (str.charCodeAt(lByteCount)<<lBytePosition));
            lByteCount++;
        }
        lWordCount = (lByteCount-(lByteCount % 4))/4;
        lBytePosition = (lByteCount % 4)*8;
        lWordArray[lWordCount] = lWordArray[lWordCount] | (0x80<<lBytePosition);
        lWordArray[lNumberOfWords-2] = lMessageLength<<3;
        lWordArray[lNumberOfWords-1] = lMessageLength>>>29;
        return lWordArray;
    };
 
    var wordToHex = function (lValue) {
        var wordToHexValue="",wordToHexValue_temp="",lByte,lCount;
        for (lCount = 0;lCount<=3;lCount++) {
            lByte = (lValue>>>(lCount*8)) & 255;
            wordToHexValue_temp = "0" + lByte.toString(16);
            wordToHexValue = wordToHexValue + wordToHexValue_temp.substr(wordToHexValue_temp.length-2,2);
        }
        return wordToHexValue;
    };
 
    var x=[],
        k,AA,BB,CC,DD,a,b,c,d,
        S11=7, S12=12, S13=17, S14=22,
        S21=5, S22=9 , S23=14, S24=20,
        S31=4, S32=11, S33=16, S34=23,
        S41=6, S42=10, S43=15, S44=21;
 
    str = clu.func.FW.crypto.utf8_encode(str);
    x = convertToWordArray(str);
    a = 0x67452301; b = 0xEFCDAB89; c = 0x98BADCFE; d = 0x10325476;
    
    xl = x.length;
    for (k=0;k<xl;k+=16) {
        AA=a; BB=b; CC=c; DD=d;
        a=_FF(a,b,c,d,x[k+0], S11,0xD76AA478);
        d=_FF(d,a,b,c,x[k+1], S12,0xE8C7B756);
        c=_FF(c,d,a,b,x[k+2], S13,0x242070DB);
        b=_FF(b,c,d,a,x[k+3], S14,0xC1BDCEEE);
        a=_FF(a,b,c,d,x[k+4], S11,0xF57C0FAF);
        d=_FF(d,a,b,c,x[k+5], S12,0x4787C62A);
        c=_FF(c,d,a,b,x[k+6], S13,0xA8304613);
        b=_FF(b,c,d,a,x[k+7], S14,0xFD469501);
        a=_FF(a,b,c,d,x[k+8], S11,0x698098D8);
        d=_FF(d,a,b,c,x[k+9], S12,0x8B44F7AF);
        c=_FF(c,d,a,b,x[k+10],S13,0xFFFF5BB1);
        b=_FF(b,c,d,a,x[k+11],S14,0x895CD7BE);
        a=_FF(a,b,c,d,x[k+12],S11,0x6B901122);
        d=_FF(d,a,b,c,x[k+13],S12,0xFD987193);
        c=_FF(c,d,a,b,x[k+14],S13,0xA679438E);
        b=_FF(b,c,d,a,x[k+15],S14,0x49B40821);
        a=_GG(a,b,c,d,x[k+1], S21,0xF61E2562);
        d=_GG(d,a,b,c,x[k+6], S22,0xC040B340);
        c=_GG(c,d,a,b,x[k+11],S23,0x265E5A51);
        b=_GG(b,c,d,a,x[k+0], S24,0xE9B6C7AA);
        a=_GG(a,b,c,d,x[k+5], S21,0xD62F105D);
        d=_GG(d,a,b,c,x[k+10],S22,0x2441453);
        c=_GG(c,d,a,b,x[k+15],S23,0xD8A1E681);
        b=_GG(b,c,d,a,x[k+4], S24,0xE7D3FBC8);
        a=_GG(a,b,c,d,x[k+9], S21,0x21E1CDE6);
        d=_GG(d,a,b,c,x[k+14],S22,0xC33707D6);
        c=_GG(c,d,a,b,x[k+3], S23,0xF4D50D87);
        b=_GG(b,c,d,a,x[k+8], S24,0x455A14ED);
        a=_GG(a,b,c,d,x[k+13],S21,0xA9E3E905);
        d=_GG(d,a,b,c,x[k+2], S22,0xFCEFA3F8);
        c=_GG(c,d,a,b,x[k+7], S23,0x676F02D9);
        b=_GG(b,c,d,a,x[k+12],S24,0x8D2A4C8A);
        a=_HH(a,b,c,d,x[k+5], S31,0xFFFA3942);
        d=_HH(d,a,b,c,x[k+8], S32,0x8771F681);
        c=_HH(c,d,a,b,x[k+11],S33,0x6D9D6122);
        b=_HH(b,c,d,a,x[k+14],S34,0xFDE5380C);
        a=_HH(a,b,c,d,x[k+1], S31,0xA4BEEA44);
        d=_HH(d,a,b,c,x[k+4], S32,0x4BDECFA9);
        c=_HH(c,d,a,b,x[k+7], S33,0xF6BB4B60);
        b=_HH(b,c,d,a,x[k+10],S34,0xBEBFBC70);
        a=_HH(a,b,c,d,x[k+13],S31,0x289B7EC6);
        d=_HH(d,a,b,c,x[k+0], S32,0xEAA127FA);
        c=_HH(c,d,a,b,x[k+3], S33,0xD4EF3085);
        b=_HH(b,c,d,a,x[k+6], S34,0x4881D05);
        a=_HH(a,b,c,d,x[k+9], S31,0xD9D4D039);
        d=_HH(d,a,b,c,x[k+12],S32,0xE6DB99E5);
        c=_HH(c,d,a,b,x[k+15],S33,0x1FA27CF8);
        b=_HH(b,c,d,a,x[k+2], S34,0xC4AC5665);
        a=_II(a,b,c,d,x[k+0], S41,0xF4292244);
        d=_II(d,a,b,c,x[k+7], S42,0x432AFF97);
        c=_II(c,d,a,b,x[k+14],S43,0xAB9423A7);
        b=_II(b,c,d,a,x[k+5], S44,0xFC93A039);
        a=_II(a,b,c,d,x[k+12],S41,0x655B59C3);
        d=_II(d,a,b,c,x[k+3], S42,0x8F0CCC92);
        c=_II(c,d,a,b,x[k+10],S43,0xFFEFF47D);
        b=_II(b,c,d,a,x[k+1], S44,0x85845DD1);
        a=_II(a,b,c,d,x[k+8], S41,0x6FA87E4F);
        d=_II(d,a,b,c,x[k+15],S42,0xFE2CE6E0);
        c=_II(c,d,a,b,x[k+6], S43,0xA3014314);
        b=_II(b,c,d,a,x[k+13],S44,0x4E0811A1);
        a=_II(a,b,c,d,x[k+4], S41,0xF7537E82);
        d=_II(d,a,b,c,x[k+11],S42,0xBD3AF235);
        c=_II(c,d,a,b,x[k+2], S43,0x2AD7D2BB);
        b=_II(b,c,d,a,x[k+9], S44,0xEB86D391);
        a=addUnsigned(a,AA);
        b=addUnsigned(b,BB);
        c=addUnsigned(c,CC);
        d=addUnsigned(d,DD);
    }
 
    var temp = wordToHex(a)+wordToHex(b)+wordToHex(c)+wordToHex(d);
 
    return temp.toLowerCase();
}


// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// BASE64
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
clu.func.FW.crypto.vars.base64_keyStr = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
clu.func.FW.crypto.base64_encode = function (input) {
    var output = '';
    var chr1, chr2, chr3, enc1, enc2, enc3, enc4;
    var i = 0;

    input = clu.func.FW.crypto.utf8_encode(input);

    while (i < input.length) {

        chr1 = input.charCodeAt(i++);
        chr2 = input.charCodeAt(i++);
        chr3 = input.charCodeAt(i++);

        enc1 = chr1 >> 2;
        enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
        enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
        enc4 = chr3 & 63;

        if (isNaN(chr2)) {
            enc3 = enc4 = 64;
        } else if (isNaN(chr3)) {
            enc4 = 64;
        }

        output = output +
        clu.func.FW.crypto.vars.base64_keyStr.charAt(enc1) + clu.func.FW.crypto.vars.base64_keyStr.charAt(enc2) +
        clu.func.FW.crypto.vars.base64_keyStr.charAt(enc3) + clu.func.FW.crypto.vars.base64_keyStr.charAt(enc4);

    }

    return output;
},

clu.func.FW.crypto.base64_decode = function (input) {
    var output = '';
    var chr1, chr2, chr3;
    var enc1, enc2, enc3, enc4;
    var i = 0;

    input = input.replace(/[^A-Za-z0-9\+\/\=]/g, '');

    while (i < input.length) {

        enc1 = clu.func.FW.crypto.vars.base64_keyStr.indexOf(input.charAt(i++));
        enc2 = clu.func.FW.crypto.vars.base64_keyStr.indexOf(input.charAt(i++));
        enc3 = clu.func.FW.crypto.vars.base64_keyStr.indexOf(input.charAt(i++));
        enc4 = clu.func.FW.crypto.vars.base64_keyStr.indexOf(input.charAt(i++));

        chr1 = (enc1 << 2) | (enc2 >> 4);
        chr2 = ((enc2 & 15) << 4) | (enc3 >> 2);
        chr3 = ((enc3 & 3) << 6) | enc4;

        output = output + String.fromCharCode(chr1);

        if (enc3 != 64) {
            output = output + String.fromCharCode(chr2);
        }
        if (enc4 != 64) {
            output = output + String.fromCharCode(chr3);
        }

    }

    output = clu.func.FW.crypto.utf8_decode(output);

    return output;

}

// =============================================================
// Convert a raw string to a hex string
// =============================================================
clu.func.FW.crypto.rstr2hex = function(input)
{
  try { hexcase } catch(e) { hexcase=0; }
  var hex_tab = hexcase ? "0123456789ABCDEF" : "0123456789abcdef";
  var output = "";
  var x;
  for(var i = 0; i < input.length; i++)
  {
    x = input.charCodeAt(i);
    output += hex_tab.charAt((x >>> 4) & 0x0F)
           +  hex_tab.charAt( x        & 0x0F);
  }
  return output;
}

// =============================================================
// Encode a string as utf-8.
// For efficiency, this assumes the input is valid utf-16.
// =============================================================
clu.func.FW.crypto.str2rstr_utf8 = function(input)
{
  var output = "";
  var i = -1;
  var x, y;

  while(++i < input.length)
  {
    /* Decode utf-16 surrogate pairs */
    x = input.charCodeAt(i);
    y = i + 1 < input.length ? input.charCodeAt(i + 1) : 0;
    if(0xD800 <= x && x <= 0xDBFF && 0xDC00 <= y && y <= 0xDFFF)
    {
      x = 0x10000 + ((x & 0x03FF) << 10) + (y & 0x03FF);
      i++;
    }

    /* Encode output as utf-8 */
    if(x <= 0x7F)
      output += String.fromCharCode(x);
    else if(x <= 0x7FF)
      output += String.fromCharCode(0xC0 | ((x >>> 6 ) & 0x1F),
                                    0x80 | ( x         & 0x3F));
    else if(x <= 0xFFFF)
      output += String.fromCharCode(0xE0 | ((x >>> 12) & 0x0F),
                                    0x80 | ((x >>> 6 ) & 0x3F),
                                    0x80 | ( x         & 0x3F));
    else if(x <= 0x1FFFFF)
      output += String.fromCharCode(0xF0 | ((x >>> 18) & 0x07),
                                    0x80 | ((x >>> 12) & 0x3F),
                                    0x80 | ((x >>> 6 ) & 0x3F),
                                    0x80 | ( x         & 0x3F));
  }
  return output;
}


clu.func.FW.number = new Object();

// fa il parse della stringa convertendola in un numero decimale
// restituisce un oggetto dello stesso tipo del primo parametro:
// - se il primo parametro e' una stringa, restituisce un number
// - se il primo parametro e' un array di stringhe, restituisce un
//   array di number
clu.func.FW.number.safeParseFloat = function(p_sString) {
  if (p_sString == null
      || typeof(p_sString) == 'undefined')
  {
    p_sString = '';
  }
  
  var b1stParamIsArray = (p_sString.constructor==Array);
  
  var saStrings = p_sString;
  var naNumbers = new Array();
  if (!b1stParamIsArray)
  {
    saStrings = new Array(''+saStrings);
  }
  for (var iCount = 0; iCount < saStrings.length; iCount++)
  {
    var nFloat = parseFloat(''+saStrings[iCount], 10);
    if (isNaN(nFloat))
      nFloat = 0;
    naNumbers.push(nFloat);
  }

  if (!b1stParamIsArray)
  {
    return naNumbers[0];
  }
  
  return naNumbers;
}

// fa il parse della stringa convertendola in un numero intero
// restituisce un oggetto dello stesso tipo del primo parametro:
// - se il primo parametro e' una stringa, restituisce un number
// - se il primo parametro e' un array di stringhe, restituisce un
//   array di number
clu.func.FW.number.safeParseInt = function(p_sString) {
  if (p_sString == null
      || typeof(p_sString) == 'undefined')
  {
    p_sString = '';
  }
  
  var b1stParamIsArray = (p_sString.constructor==Array);
  
  var saStrings = p_sString;
  var naNumbers = new Array();
  if (!b1stParamIsArray)
  {
    saStrings = new Array(''+saStrings);
  }
  for (var iCount = 0; iCount < saStrings.length; iCount++)
  {
    var nInt = parseInt(''+saStrings[iCount], 10);
    if (isNaN(nInt))
      nInt = 0;
    naNumbers.push(nInt);
  }

  if (!b1stParamIsArray)
  {
    return naNumbers[0];
  }
  
  return naNumbers;
}

clu.func.FW.number.convertiPercInNum = function(p_sPerc) {
  var nNum = 0.0;
  if (!clu.func.FW.string.isEmptyString(p_sPerc))
  {
    nNum = clu.func.FW.number.safeParseFloat(p_sPerc.replace('%',''));
  }
  return nNum;
}

// arrotonda il numero nNumber, lasciando il numero di cifre decimali specificate
clu.func.FW.number.arrotonda = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'nNumber'},
                            {id: 'nDecimali', defVal: 2});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.nPotenza10 = 1;
  for (_L.iCount = 0; _L.iCount < _P.nDecimali; _L.iCount++)
  {
    _L.nPotenza10 *= 10;
  }
  
  _L.nNumberShifted = Math.round(_P.nNumber * _L.nPotenza10);
  
  return _L.nNumberShifted / _L.nPotenza10;
}


clu.func.FW.verbosedebug = {};
clu.func.FW.verbosedebug.func = {};

// ------------------------------------
// costanti per parametri funzioni libreria
// ------------------------------------
clu.func.FW.verbosedebug.cnst = {};
// ------------------------------------
clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG = '__UID_CALLER__NO_DEBUG';
// ------------------------------------
clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERBOSE_DEBUG = 'VD';
clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG = 'VVD';
// ------------------------------------

// ------------------------------------
// variabili interne alla libreria
// ------------------------------------
clu.func.FW.verbosedebug.vars = {};
// ------------------------------------
clu.func.FW.verbosedebug.vars.oMap_Callers_DebugActive = {}; // hashtable composta da:
                                                             // - key: UID caller
                                                             // - value: boolean che indica se il Verbose Debug e' attivo per il Caller
clu.func.FW.verbosedebug.vars.oMap_Callers_DebugLevel = {}; // hashtable composta da:
                                                            // - key: UID caller
                                                            // - value: string contenente il livello di debug per il caller
clu.func.FW.verbosedebug.vars.oMap_Callers_MsgLogPrefix = {}; // hashtable composta da:
                                                              // - key: UID caller
                                                              // - value: string contenente il prefisso da aggiungere davanti al parametro _P.sMsg ad ogni chiamata di log
clu.func.FW.verbosedebug.vars.oMap_Callers_ClientLogInTextarea = {}; // hashtable composta da:
                                                                     // - key: UID caller
                                                                     // - value: id della textarea client side in cui aggiungere i messaggi di log.
                                                                     // Per gli UID caller per cui non esiste un'entry in questa hashtable, verra' utilizzato
                                                                     // semplicemente nlapiLogExecution
// ------------------------------------

// ======================================================================
// inizializza il livello di debug per il Caller specificato
// ======================================================================
clu.func.FW.verbosedebug.init = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sUIDCaller'}, // UID del chiamante
                            {id: 'sVerboseDebugLevel'}, // accetta una delle costanti clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__*
                                                       // se il valore non e' riconosciuto, viene impostato a ''
                            {id: 'sLimitToEmailsCSV', defVal: ''}, // stringa CSV che contiene le email degli utenti a cui limitare il verbose debug
                            {id: 'bPrefixMsgWithGUID', defVal: true} // se impostato a true, aggiunge una stringa che individua la sessione e il contesto
                                                                     // davanti al parametro _P.sMsg, ad ogni chiamata di log
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  if (_P.sUIDCaller == clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG)
  {
    return;
  }
  
  _L.bVerboseDebugActive = true;
  _L.sVerboseDebugLevel = _P.sVerboseDebugLevel;
  if (_L.sVerboseDebugLevel != clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERBOSE_DEBUG
      && _L.sVerboseDebugLevel != clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG)
  {
    _L.bVerboseDebugActive = false;
    _L.sVerboseDebugLevel = '';
  }
  
  if (_L.bVerboseDebugActive)
  {
    _L.saLimitToEmails = clu.func.FW.string.split(_P.sLimitToEmailsCSV, ',');
    if (_L.saLimitToEmails.length > 0)
    {
      _L.sCurrUsrEmail = nlapiGetContext().getEmail();
      if (clu.func.FW.array.indexOf(_L.saLimitToEmails, _L.sCurrUsrEmail) < 0)
      {
        _L.bVerboseDebugActive = false;
        _L.sVerboseDebugLevel = '';
      }
    }
  }
  
  clu.func.FW.verbosedebug.vars.oMap_Callers_DebugActive[_P.sUIDCaller] = _L.bVerboseDebugActive;
  clu.func.FW.verbosedebug.vars.oMap_Callers_DebugLevel[_P.sUIDCaller] = _L.sVerboseDebugLevel;
  clu.func.FW.verbosedebug.vars.oMap_Callers_MsgLogPrefix[_P.sUIDCaller] = '';
  if (_P.bPrefixMsgWithGUID)
  {
    clu.func.FW.verbosedebug.vars.oMap_Callers_MsgLogPrefix[_P.sUIDCaller] = clu.func.FW.verbosedebug.func.getRandStr_ForVerboseDebugPfx();
  }
  
  // ---------------------------------------
  // log init per caller
  // ---------------------------------------
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sUIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERBOSE_DEBUG,
                                sTitle: 'VerboseDebug init for ' + _P.sUIDCaller,
                                sMsg: 'VerboseDebug init for ' + _P.sUIDCaller});
}

// ===========================================================================================
// This API should be called after the clu.func.FW.verbosedebug.init API,
// for adding some UI objects for client side logging.
// 
// If this API is not called server side, client side the clu.func.FW.verbosedebug.log
// API will try to log through nlapiLogExecution
// ===========================================================================================
clu.func.FW.verbosedebug.server_InitForClient = function(_P)
{
  var _L =
  {
    sFunctionName: 'clu.func.FW.verbosedebug.server_InitForClient',
    oaParDescr: [{id: 'sUIDCaller'}, // caller's UID
                 {id: 'oNSUIObject'} // specifies a NS object for adding an hidden field for
                                     // client side logging (nlobjForm, nlobjAssistant, etc.)
                ]
  }
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sUIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'begin'
                                    + '; _P.sUIDCaller = ' + _P.sUIDCaller
                                    + '; _P.oNSUIObject = ' + _P.oNSUIObject});
  
  // ---------------------------------------------
  // checking if log the specified level of log
  // should be actually enabled
  // ---------------------------------------------
  if (_P.sUIDCaller == clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG)
  {
    return;
  }
  
  if (typeof(clu.func.FW.verbosedebug.vars.oMap_Callers_DebugLevel[_P.sUIDCaller]) == 'undefined')
  {
    clu.func.FW.debug.logExecution('DEBUG',
                                   _L.sFunctionName,
                                   'undefined _P.sUIDCaller: ' + _P.sUIDCaller);
    return;
  }
  
  if (!clu.func.FW.verbosedebug.vars.oMap_Callers_DebugActive[_P.sUIDCaller])
  {
    return;
  }
  
  // ---------------------------------------------
  // adding objects to the UI
  // ---------------------------------------------
  _L.sDebugProperties_FieldId = '__' + _P.sUIDCaller + '__verbosedebugproperties_client';
  _L.sDebugContainer_FieldId = '__' + _P.sUIDCaller + '__verbosedebugcontainer_client';
  _L.sNS_UI_FieldId = 'custpage_inlinehtml_' + clu.func.FW.string.replaceAll({sStringa: _L.sDebugContainer_FieldId,
                                                                              sFind: '.',
                                                                              sReplace : '_'}).toLowerCase();
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sUIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'adding objects to the UI'
                                    + '; _L.sDebugProperties_FieldId = ' + _L.sDebugProperties_FieldId
                                    + '; _L.sDebugContainer_FieldId = ' + _L.sDebugContainer_FieldId
                                    + '; _L.sNS_UI_FieldId = ' + _L.sNS_UI_FieldId});
  
  _L.oDebugProperties = {
    sVerboseDebugLevel: clu.func.FW.verbosedebug.vars.oMap_Callers_DebugLevel[_P.sUIDCaller]
  };
  _P.oNSUIObject.addField(_L.sNS_UI_FieldId,
                          'inlinehtml',
                          _L.sNS_UI_FieldId)
                 .setDefaultValue('<div style="border: 4px solid #AAAAAA; font-size: 10px; margin: 10px; padding: 10px; width: 900px;">'
                                + '<span style="font-size: 13px;">VERBOSE DEBUG TOOLS</span>'
                                + '<br />'
                                + '<input type="text" id="' + _L.sDebugProperties_FieldId + '" value="' + clu.func.FW.string.formatForHtml({sStringa: JSON.stringify(_L.oDebugProperties)}) + '" style="display:none;"></input>'
                                + '<a href="javascript:void(0);"'
                                +   ' onclick="if (document.getElementById(\'' + _L.sDebugContainer_FieldId + '\').style.display == \'block\')'
                                +            ' {'
                                +              ' document.getElementById(\'' + _L.sDebugContainer_FieldId + '\').style.display = \'none\';'
                                +            ' }'
                                +            ' else'
                                +            ' {'
                                +              ' document.getElementById(\'' + _L.sDebugContainer_FieldId + '\').style.display = \'block\';'
                                +            ' }'
                                +            ' return false;'
                                +            '">'
                                +   'SHOW / HIDE LOG'
                                + '</a>'
                                + '&nbsp;&nbsp;'
                                + '<a href="javascript:void(0);"'
                                +   ' onclick="document.getElementById(\'' + _L.sDebugContainer_FieldId + '\').value = \'\';'
                                +            ' return false;'
                                +            '">'
                                +   'CLEAR LOG'
                                + '</a>'
                                + '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'
                                + 'MAX BUFFER (CHARS): <input type="text" id="' + _L.sDebugContainer_FieldId + '__maxbuf" style="width: 70px" value="10000" />'
                                + '<br />'
                                + '<textarea id="' + _L.sDebugContainer_FieldId + '" style="border: 1px solid black; display: none; width: 98%; height: 250px; margin: 5px; overflow: scroll;"></textarea>'
                                + '</div>');
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sUIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'end'});
}

// ===========================================================================================
// This API should be called client side to init verbose logging engine.
// If it finds a field that was initialized server side for client side logging, then the 
// clu.func.FW.verbosedebug.log API will add the log messages to this field, otherwise it
// will try to use the nlapiLogExecution API.
// 
// If this API is not called in a client entry point init function, then the
// clu.func.FW.verbosedebug.log API will just write the logs with nlapiLogExecution.
// ===========================================================================================
clu.func.FW.verbosedebug.client_InitFromServer = function(_P)
{
  var _L =
  {
    sFunctionName: 'clu.func.FW.verbosedebug.client_InitFromServer',
    oaParDescr: [{id: 'sUIDCaller'} // caller's UID; should be the same as specified in the
                                    // server API clu.func.FW.verbosedebug.server_InitForClient
                ]
  }
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sVerboseDebugLevel = '';

  _L.sDebugProperties_FieldId = '__' + _P.sUIDCaller + '__verbosedebugproperties_client';
  _L.sDebugContainer_FieldId = '__' + _P.sUIDCaller + '__verbosedebugcontainer_client';

  clu.func.FW.verbosedebug.vars.oMap_Callers_ClientLogInTextarea[_P.sUIDCaller] = '';

  _L.oField_VerboseDebugProperties = document.getElementById(_L.sDebugProperties_FieldId);
  if (_L.oField_VerboseDebugProperties)
  {
    _L.oDebugProperties = JSON.parse(_L.oField_VerboseDebugProperties.value);
    _L.sVerboseDebugLevel = _L.oDebugProperties.sVerboseDebugLevel;
    clu.func.FW.verbosedebug.vars.oMap_Callers_ClientLogInTextarea[_P.sUIDCaller] = _L.sDebugContainer_FieldId;
  }

  clu.func.FW.verbosedebug.init({sUIDCaller: _P.sUIDCaller,
                                 sVerboseDebugLevel: _L.sVerboseDebugLevel,
                                 sLimitToEmailsCSV: '',
                                 bPrefixMsgWithGUID: false});
}

// ======================================================================
// Executes the log for the specified sUIDCaller.
// 
// If title and/or message parameters are functions, it means that their
// value should be extracted calling that function.
// This will be done only after checked that the log has actually to be
// written.
// This way the function can avoid useless overhead for not-to-be-written
// logs (e.g. when the verbose debug is off) when the log title and / or
// message is composed by object dumps or other strings that need some
// processing to be built.
// ======================================================================
clu.func.FW.verbosedebug.log = function(_P)
{
  var _L = {
    sFunctionName: 'clu.func.FW.verbosedebug.log',
    oaParDescr: [{id: 'sUIDCaller'}, // caller's UID
                 {id: 'sVerboseDebugLevel'}, // log level; accepts values defined by
                                             // clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__*
                 {id: 'sMsg'}, // the message to be written
                 {id: 'sTitle', defVal: 'Verbose debug'}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  // ---------------------------------------------
  // checking if log has actually to be written
  // ---------------------------------------------
  if (_P.sUIDCaller == clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG)
  {
    return;
  }
  
  if (typeof(clu.func.FW.verbosedebug.vars.oMap_Callers_DebugActive[_P.sUIDCaller]) == 'undefined')
  {
    clu.func.FW.debug.logExecution('DEBUG',
                                   'undefined sUIDCaller',
                                   'undefined sUIDCaller: ' + _P.sUIDCaller);
    return;
  }
  
  if (!clu.func.FW.verbosedebug.vars.oMap_Callers_DebugActive[_P.sUIDCaller])
  {
    return;
  }
  
  if (clu.func.FW.verbosedebug.vars.oMap_Callers_DebugLevel[_P.sUIDCaller] == clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERBOSE_DEBUG)
  {
    if (_P.sVerboseDebugLevel != clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERBOSE_DEBUG)
    {
      return;
    }
  }
  
  if (clu.func.FW.verbosedebug.vars.oMap_Callers_DebugLevel[_P.sUIDCaller] == clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG)
  {
    if (_P.sVerboseDebugLevel != clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERBOSE_DEBUG
        && _P.sVerboseDebugLevel != clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG)
    {
      return;
    }
  }

  if (typeof(clu.func.FW.verbosedebug.vars.oMap_Callers_ClientLogInTextarea[_P.sUIDCaller]) != 'undefined')
  {
    if (clu.func.FW.string.isEmptyString(clu.func.FW.verbosedebug.vars.oMap_Callers_ClientLogInTextarea[_P.sUIDCaller]))
    {
      return;
    }
  }

  // ---------------------------------------------
  // getting value for message
  // ---------------------------------------------
  _L.sMsg = _P.sMsg;
  if (typeof(_L.sMsg) == 'function')
  {
    _L.sMsg = _L.sMsg();
  }
    
  // ---------------------------------------------
  // getting value for title
  // ---------------------------------------------
  _L.sTitle = _P.sTitle;
  if (typeof(_L.sTitle) == 'function')
  {
    _L.sTitle = _L.sTitle();
  }
  
  // ---------------------------------------------
  // writing final log
  // ---------------------------------------------
  _L.sMsgLogPrefix = clu.func.FW.verbosedebug.vars.oMap_Callers_MsgLogPrefix[_P.sUIDCaller];
  _L.sLogMsg_Final = '[' + nlapiGetContext().getRemainingUsage() + ' - ' + _P.sVerboseDebugLevel + ']'
                   + '[' + clu.func.FW.datetime.getUTC_ISO8601({sFormat: 'yyyy-MM-ddTHH:mm:ss.SSSZ'}) + ']'
                   + (_L.sMsgLogPrefix==''?'':' [' + _L.sMsgLogPrefix + ']')
                   + ' ' + _L.sMsg;
  if (typeof(clu.func.FW.verbosedebug.vars.oMap_Callers_ClientLogInTextarea[_P.sUIDCaller]) != 'undefined')
  {
    // -------------------------------------------------------------------------------------
    _L.sDebugContainer_FieldId = clu.func.FW.verbosedebug.vars.oMap_Callers_ClientLogInTextarea[_P.sUIDCaller];
    _L.sDebugContainer_MaxBuf_FieldId = _L.sDebugContainer_FieldId + '__maxbuf';
    // -------------------------------------------------------------------------------------
    _L.sOldDebug = document.getElementById(_L.sDebugContainer_FieldId).value;
    _L.sAdditionalDebug = '[-LOG-ROW-]' + _L.sTitle + ' [->] ' + _L.sLogMsg_Final + '\r\n';
    _L.nNewDebug_MaxLength = clu.func.FW.number.safeParseInt(document.getElementById(_L.sDebugContainer_MaxBuf_FieldId).value);
    _L.nNewDebug_TotLength = _L.sOldDebug.length + _L.sAdditionalDebug.length;
    _L.nNewDebug_ResizeNeeded = Math.max(0, _L.nNewDebug_TotLength - _L.nNewDebug_MaxLength);
    // -------------------------------------------------------------------------------------
    _L.nOldDebug_OffsetStart = 0;
    _L.nAdditionalDebug_OffsetStart = 0;
    if (_L.nNewDebug_ResizeNeeded <= _L.sOldDebug.length)
    {
      _L.nOldDebug_OffsetStart = _L.nNewDebug_ResizeNeeded;
    }
    else
    {
      _L.nOldDebug_OffsetStart = _L.sOldDebug.length;
      _L.nAdditionalDebug_OffsetStart = _L.nNewDebug_ResizeNeeded - _L.nOldDebug_OffsetStart;
    }
    // -------------------------------------------------------------------------------------
    document.getElementById(_L.sDebugContainer_FieldId).value = _L.sOldDebug.substr(_L.nOldDebug_OffsetStart) + _L.sAdditionalDebug.substr(_L.nAdditionalDebug_OffsetStart);
    // -------------------------------------------------------------------------------------
  }
  else
  {
    clu.func.FW.debug.logExecution('DEBUG',
                                   _L.sTitle,
                                   _L.sLogMsg_Final);
  }
}

// ======================================================================
// restituisce la stringa univoca relativa a _P.sUIDCaller, generata dalla
// clu.func.FW.verbosedebug.func.getRandStr_ForVerboseDebugPfx
// ======================================================================
clu.func.FW.verbosedebug.getVerboseDebugPrefix = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sUIDCaller'}, // UID del chiamante
                            {id: 'sPrefixPart', defVal: 'session_context'} // puo' valere:
                                                                           // - session_context = indica che la funzione deve restituire il prefisso completo
                                                                           // - session = indica che la funzione deve restituire solo la parte di prefisso che individua la session
                                                                           // - context = indica che la funzione deve restituire solo la parte di prefisso che individua il context
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sPrefix = clu.func.FW.verbosedebug.vars.oMap_Callers_MsgLogPrefix[_P.sUIDCaller];
  _L.sReturnValue = null;
  switch(_P.sPrefixPart)
  {
    case 'session_context':
      _L.sReturnValue = _L.sPrefix;
      break;
    
    case 'session':
      _L.saPrefix_Parts = clu.func.FW.string.split(_L.sPrefix, '_');
      _L.sReturnValue = _L.saPrefix_Parts[0];
      break;
    
    case 'context':
      _L.saPrefix_Parts = clu.func.FW.string.split(_L.sPrefix, '_');
      _L.sReturnValue = _L.saPrefix_Parts[1];
      break;
    
    default:
      clu.func.FW.common.throwExc('clu.func.FW.verbosedebug.getVerboseDebugPrefix - unknown _P.sPrefixPart specified = ' + _P.sPrefixPart);
      break;
  }
  
  return _L.sReturnValue;
}


// =======================================================================================
// FUNZIONE INTERNE ALLA LIBRERIA
// =======================================================================================

// ------------------------------------------------
// genera una stringa random composta da due parti:
// - una parte viene generata dinamicamente ad ogni chiamata
// - una parte viene generata dinamicamente solo se non e'
//   ancora presente in sessione
// ------------------------------------------------
clu.func.FW.verbosedebug.func.getRandStr_ForVerboseDebugPfx = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array();
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sString_ContextPart = clu.func.FW.string.randomAlphaNum({nLength: 5});
  _L.sString_SessionPart = nlapiGetContext().getSessionObject('clu.func.FW.verbosedebug.func.getRandStr_ForVerboseDebugPfx__STRING_SESSION_PART');
  if (_L.sString_SessionPart == null)
  {
    _L.sString_SessionPart = clu.func.FW.string.randomAlphaNum({nLength: 5});
    nlapiGetContext().setSessionObject('clu.func.FW.verbosedebug.func.getRandStr_ForVerboseDebugPfx__STRING_SESSION_PART',
                                       _L.sString_SessionPart);
  }
  
  return _L.sString_SessionPart + '_' + _L.sString_ContextPart;
}


clu.func.FW.string = new Object();

clu.func.FW.string.isEmptyString = function(p_sString) {
  if (p_sString === null || p_sString === '')
  {
    return true;
  }
  else
  {
    return false;
  }
}

clu.func.FW.string.isSpesometroInValidCFiscPIva = function(p_sString) {
  if (p_sString === null) {
    return true;
  }
  else {
    if (p_sString) {
      if (p_sString.length < 10) {
        return true;
      }
      else {
        return false;
      }
    }
    else {
      return true;
    }
  }
}

// sovrascrivo la split di javasript base, che mi ritornerebbe un array
// da un elemento vuoto anche se gli passo stringa vuota
// (mentre io voglio un array da 0 elementi se splitto una stringa vuota)
// se p_bExcludeEmptyElements = true, l'array restituito contiene solo elementi non vuoti
clu.func.FW.string.split = function(p_sString, p_sSeparator, p_bTrimElements, p_bExcludeEmptyElements) {
  if (clu.func.FW.string.isEmptyString(p_sString))
  {
    return new Array();
  }

  var oRetArray_TEMP = (''+p_sString).split(p_sSeparator);

  if (p_bTrimElements)
  {
    for (var iCount = 0; iCount < oRetArray_TEMP.length; iCount++)
    {
      oRetArray_TEMP[iCount] = clu.func.FW.string.trim({sString: oRetArray_TEMP[iCount]});
    }
  }

  var oRetArray = oRetArray_TEMP;
  if (p_bExcludeEmptyElements)
  {
    oRetArray = new Array();
    for (var iCount = 0; iCount < oRetArray_TEMP.length; iCount++)
    {
      if (oRetArray_TEMP[iCount] != '')
      {
        oRetArray.push(oRetArray_TEMP[iCount]);
      }
    }
  }

  return oRetArray;
}

clu.func.FW.string.plainTextToHTML = function(p_sString) {
  var sRetString = p_sString;
  sRetString = sRetString.replace(/\r\n/g,'\n');
  sRetString = sRetString.replace(/\r/g,'\n');
  sRetString = sRetString.replace(/\n/g,'<br>');
  return sRetString;
}

clu.func.FW.string.estraiVocaliConsonanti = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sStringa'}, // stringa da cui estrarre i valori
                            {id: 'bVocali'}); // se vale true, estrae le vocali, se vale false, estrae le consonanti
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sVocali = 'AEIOU';
  _L.sRetString = '';

  for (_L.iCount = 0; _L.iCount < _P.sStringa.length; _L.iCount++)
  {
    _L.sCar = _P.sStringa.substr(_L.iCount, 1);
    if (_L.sVocali.indexOf(_L.sCar.toUpperCase()) >= 0)
    {
      if (_P.bVocali)
      {
        _L.sRetString += '' + _L.sCar;
      }
    }
    else
    {
      if (!_P.bVocali)
      {
        _L.sRetString += '' + _L.sCar;
      }
    }
  }

  return _L.sRetString;
}

// riformatta una stringa JS per l'inclusione all'interno di uno script scritto sotto forma di stringa su cui fare eval
// esempio:
// sCodeToEval = 'alert(\'' + clu.func.FW.string.formatForJs('l\'apostrofo e\' una cosa noiosa') + '\');'
//       EQUIVALE A SCRIVERE
// sCodeToEval = 'alert(\'l\\\'apostrofo e\\\' una cosa noiosa') + '\');'
clu.func.FW.string.formatForJs = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sStringa'}); // stringa da riformattare
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return clu.func.FW.string.replaceAll
  ({
    sStringa: clu.func.FW.string.replaceAll
    ({
      sStringa: clu.func.FW.string.replaceAll
      ({
        sStringa: clu.func.FW.string.replaceAll
        ({
          sStringa: clu.func.FW.string.replaceAll
          ({
            sStringa: clu.func.FW.string.replaceAll
            ({
              sStringa: _P.sStringa,
              sFind: '\\',
              sReplace: '\\\\'
            }),
            sFind: '\"',
            sReplace: '\\\"'
          }),
          sFind: '\'',
          sReplace: '\\\''
        }),
        sFind: '\r\n',
        sReplace: '\\n'
      }),
      sFind: '\r',
      sReplace: '\\n'
    }),
    sFind: '\n',
    sReplace: '\\n'
  });
  //return _P.sStringa.replace('\\', '\\\\')
  //                  .replace('\"', '\\\"')
  //                  .replace('\'', '\\\'')
  //                  .replace('\r\n', '\\n')
  //                  .replace('\r', '\\n')
  //                  .replace('\n', '\\n');
}

clu.func.FW.string.formatForHtml = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sStringa'}); // stringa da riformattare
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return clu.func.FW.string.replaceAll
  ({
    sStringa: _P.sStringa,
    sFind: '\"',
    sReplace: '&quot;'
  });
}

// necessaria perche' la replace base di javascript non prevede la sostituzione completa se non con le espressioni regolari
clu.func.FW.string.replaceAll = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sStringa'}, // stringa su cui cercare
                            {id: 'sFind'}, // stringa da cercare e sostituire
                            {id: 'sReplace'} // stringa da usare come sostitutiva
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sRetVal = '';
  _L.sTemp = _P.sStringa;
  _L.nIndex = _L.sTemp.indexOf(_P.sFind);
  while(_L.nIndex != -1)
  {
    _L.sRetVal += _L.sTemp.substr(0, _L.nIndex) + _P.sReplace;
    _L.sTemp = _L.sTemp.substring(_L.nIndex + _P.sFind.length);
    _L.nIndex = _L.sTemp.indexOf(_P.sFind);
  }

  _L.sRetVal += _L.sTemp;

  return _L.sRetVal;
}

/***
 * Replace from sStringa every string that begin with sFindStart and
 * finish with sFindEnd, and put the sReplace string.
 * @param _P
 * @type {{sStringa: string, sFindStart: string, sFindEnd: string, sReplace: string}}
 * @returns {string}
 * @constructor
 */
clu.func.FW.string.replaceAllByStringBounds = function (_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'sStringa'}, // stringa su cui cercare
                   {id: 'sFindStart'}, // inizio stringa da cercare e sostituire
                   {id: 'sFindEnd'}, // fine stringa da cercare e sostituire
                   {id: 'sReplace'} // stringa da usare come sostitutiva
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sRetVal = '';
  _L.sTemp = _P.sStringa;
  _L.nIndex = _L.sTemp.indexOf(_P.sFindStart);
  while(_L.nIndex != -1)
  {
    _L.sRetVal += _L.sTemp.substr(0, _L.nIndex) + _P.sReplace;
    _L.sTemp = _L.sTemp.substring(_L.nIndex);
    _L.sTemp = _L.sTemp.substring(_L.sTemp.indexOf(_P.sFindEnd) + _P.sFindEnd.length);
    _L.nIndex = _L.sTemp.indexOf(_P.sFindStart);
  }

  _L.sRetVal += _L.sTemp;

  return _L.sRetVal;
}

// formatta il numero in una stringa con separatore decimale e delle migliaia
clu.func.FW.string.formatNumber = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'nNumber'}, // numero da formattare
                            {id: 'sSepDecimale', defVal: ','}, // separatore decimale
                            {id: 'sSepMigliaia', defVal: '.'}, // separatore delle migliaia
                            {id: 'nDecimali', defVal: 2}, // numero di cifre decimali
                            {id: 'bArrotonda', defVal: true} // se vale true, il numero viene arrotondato, altrimenti troncato
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  // ----------------------------
  _L.nNumber = _P.nNumber;
  if (_P.bArrotonda)
  {
    _L.nNumber = clu.func.FW.number.arrotonda({nNumber: _P.nNumber,
                                               nDecimali: _P.nDecimali});
  }
  // ----------------------------
  _L.sNumber = '' + clu.func.FW.number.safeParseFloat(_L.nNumber);
  // ----------------------------
  _L.saParti = _L.sNumber.split('.');
  // ----------------------------
  _L.sParteDecimale = '';
  if (_L.saParti.length > 1)
  {
    _L.sParteDecimale = _L.saParti[1];
  }
  for (_L.iCount = 0; _L.iCount < _P.nDecimali; _L.iCount++)
  {
    _L.sParteDecimale += '0';
  }
  _L.sParteDecimale = _L.sParteDecimale.substr(0, _P.nDecimali);
  if (_L.sParteDecimale.length > 0)
  {
    _L.sParteDecimale = _P.sSepDecimale + _L.sParteDecimale;
  }
  // ----------------------------
  _L.sParteIntera = _L.saParti[0];
  if (_P.sSepMigliaia != '')
  {
    _L.oRegEx = /(\d+)(\d{3})/;
    while (_L.oRegEx.test(_L.sParteIntera))
    {
      _L.sParteIntera = _L.sParteIntera.replace(_L.oRegEx, '$1' + _P.sSepMigliaia + '$2');
    }
  }
  // ----------------------------
  return _L.sParteIntera + _L.sParteDecimale;
}

// =======================================================
// parses the specified string into a number and returns it
// =======================================================
clu.func.FW.string.parseNumber = function(_P) {
  var _L =
  {
    sFunctionName: 'clu.func.FW.validate.number',
    oaParDescr: [{id: 'sString'},
                 {id: 'sDecimalSep', defVal: ','},
                 {id: 'sThousandsSep', defVal: '.'}
                 ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sNormalizedString = clu.func.FW.string.replaceAll({sStringa: _P.sString,
                                                        sFind: _P.sThousandsSep,
                                                        sReplace: ''});
  _L.sNormalizedString = clu.func.FW.string.replaceAll({sStringa: _L.sNormalizedString,
                                                        sFind: _P.sDecimalSep,
                                                        sReplace: '.'});
  return clu.func.FW.number.safeParseFloat(_L.sNormalizedString);
}

// equivalente di Left in VB
clu.func.FW.string.left = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'}, // stringa di cui estrarre la parte
                            {id: 'nChars'} // numero di caratteri da estrarre
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

	if (_P.nChars <= 0)
	    return '';
	else if (_P.nChars > String(_P.sString).length)
	    return _P.sString;
	else
	    return String(_P.sString).substring(0, _P.nChars);
}
// equivalente di Right in VB
clu.func.FW.string.right = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'}, // stringa di cui estrarre la parte
                            {id: 'nChars'} // numero di caratteri da estrarre
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

    if (_P.nChars <= 0)
       return '';
    else if (_P.nChars > String(_P.sString).length)
       return _P.sString;
    else
    {
       _L.nLen = String(_P.sString).length;
       return String(_P.sString).substring(_L.nLen, _L.nLen - _P.nChars);
    }
}

// esegue trim di una stringa
// restituisce un oggetto dello stesso tipo del primo parametro:
// - se il primo parametro e' una stringa, restituisce una stringa "trimmata"
// - se il primo parametro e' un array di stringhe, restituisce un
//   array di stringhe "trimmate"
clu.func.FW.string.trim = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'} // stringa da "trimmare"; puo' essere di tipo String o Array
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sString = _P.sString;
  if (!_L.sString)
  {
    _L.sString = '';
  }

  _L.b1stParamIsArray = (_L.sString.constructor==Array);
  _L.saStrings = _L.sString;
  if (!_L.b1stParamIsArray)
  {
    _L.saStrings = new Array(_L.saStrings);
  }
  for (_L.iCount = 0; _L.iCount < _L.saStrings.length; _L.iCount++)
  {
    _L.saStrings[_L.iCount] = _L.saStrings[_L.iCount].replace(/^\s+|\s+$/g, '');
  }

  if (!_L.b1stParamIsArray)
  {
    return _L.saStrings[0];
  }

  return _L.saStrings;
}

// se la stringa contiene solo caratteri
// alfanumerici restituisce true, altrimenti false
clu.func.FW.string.isAlphaNum = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'}, // stringa da verificare
                            {id: 'bRetTrueIfEmpty', defVal: true} // se vale true, la funzione restituisce
                                                                  // true anche in caso di stringa vuota;
                                                                  // se viene settato a false, la stringa
                                                                  // vuota viene considerata come NON alfanumerica
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  if (_P.bRetTrueIfEmpty && clu.func.FW.string.isEmptyString(_P.sString))
  {
    return true;
  }

  return /^[a-z0-9]+$/i.test(_P.sString);
}

//se la stringa contiene solo caratteri numerici
//restituisce true, altrimenti false
clu.func.FW.string.isNumeric = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'}, // stringa da verificare
                            {id: 'bRetTrueIfEmpty', defVal: true} // se vale true, la funzione restituisce
                                                                 // true anche in caso di stringa vuota;
                                                                 // se viene settato a false, la stringa
                                                                 // vuota viene considerata come NON numerica
                           );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  if (_P.bRetTrueIfEmpty && clu.func.FW.string.isEmptyString(_P.sString))
  {
    return true;
  }

  return /^[0-9]+$/i.test(_P.sString);
}

clu.func.FW.string.urlEncodeMap = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oParamMap'} // array associativo contenente le coppie chiave/valore da codificare
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sEncodedString = '';
  for (_L.sMapIdx in _P.oParamMap)
  {
    if (_L.sEncodedString != '')
    {
      _L.sEncodedString += '&';
    }
    _L.sEncodedString += clu.func.FW.string.urlEncode({sString: ''+_L.sMapIdx}) + '=' + clu.func.FW.string.urlEncode({sString: ''+_P.oParamMap[_L.sMapIdx]});
  }
  return _L.sEncodedString;
}

clu.func.FW.string.urlEncode = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'} // stringa da decodificare
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sEncodedUrl = encodeURIComponent(_P.sString);
  return _L.sEncodedUrl.replace(/\%20/g, '+')
                       .replace(/!/g, '%21')
                       .replace(/'/g, '%27')
                       .replace(/\(/g, '%28')
                       .replace(/\)/g, '%29')
                       .replace(/\*/g, '%2A')
                       .replace(/\~/g, '%7E');
}

clu.func.FW.string.urlDecode = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'} // stringa da decodificare
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return decodeURIComponent(_P.sString.replace(/\+/g, '%20')
                                      .replace(/\%21/g, '!')
                                      .replace(/\%27/g, "'")
                                      .replace(/\%28/g, '(')
                                      .replace(/\%29/g, ')')
                                      .replace(/\%2A/g, '*')
                                      .replace(/\%7E/g, '~'));
}

clu.func.FW.string.stringPadding = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sValue'},                     // valore da paddare
                            {id: 'nLength'},                    // lunghezza della stringa finale
                            {id: 'sFillerChar', defVal: ' '},   // carattere filler
                            {id: 'sValueAlign', defVal: 'left'} // allineamento valore (valori possibili: left, right)
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  // Converte il valore da paddare in stringa
  _L.sValue = '' + _P.sValue;

  // Genera la stringa di padding
  _L.sRet = '';
  for (_L.iCount = 0; _L.iCount < _P.nLength; _L.iCount++)
  {
    _L.sRet += _P.sFillerChar;
  }

  // Convatena il valore da paddare alla stringa di padding in base all'allineamento indicato
  switch (_P.sValueAlign)
  {
    case 'left':
      _L.sRet = clu.func.FW.string.left({sString: _L.sValue + _L.sRet,
                                         nChars: _P.nLength});
    break;

    case 'right':
      _L.sRet = clu.func.FW.string.right({sString: _L.sRet + _L.sValue,
                                          nChars: _P.nLength});
    break;

    default:
      clu.func.FW.common.throwExc('clu.func.FW.string.stringPadding - Valore parametro sValueAlign->' + _P.sValueAlign + ' non valido. Valori ammessi: "left" o "right".');
    break;
  }

  return _L.sRet;
}

clu.func.FW.string.numericPadding = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sValue'},                      // valore da paddare
                            {id: 'nLength'},                     // lunghezza della stringa finale
                            {id: 'sFillerChar', defVal: '0'},    // carattere filler
                            {id: 'sValueAlign', defVal: 'right'} // allineamento valore (valori possibili: vedi clu.func.FW.string.stringPadding)
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return clu.func.FW.string.stringPadding({sValue: '' + _P.sValue,
                                           nLength: _P.nLength,
                                           sFillerChar: _P.sFillerChar,
                                           sValueAlign: _P.sValueAlign});
}

// ===========================================================
// genera una stringa alfanumerica random di nLength caratteri
// ===========================================================
clu.func.FW.string.randomAlphaNum = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'nLength'}, // lunghezza della stringa da generare
                            {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return clu.func.FW.string.randomString({saPossibleCharsSets: new Array('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'),
                                          naLength: [_P.nLength], // e' necessario utilizzare la notazione breve per l'array, altrimenti crea un array di _P.nLength elementi
                                          sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
}

// ===========================================================
// genera una stringa random di N caratteri, dove N = somma di
// tutti i valori contenuti nel parametro _P.naLength
// ===========================================================
clu.func.FW.string.randomString = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'saPossibleCharsSets'}, // array di set di caratteri con cui generare la stringa random
                            {id: 'naLength'}, // array di lunghezze che indicano, per ognuno dei charset, quanti caratteri
                                              // devono essere utilizzati
                                              // NOTA: deve avere la stessa lunghezza dell'array _P.saPossibleCharsSets
                            {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.string.randomString',
                                sMsg: 'begin'
                                    + '; _P.saPossibleCharsSets = [' + _P.saPossibleCharsSets + ']'
                                    + '; _P.naLength = [' + _P.naLength + ']'});

  if (_P.saPossibleCharsSets.length != _P.naLength.length)
  {
    clu.func.FW.common.throwExc('clu.func.FW.string.randomString - bad parameters: _P.saPossibleCharsSets.length (' + _P.saPossibleCharsSets.length + ') != _P.naLength.length (' + _P.naLength.length + ')');
  }

  // ---------------------------------------------------------
  // init variabili
  // ---------------------------------------------------------
  // mappa contenente la lunghezza raggiunta per ognuno dei
  // charset con cui comporre la stringa
  _L.naBuiltStrings_Length = new Array();
  // lunghezza totale della stringa finale da comporre
  _L.nTotLength = 0;
  for (_L.iCount_Lengths = 0; _L.iCount_Lengths < _P.naLength.length; _L.iCount_Lengths++)
  {
    _L.nTotLength += _P.naLength[_L.iCount_Lengths];
    _L.naBuiltStrings_Length.push(0);
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.string.randomString',
                                sMsg: '_L.naBuiltStrings_Length = [' + _L.naBuiltStrings_Length + ']'
                                    + '; _L.nTotLength = ' + _L.nTotLength});

  // ---------------------------------------------------------
  // loop finale per costruzione stringa random
  // ---------------------------------------------------------
  _L.sRandomString = '';
  for (_L.iCount_TotLen = 0; _L.iCount_TotLen < _L.nTotLength; _L.iCount_TotLen++)
  {
    // ---------------------------------------------------------
    _L.nIndex_SelectedCharset = -1;
    _L.bRandomCharSetIsComplete = true;
    // ---------------------------------------------------------
    while (_L.bRandomCharSetIsComplete)
    {
      _L.nIndex_SelectedCharset = Math.floor(Math.random() * _P.saPossibleCharsSets.length);
      if (_L.naBuiltStrings_Length[_L.nIndex_SelectedCharset] < _P.naLength[_L.nIndex_SelectedCharset])
      {
        _L.bRandomCharSetIsComplete = false;
      }
    }
    // ---------------------------------------------------------
    _L.nPossibleCharsLength = _P.saPossibleCharsSets[_L.nIndex_SelectedCharset].length;
    _L.sRandomString += _P.saPossibleCharsSets[_L.nIndex_SelectedCharset].charAt(Math.floor(Math.random() * _L.nPossibleCharsLength));
    _L.naBuiltStrings_Length[_L.nIndex_SelectedCharset] = _L.naBuiltStrings_Length[_L.nIndex_SelectedCharset] + 1;
    // ---------------------------------------------------------
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: 'clu.func.FW.string.randomString',
                                  sMsg: '_L.iCount_TotLen = ' + _L.iCount_TotLen
                                      + '; _L.nIndex_SelectedCharset = ' + _L.nIndex_SelectedCharset
                                      + '; _L.nPossibleCharsLength = ' + _L.nPossibleCharsLength
                                      + '; _L.sRandomString = ' + _L.sRandomString
                                      + '; _L.naBuiltStrings_Length = [' + _L.naBuiltStrings_Length + ']'});
  }
  // ---------------------------------------------------------
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.string.randomString',
                                sMsg: 'end'
                                    + '; _L.sRandomString = ' + _L.sRandomString});

  return _L.sRandomString;
}

// ===========================================================
// converte la stringa specificata in un array di byte
// ===========================================================
clu.func.FW.string.toByteArray = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'} // stringa da convertire
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oaBytes = new Array();
  for(_L.iCount = 0; _L.iCount < _P.sString.length; _L.iCount++)
  {
    _L.oaBytes.push(_P.sString.charCodeAt(_L.iCount));
  }
  return _L.oaBytes;
}

// ===========================================================
// restituisce true se _P.sString termina con _P.sFind
// ===========================================================
clu.func.FW.string.endsWith = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sString'}, // stringa in cui cercare
                            {id: 'sFind'}, // stringa da cercare alla fine di _P.sString
                            {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.string.endsWith',
                                sMsg: 'begin'
                                    + '; _P.sString = ' + _P.sString
                                    + '; _P.sFind = ' + _P.sFind});

  _L.bEndsWith = false;
  if (_P.sString.length >= _P.sFind.length)
  {
    _L.sExtractedString = _P.sString.substr(_P.sString.length - _P.sFind.length);
    if (_L.sExtractedString == _P.sFind)
    {
      _L.bEndsWith = true;
    }
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.string.endsWith',
                                sMsg: 'begin'
                                    + '; _L.bEndsWith = ' + (_L.bEndsWith?'true':'false')});

  return _L.bEndsWith;
};

// ===========================================================
// suddivide _P.sString in chunk di lunghezza _P.nSize (o inferiore)
// se la stringa e' vuota viene ritornato un array vuoto
// ===========================================================
clu.func.FW.string.chunk = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = [{id: 'sString'}, // stringa da splittare
                   {id: 'nSize'} // lunghezza del chunk
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.saChunks = [];
  clu.func.FW.string.chunkCallback({sString: _P.sString,
                                    nSize: _P.nSize,
                                    oCallback: function(_P) {
                                      _L.saChunks.push(_P.sChunk);
                                    }});
  return _L.saChunks;
};

// ===========================================================
// Suddivide _P.sString in chunk di lunghezza _P.nSize (o inferiore)
// e per ogni chuck chiama una funzione di callback con come
// parametro il chunk stesso, senza occupare la memoria
// con l'intero array di chunk.
// Non restituisce alcun valore
// ===========================================================
clu.func.FW.string.chunkCallback = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = [{id: 'sString'}, // stringa da splittare
                   {id: 'nSize'}, // lunghezza del chunk
                   {id: 'oCallback'} // funzione di callback, che verra'
                                     // chiamata con come unico parametro
                                     // un oggetto contenente i seguenti
                                     // membri:
                                     // .sChunk (il chunk corrente)
                                     // .iCount (la posizione zero-based
                                     //  del chunk corrente, da 0 a N-1,
                                     //  dove N e' il numero totale di
                                     //  chunk)
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sString_Remaining = _P.sString;
  _L.iCount = 0;
  while (!clu.func.FW.string.isEmptyString(_L.sString_Remaining))
  {
    _L.nNextStop = Math.min(_L.sString_Remaining.length, _P.nSize);
    _P.oCallback({
      sChunk: _L.sString_Remaining.substring(0, _L.nNextStop),
      iCount: _L.iCount
    });
    _L.sString_Remaining = _L.sString_Remaining.substring(_L.nNextStop);
    _L.iCount++;
  }
};

/**
 * Count the bytes in the string param
 * @param _P
 * @type {{str:string}}
 * @returns {number} //Bytes
 */
clu.func.FW.string.countUtf8 = function(_P) {
  var _L =
  {
    sFunctionName: 'clu.func.FW.string.countUtf8',
    oaParDescr: [{id: 'str'}]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  _L.result = 0;
  for (_L.n = 0; _L.n < _P.str.length; _L.n++) {
    _L.charCode = clu.func.FW.string.fixedCharCodeAt({str:_P.str,idx: _L.n});
    if (typeof _L.charCode === "number") {
      if (_L.charCode < 128) {
        _L.result = _L.result + 1;
      } else if (_L.charCode < 2048) {
        _L.result = _L.result + 2;
      } else if (_L.charCode < 65536) {
        _L.result = _L.result + 3;
      } else if (_L.charCode < 2097152) {
        _L.result = _L.result + 4;
      } else if (_L.charCode < 67108864) {
        _L.result = _L.result + 5;
      } else {
        _L.result = _L.result + 6;
      }
    }
  }
  return _L.result;
}

/**
 * @note The character "Euro" has a length of 3 bytes (24bit). Javascript does interpret it as 2 characters, because in JS, a character is a 16 bit block
 * @param str
 * @param idx
 * @returns {*}
 */
clu.func.FW.string.fixedCharCodeAt = function(_P) {
  var _L =
  {
    sFunctionName: 'clu.func.FW.string.fixedCharCodeAt',
    oaParDescr: [{id: 'str'},
                {id: 'idx'}]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _P.idx = _P.idx || 0;
  _L.code = _P.str.charCodeAt(_P.idx);

  if (0xD800 <= _L.code && _L.code <= 0xDBFF) { // High surrogate (could change last hex to 0xDB7F to treat high private surrogates as single characters)
    _L.hi = _L.code;
    _L.low = _P.str.charCodeAt(_P.idx + 1);
    if (isNaN(_L.low)) {
      throw 'No valid characters or memory error!';
    }
    return ((_L.hi - 0xD800) * 0x400) + (_L.low - 0xDC00) + 0x10000;
  }
  if (0xDC00 <= _L.code && _L.code <= 0xDFFF) { // Low surrogate
    // We return false to allow loops to skip this iteration since should have already handled high surrogate above in the previous iteration
    return false;
  }
  return _L.code;
}


clu.func.FW.datetime = new Object();

clu.func.FW.datetime.getCurrDateStr = function() {
  return nlapiDateToString(new Date(), 'date');
}

clu.func.FW.datetime.getCurrTimeStr = function() {
  return nlapiDateToString(new Date(), 'timeofday');
}

// crea un oggetto date javascript, partendo da due campi netsuite, uno la data, l'altro l'ora
clu.func.FW.datetime.mergeDateAndTime = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sDate'},
                            {id: 'sTime'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oTime = nlapiStringToDate(_P.sTime);
  _L.oRetDate = clu.func.FW.datetime.add({oDate: nlapiStringToDate(_P.sDate),
                                          nMinutes: _L.oTime.getMinutes(),
                                          nHours: _L.oTime.getHours()});
  
  return _L.oRetDate;
}

// Calcola la  differenza in ANNI tra due date confrontando mese e giorno.
//  Esempi:
//    differenza tra 15/07/2010 e 14/07/2012 = 1
//    differenza tra 15/07/2010 e 15/07/2012 = 2
//    differenza tra 15/07/2010 e 16/07/2012 = 2
//    differenza tra 15/07/2010 e 02/08/2012 = 2
//    differenza tra 29/02/2012 e 28/02/2013 = 0
//    differenza tra 29/02/2012 e 01/03/2013 = 1
//    differenza tra 01/03/2013 e 29/02/2012 = -1
// Parametri di ingresso:
//   .oDate1: Data "sottraendo"
//   .oDate2: Data "minuendo"
// Restituisce:
//   differenza in ANNI tra le due date (= oDate2 - oDate1)
clu.func.FW.datetime.dateDiff = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oDate1'},
                            {id: 'oDate2'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  if (_P.oDate1 == null || _P.oDate2 == null)
  {
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('Per poter calcolare la differenza entrambe le date devono essere valorizzate'));
  }
  
  _L.oDate1 = _P.oDate1;
  _L.oDate2 = _P.oDate2;
  _L.bInvertiDate = false;
  _L.nDateDiff = 0;
  
  if (_L.oDate1 > _L.oDate2)
  {
    _L.bInvertiDate = true;
    _L.oDate1 = _P.oDate2;
    _L.oDate2 = _P.oDate1;
  }
  
  if (
       (_L.oDate2.getMonth() > _L.oDate1.getMonth()) ||
       (
         (_L.oDate2.getMonth() == _L.oDate1.getMonth()) && 
         (_L.oDate2.getDate() >= _L.oDate1.getDate())
       )
     )
  {
    _L.nDateDiff = _L.oDate2.getFullYear() - _L.oDate1.getFullYear();
  }
  else
  {
    _L.nDateDiff = _L.oDate2.getFullYear() - _L.oDate1.getFullYear() - 1;
  }
  
  if (_L.bInvertiDate == true)
  {
    _L.nDateDiff = _L.nDateDiff * -1;
  }
  
  return _L.nDateDiff;
}


// aggiunge l'unita' di tempo all'oggetto Date/time specificato
// restituisce la data risultante
clu.func.FW.datetime.add = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oDate'},
                            {id: 'nMilliseconds', defVal: 0},
                            {id: 'nSeconds', defVal: 0},
                            {id: 'nMinutes', defVal: 0},
                            {id: 'nHours', defVal: 0},
                            {id: 'nDays', defVal: 0},
                            {id: 'nMonths', defVal: 0},
                            {id: 'nYears', defVal: 0});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.nMillisecondi = _P.oDate.getMilliseconds();
  _L.nSecondi = _P.oDate.getSeconds();
  _L.nMinuti = _P.oDate.getMinutes();
  _L.nOre = _P.oDate.getHours();
  _L.nGiorni = _P.oDate.getDate();
  _L.nGiorniAggiuntivi = 0;
  _L.nMesi = _P.oDate.getMonth();
  _L.nAnni = _P.oDate.getFullYear();
  // millisecondi
  _L.nMillisecondi += _P.nMilliseconds;
  while (_L.nMillisecondi >= 1000)
  {
    _L.nMillisecondi -= 1000;
    _L.nSecondi += 1;
  }
  while (_L.nMillisecondi < 0)
  {
    _L.nMillisecondi += 1000;
    _L.nSecondi -= 1;
  }
  // secondi
  _L.nSecondi += _P.nSeconds;
  while (_L.nSecondi >= 60)
  {
    _L.nSecondi -= 60;
    _L.nMinuti += 1;
  }
  while (_L.nSecondi < 0)
  {
    _L.nSecondi += 60;
    _L.nMinuti -= 1;
  }
  // minuti
  _L.nMinuti += _P.nMinutes;
  while (_L.nMinuti >= 60)
  {
    _L.nMinuti -= 60;
    _L.nOre += 1;
  }
  while (_L.nMinuti < 0)
  {
    _L.nMinuti += 60;
    _L.nOre -= 1;
  }
  // ore
  _L.nOre += _P.nHours;
  while (_L.nOre >= 24)
  {
    _L.nOre -= 24;
    _L.nGiorniAggiuntivi += 1;
  }
  while (_L.nOre < 0)
  {
    _L.nOre += 24;
    _L.nGiorniAggiuntivi -= 1;
  }
  // inizializzo l'oggetto data
  _L.oRetDate = new Date(_L.nAnni, _L.nMesi, _L.nGiorni, _L.nOre, _L.nMinuti, _L.nSecondi, _L.nMillisecondi);
  // aggiungo giorni
  _L.oRetDate = nlapiAddDays(_L.oRetDate, _P.nDays + _L.nGiorniAggiuntivi);
  // aggiungo mesi
  _L.oRetDate = nlapiAddMonths(_L.oRetDate, _P.nMonths);
  // aggiungo anni
  _L.oRetDate = new Date(_L.oRetDate.getFullYear() + _P.nYears, _L.oRetDate.getMonth(), _L.oRetDate.getDate(), _L.oRetDate.getHours(), _L.oRetDate.getMinutes(), _L.oRetDate.getSeconds(), _L.oRetDate.getMilliseconds());

  return _L.oRetDate;
}

clu.func.FW.datetime.getDataOdierna = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array();
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oOggi = new Date();
  return new Date(_L.oOggi.getFullYear(), _L.oOggi.getMonth(), _L.oOggi.getDate());
}

clu.func.FW.datetime.getDataInizioMeseCorrente = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array();
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oOggi = new Date();
  _L.oInizioMese = new Date(_L.oOggi.getFullYear(), _L.oOggi.getMonth(), 1);
  return _L.oInizioMese;
}

clu.func.FW.datetime.getDataInizioMesePrecedente = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array();
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return nlapiAddMonths(clu.func.FW.datetime.getDataInizioMeseCorrente(), -1);
}

clu.func.FW.datetime.getDataFineMesePrecedente = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array();
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return nlapiAddDays(clu.func.FW.datetime.getDataInizioMeseCorrente(), -1);
}

clu.func.FW.datetime.getInizioMese = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oData'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oInizioMese = new Date(_P.oData.getFullYear(), _P.oData.getMonth(), 1);
  return _L.oInizioMese;
}

clu.func.FW.datetime.getFineMese = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oData'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return nlapiAddDays(nlapiAddMonths(clu.func.FW.datetime.getInizioMese({oData: _P.oData}), 1), -1);
}

clu.func.FW.datetime.min = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oDate1'},
                            {id: 'oDate2'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  if (_P.oDate1 > _P.oDate2)
  {
    return _P.oDate2;
  }
  
  return _P.oDate1;
}

// =======================================================================================
// RESTITUISCE UNA STRINGA CON LA DATA FORMATTATA NEL FORMATO SPECIFICATO
// =======================================================================================
// PARAMETRI:
//   oDate = Data da formattare
//   sFormatString = Formattazione della data da ottenere
//                   Stringhe ammesse:
//                     - DDMMYY: Giorno 2 cifre, mese 2 cifre, anno 2 cifre (senza separatori)
//                     - DDMMYYYY: Giorno 2 cifre, mese 2 cifre, anno 4 cifre (senza separatori)
//                     - DD/MM/YYYY: Giorno 2 cifre, mese 2 cifre, anno 4 cifre (con separatore "/")
//                     - YYYYMMDD: Anno 4 cifre, mese 2 cifre, giorno 2 cifre (senza separatori)
//                     - YYYY-MM-DD: Anno 4 cifre, mese 2 cifre, giorno 2 cifre(con separatore "-")
//                     - YYYYMMDDhhmmsszzz: Anno 4 cifre, mese 2 cifre, giorno 2 cifre, ore 2 cifre, minuti 2 cifre, secondi 2 cifre, millisecondi 3 cifre(senza separatori)
//                     - YYYY-MM-DDThh:mm:ss: Anno 4 cifre, mese 2 cifre, giorno 2 cifre, ore 2 cifre, minuti 2 cifre, secondi 2 cifre(con separatore data "-", separatore data/ora "T" e separatore ora ":")
// RETURN:
//   sRet = Data in formato stringa formattata nel formato specificato
// =======================================================================================
clu.func.FW.datetime.format = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oDate'},
                            {id: 'sFormatString'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sDateFormatted = '';
  _L.nAnno = _P.oDate.getFullYear();
  _L.nMese = _P.oDate.getMonth() + 1;
  _L.nGiorno = _P.oDate.getDate();
  _L.nOre = _P.oDate.getHours();
  _L.nMinuti = _P.oDate.getMinutes();
  _L.nSecondi = _P.oDate.getSeconds();
  _L.nMillisecondi = _P.oDate.getMilliseconds();
  switch (_P.sFormatString)
  {
    case 'DDMMYY':
      _L.sDateFormatted = ('00' + _L.nGiorno).slice(-2)
                        + ('00' + _L.nMese).slice(-2)
                        + ('00' + _L.nAnno).slice(-2);
    break;
    
    case 'DDMMYYYY':
      _L.sDateFormatted = ('00' + _L.nGiorno).slice(-2)
                        + ('00' + _L.nMese).slice(-2)
                        + ('0000' + _L.nAnno).slice(-4);
    break;
    
    case 'DD/MM/YYYY':
      _L.sDateFormatted = ('00' + _L.nGiorno).slice(-2)
                        + '/'
                        + ('00' + _L.nMese).slice(-2)
                        + '/'
                        + ('0000' + _L.nAnno).slice(-4);
    break;
    
    case 'YYYYMMDD':
      _L.sDateFormatted = ('0000' + _L.nAnno).slice(-4)
                        + ('00' + _L.nMese).slice(-2)
                        + ('00' + _L.nGiorno).slice(-2);
    break;
    
    case 'YYYY-MM-DD':
      _L.sDateFormatted = ('0000' + _L.nAnno).slice(-4)
                        + '-'
                        + ('00' + _L.nMese).slice(-2)
                        + '-'
                        + ('00' + _L.nGiorno).slice(-2);
    break;
    
    case 'YYYYMMDDhhmmsszzz':
      _L.sDateFormatted = ('0000' + _L.nAnno).slice(-4)
                        + ('00' + _L.nMese).slice(-2)
                        + ('00' + _L.nGiorno).slice(-2)
                        + ('00' + _L.nOre).slice(-2)
                        + ('00' + _L.nMinuti).slice(-2)
                        + ('00' + _L.nSecondi).slice(-2)
                        + ('000' + _L.nMillisecondi).slice(-3);
    break;
    
    case 'YYYY-MM-DDThh:mm:ss':
      _L.sDateFormatted = ('0000' + _L.nAnno).slice(-4)
                        + '-'
                        + ('00' + _L.nMese).slice(-2)
                        + '-'
                        + ('00' + _L.nGiorno).slice(-2)
                        + 'T'
                        + ('00' + _L.nOre).slice(-2)
                        + ':'
                        + ('00' + _L.nMinuti).slice(-2)
                        + ':'
                        + ('00' + _L.nSecondi).slice(-2);
    break;
    
    default:
      clu.func.FW.common.throwExc('clu.func.FW.datetime.format - Valore parametro sFormatString="' + _P.sFormatString + '" non valido.');
    break;
  }
  
  return _L.sDateFormatted;
}

// =======================================================================================
// RESTITUISCE OGGETTO DATE DOPO AVER TENTATO IL PARSING CON IL FORMATO SPECIFICATO
// =======================================================================================
// PARAMETRI:
//   sStringDate = data in formato string (da parsare)
//   sFormatString = Formattazione della data ipotizzata nella stringa
//                   Stringhe ammesse:
//                     - YYYYMMDD: Anno 4 cifre, mese 2 cifre, giorno 2 cifre (senza separatori)
// RETURN:
//   oggetto Data ottenuto dalla stringa richiesta
// THROWS:
//   lancia eccezione se la stringa di input non e' nel formato corretto
// =======================================================================================
clu.func.FW.datetime.parse = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sStringDate'},
                            {id: 'sFormatString'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sStringDate = _P.sStringDate;
  if (_L.sStringDate == null)
  {
    _L.sStringDate = '';
  }
  if (_L.sStringDate.length != _P.sFormatString.length)
  {
    clu.func.FW.common.throwExc('clu.func.FW.datetime.parse - '
                              + clu.func.FW.common.getLbl({sLbl: 'La data specificata (__X__) non e\' nel formato previsto (__Y__)',
                                                           sReplace_X: _L.sStringDate,
                                                           sReplace_Y: _P.sFormatString}));
  }
  _L.oDate = null;
  switch (_P.sFormatString)
  {
    case 'YYYYMMDD':
      _L.nAnno = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(0, 4));
      _L.nMese = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(4, 2));
      _L.nGiorno = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(6, 2));
    
      _L.oDate = new Date(_L.nAnno,
                          _L.nMese-1,
                          _L.nGiorno);
      break;
    
    default:
      clu.func.FW.common.throwExc('clu.func.FW.datetime.parse - '
                                + clu.func.FW.common.getLbl({sLbl: 'Formato richiesto non valido (__X__)',
                                                             sReplace_X: _P.sFormatString}));
      break;
  }
  
  return _L.oDate;
}

// =======================================================================================
// restituisce una stringa contenente la data/ora _P.oDate utc, formattata nel formato iso 8601
// =======================================================================================
clu.func.FW.datetime.getUTC_ISO8601 = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oDate', defVal: new Date()},
                            {id: 'sFormat', defVal: 'yyyy-MM-ddTHH:mm:ssZ'}
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oDate = _P.oDate;
  _L.nAnno = _L.oDate.getUTCFullYear();
  _L.nMese = _L.oDate.getUTCMonth() + 1;
  _L.nGiorno = _L.oDate.getUTCDate();
  _L.nOre = _L.oDate.getUTCHours();
  _L.nMinuti = _L.oDate.getUTCMinutes();
  _L.nSecondi = _L.oDate.getUTCSeconds();
  _L.nMilliSecondi = _L.oDate.getUTCMilliseconds();

  // -------------------------------------------------
  // FORMATTA IN UNO DEI FORMATI ACCETTATI
  // -------------------------------------------------
  switch (_P.sFormat)
  {
    // -------------------------------------------------
    case 'yyyy-MM-ddTHH:mm:ssZ':
    _L.sDateFormatted = ('0000' + _L.nAnno).slice(-4)
                      + '-' + ('00' + _L.nMese).slice(-2)
                      + '-' + ('00' + _L.nGiorno).slice(-2)
                      + 'T' + ('00' + _L.nOre).slice(-2)
                      + ':' + ('00' + _L.nMinuti).slice(-2)
                      + ':' + ('00' + _L.nSecondi).slice(-2)
                      + 'Z';
      break;
    
    // -------------------------------------------------
    case 'yyyy-MM-ddTHH:mm:ss.SSSZ':
    _L.sDateFormatted = ('0000' + _L.nAnno).slice(-4)
                      + '-' + ('00' + _L.nMese).slice(-2)
                      + '-' + ('00' + _L.nGiorno).slice(-2)
                      + 'T' + ('00' + _L.nOre).slice(-2)
                      + ':' + ('00' + _L.nMinuti).slice(-2)
                      + ':' + ('00' + _L.nSecondi).slice(-2)
                      + '.' + ('000' + _L.nMilliSecondi).slice(-3)
                      + 'Z';
      break;
    
    // -------------------------------------------------
    default:
      clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'Il formato specificato per rappresentare la data (__X__) non e\' di tipo valido per lo standard UTC ISO8601',
                                                             sReplace_X: _P.sFormat}));
      break;
  }
  
  return _L.sDateFormatted;
}

// =======================================================================================
// restituisce un oggetto Date contenente la data/ora estratta dalla stringa, in formato iso 8601
// =======================================================================================
clu.func.FW.datetime.parseUTC_ISO8601 = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sStringDate'},
                            {id: 'sFormat', defVal: 'yyyy-MM-ddTHH:mm:ssZ'}
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sStringDate = _P.sStringDate;
  if (_L.sStringDate == null)
  {
    _L.sStringDate = '';
  }
  if (_L.sStringDate.length != _P.sFormat.length)
  {
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'La data specificata (__X__) non e\' nel formato UTC ISO8601',
                                                           sReplace_X: _L.sStringDate}));
  }
  
  // trying parsing
  _L.oDate = null;
  switch (_P.sFormat)
  {
    // -------------------------------------------------
    case 'yyyy-MM-ddTHH:mm:ssZ':
      _L.nAnno = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(0, 4));
      _L.nMese = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(5, 2));
      _L.nGiorno = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(8, 2));
      _L.nOre = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(11, 2));
      _L.nMinuti = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(14, 2));
      _L.nSecondi = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(17, 2));
      _L.oDate = new Date(Date.UTC(_L.nAnno,
                                   _L.nMese-1,
                                   _L.nGiorno,
                                   _L.nOre,
                                   _L.nMinuti,
                                   _L.nSecondi));
      break;
    
    // -------------------------------------------------
    case 'yyyy-MM-ddTHH:mm:ss.SSSZ':
      _L.nAnno = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(0, 4));
      _L.nMese = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(5, 2));
      _L.nGiorno = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(8, 2));
      _L.nOre = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(11, 2));
      _L.nMinuti = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(14, 2));
      _L.nSecondi = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(17, 2));
      _L.nMillisecondi = clu.func.FW.number.safeParseInt(_L.sStringDate.substr(20, 3));
      _L.oDate = new Date(Date.UTC(_L.nAnno,
                                   _L.nMese-1,
                                   _L.nGiorno,
                                   _L.nOre,
                                   _L.nMinuti,
                                   _L.nSecondi,
                                   _L.nMillisecondi));
      break;
    
    // -------------------------------------------------
    default:
      clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'Il formato specificato per interpretare la data (__X__) non e\' di tipo valido per lo standard UTC ISO8601',
                                                             sReplace_X: _P.sFormat}));
      break;
  }

  return _L.oDate;
}


// --------------------------------------------------------------------------
// RICHIEDE:
// - Framework/func/FW_Func_Crypto.js
// --------------------------------------------------------------------------
clu.func.FW.serialization = new Object();

clu.func.FW.serialization.serialize = function(mixed_value) {
    // http://kevin.vanzonneveld.net
    // +   original by: Arpad Ray (mailto:arpad@php.net)
    // +   improved by: Dino
    // +   bugfixed by: Andrej Pavlovic
    // +   bugfixed by: Garagoth
    // +      input by: DtTvB (http://dt.in.th/2008-09-16.string-length-in-bytes.html)
    // +   bugfixed by: Russell Walker (http://www.nbill.co.uk/)
    // +   bugfixed by: Jamie Beck (http://www.terabit.ca/)
    // +      input by: Martin (http://www.erlenwiese.de/)
    // +   bugfixed by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
    // +   improved by: Alessio Vezza -> differenziata gestione array/object
    // -    depends on: utf8_encode
    // %          note: We feel the main purpose of this function should be to ease the transport of data between php & js
    // %          note: Aiming for PHP-compatibility, we have to translate objects to arrays
    // *     example 1: serialize(['Kevin', 'van', 'Zonneveld']);
    // *     returns 1: 'a:3:{i:0;s:5:"Kevin";i:1;s:3:"van";i:2;s:9:"Zonneveld";}'
    // *     example 2: serialize({firstName: 'Kevin', midName: 'van', surName: 'Zonneveld'});
    // *     returns 2: 'a:3:{s:9:"firstName";s:5:"Kevin";s:7:"midName";s:3:"van";s:7:"surName";s:9:"Zonneveld";}'

    var _getType = function (inp) {
        var type = typeof inp, match;
        var key;
        if (type == 'object' && !inp) {
            return 'null';
        }
        if (type == "object") {
            if (!inp.constructor) {
                return 'object';
            }
            var cons = inp.constructor.toString();
            match = cons.match(/(\w+)\(/);
            if (match) {
                cons = match[1].toLowerCase();
            }
            var types = ["boolean", "number", "string", "array", "date"];
            for (key in types) {
                if (cons == types[key]) {
                    type = types[key];
                    break;
                }
            }
        }
        return type;
    };
    var type = _getType(mixed_value);
    var val, ktype = '';
    
    switch (type) {
        case "function": 
            val = ""; 
            break;
        case "boolean":
            val = "b:" + (mixed_value ? "1" : "0");
            break;
        case "number":
            val = (Math.round(mixed_value) == mixed_value ? "i" : "d") + ":" + mixed_value;
            break;
        case "string":
            mixed_value = clu.func.FW.crypto.utf8_encode(mixed_value);
            val = "s:" + encodeURIComponent(mixed_value).replace(/%../g, 'x').length + ":\"" + mixed_value + "\"";
            break;
        case "date":
            mixed_value = clu.func.FW.datetime.getUTC_ISO8601({oDate: mixed_value, sFormat: 'yyyy-MM-ddTHH:mm:ss.SSSZ'});
            val = "D:" + mixed_value.length + ":\"" + mixed_value + "\"";
            break;
        case "array":
        case "object":
            val = "a";
            if (type == "object")
            {
                val = "o";
            }
            /*
            if (type == "object") {
                var objname = mixed_value.constructor.toString().match(/(\w+)\(\)/);
                if (objname == undefined) {
                    return;
                }
                objname[1] = this.serialize(objname[1]);
                val = "O" + objname[1].substring(1, objname[1].length - 1);
            }
            */
            var count = 0;
            var vals = "";
            var okey;
            var key;
            for (key in mixed_value) {
                ktype = _getType(mixed_value[key]);
                if (ktype == "function") { 
                    continue; 
                }
                
                okey = (key.match(/^[0-9]+$/) ? parseInt(key, 10) : key);
                vals += this.serialize(okey) +
                        this.serialize(mixed_value[key]);
                count++;
            }
            val += ":" + count + ":{" + vals + "}";
            break;
        case "undefined": // Fall-through
        default: // if the JS object has a property which contains a null value, the string cannot be unserialized by PHP
            val = "N";
            break;
    }
    if (type != "object" && type != "array") {
        val += ";";
    }
    return val;
}

clu.func.FW.serialization.unserialize = function(data) {
    // http://kevin.vanzonneveld.net
    // +     original by: Arpad Ray (mailto:arpad@php.net)
    // +     improved by: Pedro Tainha (http://www.pedrotainha.com)
    // +     bugfixed by: dptr1988
    // +      revised by: d3x
    // +     improved by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
    // +        input by: Brett Zamir (http://brett-zamir.me)
    // +     improved by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
    // +     improved by: Chris
    // +     improved by: James
    // +        input by: Martin (http://www.erlenwiese.de/)
    // +     bugfixed by: Kevin van Zonneveld (http://kevin.vanzonneveld.net)
    // +     improved by: Le Torbi
    // +     input by: kilops
    // +     bugfixed by: Brett Zamir (http://brett-zamir.me)
    // +     improved by: Alessio Vezza -> differenziata gestione array/object
    // +     improved by: Alessio Vezza -> se data e' vuoto, restituisco subito null
    // -      depends on: utf8_decode
    // %            note: We feel the main purpose of this function should be to ease the transport of data between php & js
    // %            note: Aiming for PHP-compatibility, we have to translate objects to arrays
    // *       example 1: unserialize('a:3:{i:0;s:5:"Kevin";i:1;s:3:"van";i:2;s:9:"Zonneveld";}');
    // *       returns 1: ['Kevin', 'van', 'Zonneveld']
    // *       example 2: unserialize('a:3:{s:9:"firstName";s:5:"Kevin";s:7:"midName";s:3:"van";s:7:"surName";s:9:"Zonneveld";}');
    // *       returns 2: {firstName: 'Kevin', midName: 'van', surName: 'Zonneveld'}
    
    if (!data)
    {
      data = '';
    }
    if (data == '')
    {
      return null;
    }

    var that = this;
    var utf8Overhead = function(chr) {
        // http://phpjs.org/functions/unserialize:571#comment_95906
        var code = chr.charCodeAt(0);
        if (code < 0x0080) {
            return 0;
        }
        if (code < 0x0800) {
             return 1;
        }
        return 2;
    };


    var error = function (type, msg, filename, line){
      var sBuiltMsg = '';
      if (type)
        sBuiltMsg += 'type = ' + type + '\n';
      if (msg)
        sBuiltMsg += 'message = ' + msg + '\n';
      if (filename)
        sBuiltMsg += 'fileName = ' + filename + '\n';
      if (line)
        sBuiltMsg += 'line = ' + line + '\n';
      if (sBuiltMsg == '')
        sBuiltMsg = 'clu.func.FW.serialization.serialize: unknown error';

      clu.func.FW.common.throwExc(sBuiltMsg);
      //throw new that.window[type](msg, filename, line);
    };
    var read_until = function (data, offset, stopchr){
        var buf = [];
        var chr = data.slice(offset, offset + 1);
        var i = 2;
        while (chr != stopchr) {
            if ((i+offset) > data.length) {
                error('Error', 'Invalid');
            }
            buf.push(chr);
            chr = data.slice(offset + (i - 1),offset + i);
            i += 1;
        }
        return [buf.length, buf.join('')];
    };
    var read_chrs = function (data, offset, length){
        var buf;

        buf = [];
        for (var i = 0;i < length;i++){
            var chr = data.slice(offset + (i - 1),offset + i);
            buf.push(chr);
            length -= utf8Overhead(chr); 
        }
        return [buf.length, buf.join('')];
    };
    var _unserialize = function (data, offset){
        var readdata;
        var readData;
        var chrs = 0;
        var ccount;
        var stringlength;
        var keyandchrs;
        var keys;

        if (!offset) {offset = 0;}
        //var dtype = (data.slice(offset, offset + 1)).toLowerCase();
        var dtype = (data.slice(offset, offset + 1));

        var dataoffset = offset + 2;
        var typeconvert = function(x) {return x;};

        switch (dtype){
            case 'i':
                typeconvert = function (x) {return parseInt(x, 10);};
                readData = read_until(data, dataoffset, ';');
                chrs = readData[0];
                readdata = readData[1];
                dataoffset += chrs + 1;
            break;
            case 'b':
                typeconvert = function (x) {return parseInt(x, 10) !== 0;};
                readData = read_until(data, dataoffset, ';');
                chrs = readData[0];
                readdata = readData[1];
                dataoffset += chrs + 1;
            break;
            case 'd':
                typeconvert = function (x) {return parseFloat(x);};
                readData = read_until(data, dataoffset, ';');
                chrs = readData[0];
                readdata = readData[1];
                dataoffset += chrs + 1;
            break;
            case 'N':
                readdata = null;
            break;
            case 's':
                ccount = read_until(data, dataoffset, ':');
                chrs = ccount[0];
                stringlength = ccount[1];
                dataoffset += chrs + 2;

                readData = read_chrs(data, dataoffset+1, parseInt(stringlength, 10));
                chrs = readData[0];
                readdata = readData[1];
                dataoffset += chrs + 2;
                if (chrs != parseInt(stringlength, 10) && chrs != readdata.length){
                    error('SyntaxError', 'String length mismatch');
                }

                // Length was calculated on an utf-8 encoded string
                // so wait with decoding
                readdata = clu.func.FW.crypto.utf8_decode(readdata);
            break;
            case 'D':
                ccount = read_until(data, dataoffset, ':');
                chrs = ccount[0];
                stringlength = ccount[1];
                dataoffset += chrs + 2;

                readData = read_chrs(data, dataoffset+1, parseInt(stringlength, 10));
                chrs = readData[0];
                readdata = readData[1];
                dataoffset += chrs + 2;
                if (chrs != parseInt(stringlength, 10) && chrs != readdata.length){
                    error('SyntaxError', 'Date length mismatch');
                }
                if (readdata.length != 'yyyy-MM-ddTHH:mm:ss.SSSZ'.length){
                    error('SyntaxError', 'Unexpected date length');
                }

                readdata = clu.func.FW.datetime.parseUTC_ISO8601({sStringDate: readdata, sFormat: 'yyyy-MM-ddTHH:mm:ss.SSSZ'});
            break;
            case 'a':
            case 'o':
                readdata = {};
                if (dtype == 'a')
                {
                    readdata = new Array();
                }

                keyandchrs = read_until(data, dataoffset, ':');
                chrs = keyandchrs[0];
                keys = keyandchrs[1];
                dataoffset += chrs + 2;

                for (var i = 0; i < parseInt(keys, 10); i++){
                    var kprops = _unserialize(data, dataoffset);
                    var kchrs = kprops[1];
                    var key = kprops[2];
                    dataoffset += kchrs;

                    var vprops = _unserialize(data, dataoffset);
                    var vchrs = vprops[1];
                    var value = vprops[2];
                    dataoffset += vchrs;

                    readdata[key] = value;
                }

                dataoffset += 1;
            break;
            default:
                error('SyntaxError', 'Unknown / Unhandled data type(s): ' + dtype + '. Offset = ' + dataoffset);
            break;
        }
        return [dtype, dataoffset - offset, typeconvert(readdata)];
    };
    
    return _unserialize((data+''), 0)[2];
}


clu.func.FW.serializerengine = {};

clu.func.FW.serializerengine.objectToString = function(_P)
{
  var _L =
  {
    sFunctionName: 'clu.func.FW.serializerengine.objectToString',
    oaParDescr: [{id: 'oData'},
                 {id: 'sSerializerEngine', defVal: ''}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sReturnValue = '';
  _L.sSerializerEngine = ((_P.sSerializerEngine != null) ? _P.sSerializerEngine : '').toLowerCase();
  
  switch (_L.sSerializerEngine)
  {
    case 'json':
      _L.sReturnValue = JSON.stringify(_P.oData);
      break;
    
    case 'fw':
    default:
      _L.sReturnValue = clu.func.FW.serialization.serialize(_P.oData);
      break;
  }
  
  return _L.sReturnValue;
}

clu.func.FW.serializerengine.stringToObject = function(_P)
{
  var _L =
  {
    sFunctionName: 'clu.proc.IL.Intrastat.func.stringToObject',
    oaParDescr: [{id: 'sString'},
                 {id: 'sSerializerEngine', defVal: ''}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oReturnValue = null;
  _L.sSerializerEngine = ((_P.sSerializerEngine != null) ? _P.sSerializerEngine : '').toLowerCase();
  
  switch (_L.sSerializerEngine)
  {
    case 'json':
      _L.oReturnValue = JSON.parse(_P.sString);
      break;
    
    case 'fw':
    default:
      _L.oReturnValue = clu.func.FW.serialization.unserialize(_P.sString);
      break;
  }
  
  return _L.oReturnValue;
}


// --------------------------------------------------------------------------
// RICHIEDE:
// - Framework/func/FW_Func_String.js
// --------------------------------------------------------------------------
clu.func.FW.record = {};
clu.func.FW.record.cnst = {};
clu.func.FW.record.cnst.FILTERS__VALUE__NONE = '@NONE@';

// utilizzata nelle funzioni proxy.getRecord per specificare filtri aggiuntivi non
// presenti sulla tabella di base (es: custom column su tabelle standard NetSuite)
clu.func.FW.record.prepareAdditionalFilters = function(_P) {
  var _L = {};
  _L.oaParDescr = [{id: 'oaAdditionalFilters'}, // array di Object ognuno dei quali composto da:
                                                //       .sIdColumn (OBBLIGATORIO) = id colonna della tabella a cui e' collegato il filtro
                                                //       .oValue (OBBLIGATORIO) = valore da impostare sul filtro
                                                //       .sOperator (facoltativo) = operatore da utilizzare per il filtro; se non
                                                //                                  specificato (= undefined) viene utilizzato quello di
                                                //                                  default interno alla clu.func.FW.record.getRawRecords
                                                //       .sJoin (facoltativo) = campo di join da utilizzare per il filtro; se non
                                                //                              specificato (= undefined) viene utilizzato quello di
                                                //                              default interno alla clu.func.FW.record.getRawRecords
                                                //       .sFormula (facoltativo) = valore da settare come formula sul filtro
                   {id: 'oMapFiltersColumns_ORIGINAL'}, // hashtable originale per corrispondenza idFiltro -> idColonnaTabella
                   {id: 'oMapFiltersValues_ORIGINAL'}, // hashtable originale per corrispondenza idFiltro -> valore da impostare sul filtro
                   {id: 'oMapFiltersOperators_ORIGINAL', defVal: []}, // hashtable originale per corrispondenza idFiltro -> operatore (is, anyof, ...)
                   {id: 'oMapFiltersJoins_ORIGINAL', defVal: []}, // hashtable originale per corrispondenza idFiltro -> idTabellaJoin
                   {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                  ];

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.prepareAdditionalFilters',
                                sMsg: 'begin'
                                    + '; _P.oaAdditionalFilters = ' + clu.func.FW.debug.dumpProps({oObj: _P.oaAdditionalFilters})
                                    + '; _P.oMapFiltersColumns_ORIGINAL = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersColumns_ORIGINAL})
                                    + '; _P.oMapFiltersValues_ORIGINAL = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersValues_ORIGINAL})
                                    + '; _P.oMapFiltersOperators_ORIGINAL = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersOperators_ORIGINAL})
                                    + '; _P.oMapFiltersJoins_ORIGINAL = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersJoins_ORIGINAL})
                                    });

  _L.oMapFiltersColumns = _P.oMapFiltersColumns_ORIGINAL;
  _L.oMapFiltersValues = _P.oMapFiltersValues_ORIGINAL;
  _L.oMapFiltersOperators = _P.oMapFiltersOperators_ORIGINAL;
  _L.oMapFiltersJoins = _P.oMapFiltersJoins_ORIGINAL;
  _L.oMapFiltersFormulas = [];
  for (_L.iCount_AddFilters = 0; _L.iCount_AddFilters < _P.oaAdditionalFilters.length; _L.iCount_AddFilters++)
  {
    _L.sIdFiltro = 'oAddFilter_' + _L.iCount_AddFilters;
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: 'clu.func.FW.record.prepareAdditionalFilters',
                                  sMsg: 'adding new filter with ID = ' + _L.sIdFiltro});
    _L.oMapFiltersColumns[_L.sIdFiltro] = _P.oaAdditionalFilters[_L.iCount_AddFilters].sIdColumn;
    _L.oMapFiltersValues[_L.sIdFiltro] = _P.oaAdditionalFilters[_L.iCount_AddFilters].oValue;
    if (typeof _P.oaAdditionalFilters[_L.iCount_AddFilters].sOperator != 'undefined')
    {
      _L.oMapFiltersOperators[_L.sIdFiltro] = _P.oaAdditionalFilters[_L.iCount_AddFilters].sOperator;
    }
    if (typeof _P.oaAdditionalFilters[_L.iCount_AddFilters].sJoin != 'undefined')
    {
      _L.oMapFiltersJoins[_L.sIdFiltro] = _P.oaAdditionalFilters[_L.iCount_AddFilters].sJoin;
    }
    if (typeof _P.oaAdditionalFilters[_L.iCount_AddFilters].sFormula != 'undefined')
    {
      _L.oMapFiltersFormulas[_L.sIdFiltro] = _P.oaAdditionalFilters[_L.iCount_AddFilters].sFormula;
    }
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.prepareAdditionalFilters',
                                sMsg: 'end'});

  // NOTA: la parentesi graffa aperta dopo il return non deve essere
  //       messa a capo, altrimenti viene generato un errore di sintassi
  return {
    oMapFiltersColumns: _L.oMapFiltersColumns,
    oMapFiltersValues: _L.oMapFiltersValues,
    oMapFiltersOperators: _L.oMapFiltersOperators,
    oMapFiltersJoins: _L.oMapFiltersJoins,
    oMapFiltersFormulas: _L.oMapFiltersFormulas
  };
}

// NOTA: le chiavi presenti in _P.oMapFiltersColumns devono esistere tutte in _P.oMapFiltersValues
// (anche se con valore null, che specifica che non devono essere considerati), altrimenti
// viene lanciata eccezione
clu.func.FW.record.buildFilters = function(_P) {
  var _L = {};
  _L.oaParDescr = [{id: 'oMapFiltersColumns'}, // mappa in cui ogni elemento e':
                                               //    - chiave: id filtro passato da parametro
                                               //    - valore: id colonna a cui e' associato il filtro (chiave)
                                               // es: 'nIdRigaMarginalita' -> 'custrecXXX'
                   {id: 'oMapFiltersValues'}, // mappa in cui ogni elemento e':
                                              //    - chiave: id filtro
                                              //    - valore: valore filtro (se vale null, il filtro non verra' inserito)
                                              // es: 'nIdRigaMarginalita' -> new Array(37, 45, 109)
                   {id: 'oMapFiltersOperators', defVal: []}, // mappa in cui ogni elemento e':
                                                             //    - chiave: id filtro
                                                             //    - valore: operatore filtro
                                                             // es: 'nIdRigaMarginalita' -> 'anyof'
                   {id: 'oMapFiltersJoins', defVal: []}, // mappa in cui ogni elemento e':
                                                         //    - chiave: id filtro
                                                         //    - valore: tabella di join
                                                         // es: 'nIdRigaMarginalita' -> 'customrecordXXX'
                   {id: 'oMapFiltersFormulas', defVal: []}, // mappa in cui ogni elemento e':
                                                            //    - chiave: id filtro
                                                            //    - valore: formula da settare sul filtro
                                                            // es: 'nIdRigaMarginalita' -> '{enddate}-(ADD_MONTHS({startdate}, 1)-1)'
                   {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.buildFilters',
                                sMsg: 'begin'
                                    + '; _P.oMapFiltersColumns = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersColumns})
                                    + '; _P.oMapFiltersValues = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersValues})
                                    + '; _P.oMapFiltersOperators = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersOperators})
                                    + '; _P.oMapFiltersJoins = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersJoins})
                                    + '; _P.oMapFiltersFormulas = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersFormulas})
                                    });

  _L.oaFiltersToReturn = [];

  for (_L.sIdFiltro in _P.oMapFiltersColumns)
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: 'clu.func.FW.record.buildFilters',
                                  sMsg: 'going to process filter with id = ' + _L.sIdFiltro + ', associated to column with id = ' + _P.oMapFiltersColumns[_L.sIdFiltro]});
    if (typeof(_P.oMapFiltersValues[_L.sIdFiltro]) == 'undefined')
    {
      clu.func.FW.common.throwExc('clu.func.FW.record.buildFilters: chiave ' + _L.sIdFiltro
                                    + ' non specificata in _P.oMapFiltersValues (ma presente in _P.oMapFiltersColumns)');
    }

    if (_P.oMapFiltersValues[_L.sIdFiltro] === null && _P.oMapFiltersValues[_L.sIdFiltro] !== '' && _P.oMapFiltersValues[_L.sIdFiltro] !== 0)
    {
      // il filtro non deve essere utilizzato
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: 'clu.func.FW.record.buildFilters',
                                    sMsg: 'filter with id = ' + _L.sIdFiltro + ' shouldn\'t be used'});
    }
    else
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: 'clu.func.FW.record.buildFilters',
                                    sMsg: 'filter with id = ' + _L.sIdFiltro + ' is used: going to set filter parameters'});
      // Recupera la tabella di join da usare nel filtro
      _L.sJoin = null;
      if (typeof(_P.oMapFiltersJoins[_L.sIdFiltro]) != 'undefined')
      {
        _L.sJoin = _P.oMapFiltersJoins[_L.sIdFiltro];
      }
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: 'clu.func.FW.record.buildFilters',
                                    sMsg: 'filter with id = ' + _L.sIdFiltro + ': _L.sJoin = ' + _L.sJoin});

      _L.sOperator = 'is';
      if (typeof(_P.oMapFiltersOperators[_L.sIdFiltro]) != 'undefined')
      {
        _L.sOperator = _P.oMapFiltersOperators[_L.sIdFiltro];
      }
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: 'clu.func.FW.record.buildFilters',
                                    sMsg: 'filter with id = ' + _L.sIdFiltro + ': _L.sOperator = ' + _L.sOperator});
      // nlapiLogExecution('DEBUG',
      //                   'creo filtro',
      //                   'id = ' + _L.sIdFiltro
      //                         + ', colonna = ' + _P.oMapFiltersColumns[_L.sIdFiltro]
      //                         + ', valore = ' + _P.oMapFiltersValues[_L.sIdFiltro]);
      // per l'operatore is, se il valore del filtro e' un array, cambio l'operatore in anyof
      if (clu.func.FW.array.isArray(_P.oMapFiltersValues[_L.sIdFiltro])
          && _L.sOperator == 'is')
      {
        _L.sOperator = 'anyof';
      }
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: 'clu.func.FW.record.buildFilters',
                                    sMsg: 'filter with id = ' + _L.sIdFiltro + ': _L.sOperator (definitive) = ' + _L.sOperator});
      // per l'operatore within, il valore dev'essere un array di due elementi string, indicanti le due date limite di estrazione
      if (_L.sOperator == 'within')
      {
        if (!clu.func.FW.array.isArray(_P.oMapFiltersValues[_L.sIdFiltro]))
        {
          clu.func.FW.common.throwExc('clu.func.FW.record.buildFilters: per il filtro ' + _L.sIdFiltro
                                    + ' e\' specificato l\'operatore within, ma il valore non e\' compatibile (' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersValues[_L.sIdFiltro]}) + ')');
        }
        if (_P.oMapFiltersValues[_L.sIdFiltro].length != 2)
        {
          clu.func.FW.common.throwExc('clu.func.FW.record.buildFilters: per il filtro ' + _L.sIdFiltro
                                    + ' e\' specificato l\'operatore within, ma il valore non e\' compatibile (' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersValues[_L.sIdFiltro]}) + ')');
        }
      }
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: 'clu.func.FW.record.buildFilters',
                                    sMsg: 'filter with id = ' + _L.sIdFiltro + ': going to create nlobjFilter for value ('
                                          + typeof(_P.oMapFiltersValues[_L.sIdFiltro]) + ') = ' + _P.oMapFiltersValues[_L.sIdFiltro]});
      _L.oaFilters = [];
      // per l'operatore isnot, se il valore del filtro e' un array, devo splittarlo in vari filtri
      if (clu.func.FW.array.isArray(_P.oMapFiltersValues[_L.sIdFiltro])
          && _L.sOperator == 'isnot')
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: 'clu.func.FW.record.buildFilters',
                                      sMsg: 'filter with id = ' + _L.sIdFiltro + ': splitting filters for "isnot" operator'});
        _L.oaArrayValori = _P.oMapFiltersValues[_L.sIdFiltro];
        for (_L.iCount = 0; _L.iCount < _L.oaArrayValori.length; _L.iCount++)
        {
          _L.oaFilters.push(new nlobjSearchFilter(_P.oMapFiltersColumns[_L.sIdFiltro], _L.sJoin, _L.sOperator, _L.oaArrayValori[_L.iCount]));
        }
        // nlapiLogExecution('DEBUG',
        //                   'filtro creato',
        //                   'id = ' + _L.sIdFiltro);
      }
      // per l'operatore within, utilizzo il costruttore nlobjSearchFilter con il parametro value2
      else if (_L.sOperator == 'within')
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: 'clu.func.FW.record.buildFilters',
                                      sMsg: 'filter with id = ' + _L.sIdFiltro + ': setting up second value for operator "within"'});
        _L.oaFilters.push(new nlobjSearchFilter(_P.oMapFiltersColumns[_L.sIdFiltro], _L.sJoin, _L.sOperator, _P.oMapFiltersValues[_L.sIdFiltro][0], _P.oMapFiltersValues[_L.sIdFiltro][1]));
        // nlapiLogExecution('DEBUG',
        //                   'filtro creato',
        //                   'id = ' + _L.sIdFiltro);
      }
      else
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: 'clu.func.FW.record.buildFilters',
                                      sMsg: 'filter with id = ' + _L.sIdFiltro + ': adding basic filter'});
        _L.oaFilters.push(new nlobjSearchFilter(_P.oMapFiltersColumns[_L.sIdFiltro], _L.sJoin, _L.sOperator, _P.oMapFiltersValues[_L.sIdFiltro]));
        // nlapiLogExecution('DEBUG',
        //                   'filtro creato',
        //                   'id = ' + _L.sIdFiltro);
      }
      // -------------------------------------------------------------------
      if (typeof(_P.oMapFiltersFormulas[_L.sIdFiltro]) != 'undefined')
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: 'clu.func.FW.record.buildFilters',
                                      sMsg: 'filter with id = ' + _L.sIdFiltro + ': calling setFormula with value = ' + _P.oMapFiltersFormulas[_L.sIdFiltro]});
        for (_L.iCount = 0; _L.iCount < _L.oaFilters.length; _L.iCount++)
        {
          _L.oaFilters[_L.iCount].setFormula(_P.oMapFiltersFormulas[_L.sIdFiltro]);
        }
      }
      // -------------------------------------------------------------------
      _L.oaFiltersToReturn = _L.oaFiltersToReturn.concat(_L.oaFilters);
    }
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.buildFilters',
                                sMsg: 'end'
                                    + '; _L.oaFiltersToReturn = [' + _L.oaFiltersToReturn + ']'
                                    });

  return _L.oaFiltersToReturn;
}

clu.func.FW.record.getRawRecords = function(_P) {
  var _L =
  {
    sFunctionName: 'clu.func.FW.record.getRawRecords',
    oaParDescr: [{id: 'sIdTabella'},
                 {id: 'oMapFiltersColumns'}, // [vedi parametro oMapFiltersColumns di clu.func.FW.record.buildFilters]
                 {id: 'oMapFiltersValues'}, // [vedi parametro oMapFiltersValues di clu.func.FW.record.buildFilters]
                 {id: 'oMapFiltersOperators', defVal: []}, // [vedi parametro oMapFiltersOperators di clu.func.FW.record.buildFilters]
                 {id: 'oMapFiltersJoins', defVal: []}, // [vedi parametro oMapFiltersJoins di clu.func.FW.record.buildFilters]
                 {id: 'saIdColonneEstrazione', defVal: []},
                 {id: 'oMapIdColonneJoin', defVal: []}, // hashtable utile ad indicare, per le colonne specificate in
                                                        // _P.saIdColonneEstrazione, se devono essere utilizzate join
                 {id: 'oMapIdColonneAggregate', defVal: []}, // hashtable utile ad indicare, per le colonne specificate in
                                                             // _P.saIdColonneEstrazione, se devono essere utilizzate funzioni
                                                             // di aggregazione
                 {id: 'oMapIdColonneOrderBy', defVal: []},
                 {id: 'bEstraiAncheInactive', defVal: false},
                 {id: 'bForceAddCheck', defVal: false},
                 {id: 'sSavedSearchId', defVal: null},
                 {id: 'bSavedSearch_ResetFilters', defVal: false},
                 {id: 'bSavedSearch_ResetColumns', defVal: false},
                 {id: 'nMaxResults', defVal: null},
                 {id: 'oaAdditionalFilters', defVal: []}, // indica eventuali filtri aggiuntivi da aggiungere alla ricerca;
                                                          // utilizzato quando da un livello client si vogliono aggiungere filtri
                                                          // di ricerca su una tabella standard netsuite, ma su campi custom
                                                          // disponibili solo nel modulo chiamante;
                                                          // per definizione oggetto, vedi clu.func.FW.record.prepareAdditionalFilters
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: function() {
                                  return 'begin'
                                    + '; _P.sIdTabella = ' + _P.sIdTabella
                                    + '; _P.oMapFiltersColumns = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersColumns})
                                    + '; _P.oMapFiltersValues = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersValues})
                                    + '; _P.oMapFiltersOperators = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersOperators})
                                    + '; _P.oMapFiltersJoins = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapFiltersJoins})
                                    + '; _P.saIdColonneEstrazione = ' + clu.func.FW.debug.dumpProps({oObj: _P.saIdColonneEstrazione})
                                    + '; _P.oMapIdColonneJoin = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapIdColonneJoin})
                                    + '; _P.oMapIdColonneAggregate = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapIdColonneAggregate})
                                    + '; _P.oMapIdColonneOrderBy = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapIdColonneOrderBy})
                                    + '; _P.bEstraiAncheInactive = ' + (_P.bEstraiAncheInactive?'true':'false')
                                    + '; _P.bForceAddCheck = ' + (_P.bForceAddCheck?'true':'false')
                                    + '; _P.sSavedSearchId = ' + _P.sSavedSearchId
                                    + '; _P.bSavedSearch_ResetFilters = ' + (_P.bSavedSearch_ResetFilters?'true':'false')
                                    + '; _P.bSavedSearch_ResetColumns = ' + (_P.bSavedSearch_ResetColumns?'true':'false')
                                    + '; _P.nMaxResults = ' + _P.nMaxResults
                                    + '; _P.oaAdditionalFilters = ' + clu.func.FW.debug.dumpProps({oObj: _P.oaAdditionalFilters});
                                }});

  _L.oFinalFilters = clu.func.FW.record.prepareAdditionalFilters({oaAdditionalFilters: _P.oaAdditionalFilters,
                                                                  oMapFiltersColumns_ORIGINAL: _P.oMapFiltersColumns,
                                                                  oMapFiltersValues_ORIGINAL: _P.oMapFiltersValues,
                                                                  oMapFiltersOperators_ORIGINAL: _P.oMapFiltersOperators,
                                                                  oMapFiltersJoins_ORIGINAL: _P.oMapFiltersJoins,
                                                                  sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: function() {
                                  return '_L.oFinalFilters = ' + clu.func.FW.debug.dumpProps({oObj: _L.oFinalFilters});
                                }});

  _L.oaFilters = clu.func.FW.record.buildFilters({oMapFiltersColumns: _L.oFinalFilters.oMapFiltersColumns,
                                                  oMapFiltersValues: _L.oFinalFilters.oMapFiltersValues,
                                                  oMapFiltersOperators: _L.oFinalFilters.oMapFiltersOperators,
                                                  oMapFiltersJoins: _L.oFinalFilters.oMapFiltersJoins,
                                                  oMapFiltersFormulas: _L.oFinalFilters.oMapFiltersFormulas,
                                                  sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg:  function() {
                                  return '_L.oaFilters = ' + clu.func.FW.debug.dumpProps({oObj: _L.oaFilters});
                                }});

  _L.oaColumns = [];
  _L.oMapIdColumns = [];
  for (_L.iCount = 0; _L.iCount < _P.saIdColonneEstrazione.length; _L.iCount++)
  {
    _L.sJoin = null;
    if (typeof(_P.oMapIdColonneJoin[_P.saIdColonneEstrazione[_L.iCount]]) !== 'undefined')
    {
      _L.sJoin = _P.oMapIdColonneJoin[_P.saIdColonneEstrazione[_L.iCount]];
    }
    _L.sAggregateFunction = null;
    if (typeof(_P.oMapIdColonneAggregate[_P.saIdColonneEstrazione[_L.iCount]]) !== 'undefined')
    {
      _L.sAggregateFunction = _P.oMapIdColonneAggregate[_P.saIdColonneEstrazione[_L.iCount]];
    }
    _L.oColumn = new nlobjSearchColumn(_P.saIdColonneEstrazione[_L.iCount],
                                       _L.sJoin,
                                       _L.sAggregateFunction);
    if (typeof(_P.oMapIdColonneOrderBy[_P.saIdColonneEstrazione[_L.iCount]]) !== 'undefined')
    {
      _L.sOrderBy = ('' + _P.oMapIdColonneOrderBy[_P.saIdColonneEstrazione[_L.iCount]]).toUpperCase();
      if (_L.sOrderBy != 'ASC' && _L.sOrderBy != 'DESC')
      {
        clu.func.FW.common.throwExc(_L.sFunctionName + ': to a specified orderby column (' + _P.saIdColonneEstrazione[_L.iCount] + ') wasn\'t specified the ASC or DESC order');
      }
      _L.oColumn.setSort(_L.sOrderBy=='DESC');
    }
    _L.oMapIdColumns[_P.saIdColonneEstrazione[_L.iCount]] = _L.oColumn;
    _L.oaColumns.push(_L.oColumn);
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg:  function() {
                                  return '_L.oaColumns = ' + clu.func.FW.debug.dumpProps({oObj: _L.oaColumns})
                                }});

  for (_L.sMapKey in _P.oMapIdColonneJoin)
  {
    if (typeof(_L.oMapIdColumns[_L.sMapKey]) === 'undefined')
    {
      clu.func.FW.common.throwExc(_L.sFunctionName + ': a specified join column (' + _L.sMapKey + ') was not added to results columns');
    }
  }

  for (_L.sMapKey in _P.oMapIdColonneAggregate)
  {
    if (typeof(_L.oMapIdColumns[_L.sMapKey]) === 'undefined')
    {
      clu.func.FW.common.throwExc(_L.sFunctionName + ': a specified aggregate column (' + _L.sMapKey + ') was not added to results columns');
    }
  }

  for (_L.sMapKey in _P.oMapIdColonneOrderBy)
  {
    if (typeof(_L.oMapIdColumns[_L.sMapKey]) === 'undefined')
    {
      clu.func.FW.common.throwExc(_L.sFunctionName + ': a specified orderby column (' + _L.sMapKey + ') was not added to results columns');
    }
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'going to call safeSearchRecord'
                                    + '; _P.sIdTabella = ' + _P.sIdTabella
                                    + '; _P.sSavedSearchId = ' + _P.sSavedSearchId
                                    + '; _P.bSavedSearch_ResetFilters = ' + _P.bSavedSearch_ResetFilters
                                    + '; _P.bSavedSearch_ResetColumns = ' + _P.bSavedSearch_ResetColumns
                                    + '; _L.oaFilters = ' + _L.oaFilters
                                    + '; _L.oaColumns = ' + _L.oaColumns
                                    + '; _P.bForceAddCheck = ' + (_P.bForceAddCheck?'true':'false')
                                    + '; _P.bEstraiAncheInactive = ' + (_P.bEstraiAncheInactive?'true':'false')
                                    + '; _P.nMaxResults = ' + _P.nMaxResults});

  _L.oaRecords = clu.func.FW.record.safeSearchRecord(_P.sIdTabella,
                                                     _P.sSavedSearchId,
                                                     _L.oaFilters,
                                                     _L.oaColumns,
                                                     _P.bForceAddCheck,
                                                     _P.bEstraiAncheInactive,
                                                     _P.sVerboseDebug_UIDCaller,
                                                     _P.nMaxResults,
                                                     _P.bSavedSearch_ResetFilters,
                                                     _P.bSavedSearch_ResetColumns);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'end'
                                    + '; _L.oaRecords.length = ' + _L.oaRecords.length});

  return _L.oaRecords;
}

clu.func.FW.record.safeSearchRecord = function(p_sRecType,
                                               p_sSearchId,
                                               p_oaFilters,
                                               p_oaColumns,
                                               p_bForceAddCheck,
                                               p_bEstraiAncheInactive,
                                               p_sVerboseDebug_UIDCaller,
                                               p_nMaxResults,
                                               p_bSavedSearch_ResetFilters,
                                               p_bSavedSearch_ResetColumns) {
  if (!p_sVerboseDebug_UIDCaller)
    p_sVerboseDebug_UIDCaller = clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG;
  if (!p_nMaxResults)
    p_nMaxResults = 0;
  clu.func.FW.verbosedebug.log({sUIDCaller: p_sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.safeSearchRecord',
                                sMsg: 'begin'
                                    + '; p_sRecType = ' + p_sRecType
                                    + '; p_sSearchId = ' + p_sSearchId
                                    + '; p_oaFilters = ' + p_oaFilters
                                    + '; p_oaColumns = ' + p_oaColumns
                                    + '; p_bForceAddCheck = ' + p_bForceAddCheck
                                    + '; p_bEstraiAncheInactive = ' + p_bEstraiAncheInactive
                                    + '; p_nMaxResults = ' + p_nMaxResults
                                    + '; p_bSavedSearch_ResetFilters = ' + p_bSavedSearch_ResetFilters
                                    + '; p_bSavedSearch_ResetColumns = ' + p_bSavedSearch_ResetColumns
                                    });

  var oCurrRecord;
  var oCurrFilter;
  var oCurrCol;
  var iRecordCount
  var iFilterCount;
  var iColCount;
  var bAddCurrRecord;
  var bFound;

  var oaFilters = p_oaFilters;
  var oaColumns = p_oaColumns;

  if (!p_bEstraiAncheInactive
      && p_sRecType != 'transaction'
      && p_sRecType != 'vendorbill'
      && p_sRecType != 'estimate'
      && p_sRecType != 'salesorder'
      && p_sRecType != 'custinvc'
      && p_sRecType != 'customerpayment'
      && p_sRecType != 'nexus'
      && p_sRecType != 'journalentry')
  {
    // filtro solo i record non Inactive
    //oaColumns.push(new nlobjSearchColumn('isinactive'));
    oaFilters.push(new nlobjSearchFilter('isinactive', null, 'is', clu.cnst.checkbox.unchecked));
  }

  if (p_bForceAddCheck && oaFilters != null && oaColumns != null)
  {
    // aggiungo i filtri alle colonne da estrarre per poterle verificare dopo
    for (iFilterCount = 0; iFilterCount < oaFilters.length; iFilterCount++)
    {
      oCurrFilter = oaFilters[iFilterCount];
      bFound = false;
      for (iColCount = 0; iColCount < oaColumns.length; iColCount++)
      {
        oCurrCol = oaColumns[iColCount];
        if (oCurrFilter.getName() == oCurrCol.getName())
        {
          bFound = true;
          break;
        }
      }
      if (!bFound)
      {
        // se non esiste ancora una colonna con lo stesso nome del filtro corrente,
        // lo aggiungo alle colonne per la ricerca
        oaColumns.push(new nlobjSearchColumn(oCurrFilter.getName()));
      }
    }
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: p_sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.safeSearchRecord',
                                sMsg: 'going to call nlapiSearchRecord'
                                    + ': p_sRecType = ' + p_sRecType
                                    + '; p_sSearchId = ' + p_sSearchId
                                    + '; p_bSavedSearch_ResetFilters = ' + p_bSavedSearch_ResetFilters
                                    + '; p_bSavedSearch_ResetColumns = ' + p_bSavedSearch_ResetColumns
                                    + '; oaFilters = ' + clu.func.FW.debug.dumpProps({oObj: oaFilters})
                                    + '; oaColumns = ' + clu.func.FW.debug.dumpProps({oObj: oaColumns})});
// for (var idxFlt = 0; idxFlt < oaFilters.length; idxFlt++)
// {
//   nlapiLogExecution('DEBUG', 'Filtro', 'field: ' + oaFilters[idxFlt].getName() + ', operator: ' + oaFilters[idxFlt].getOperator());
// }

  // ---------------------------------------------------------
  // carico coggetto nlobjSearch
  // ---------------------------------------------------------
  var oSearch = null;
  if (p_sSearchId != null)
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: p_sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: 'clu.func.FW.record.safeSearchRecord',
                                  sMsg: 'loading saved search'});
    oSearch = nlapiLoadSearch(p_sRecType, p_sSearchId);
    if (p_bSavedSearch_ResetFilters)
    {
      oSearch.setFilters(null);
    }
    oSearch.addFilters(oaFilters);
    if (p_bSavedSearch_ResetColumns)
    {
      oSearch.setColumns(null);
    }
    oSearch.addColumns(oaColumns);
  }
  else
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: p_sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: 'clu.func.FW.record.safeSearchRecord',
                                  sMsg: 'creating runtime search'});
    oSearch = nlapiCreateSearch(p_sRecType, oaFilters, oaColumns);
  }

  // ---------------------------------------------------------
  // le ricerce restituiscono max 1000 record per volta: devo
  // gestire la paginazione
  // ---------------------------------------------------------
  var oaResult = [];
  var oaTmpResults = [];
  var oResultSet = oSearch.runSearch();
  var nTotPagineEstratte = 0;
  do
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: p_sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: 'clu.func.FW.record.safeSearchRecord',
                                  sMsg: 'extracting results page #' + (nTotPagineEstratte+1)});
    var nNextStop = (nTotPagineEstratte + 1) * 1000;
    if (p_nMaxResults > 0)
    {
      if (nNextStop > p_nMaxResults)
      {
        nNextStop = p_nMaxResults;
      }
    }
    oaTmpResults = oResultSet.getResults(nTotPagineEstratte * 1000,
                                         nNextStop);
    if (oaTmpResults == null)
    {
      oaTmpResults = [];
    }
    oaResult = oaResult.concat(oaTmpResults);
    nTotPagineEstratte++;
    if (p_nMaxResults > 0
        && oaResult.length >= p_nMaxResults)
    {
      break;
    }
  }
  while (oaTmpResults.length >= 1000);

  // ---------------------------------------------------------
  // creo l'oggetto finale da restituire
  // ---------------------------------------------------------
  //var oaResult = nlapiSearchRecord(p_sRecType, p_sSearchId, oaFilters, oaColumns);
  var oaResultToReturn = oaResult;

  // ---------------------------------------------------------
  // se richiesto, eseguo la verifica aggiuntiva dei filtri
  // sui risultati estratti
  // ---------------------------------------------------------
  if (p_bForceAddCheck && oaResult != null)
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: p_sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: 'clu.func.FW.record.safeSearchRecord',
                                  sMsg: 'going to execute additional check'});
    oaResultToReturn = [];
    for (iRecordCount = 0; iRecordCount < oaResult.length; iRecordCount++)
    {
      oCurrRecord = oaResult[iRecordCount];
      bAddCurrRecord = true;
      for (iFilterCount = 0; iFilterCount < oaFilters.length; iFilterCount++)
      {
        oCurrFilter = oaFilters[iFilterCount];
        if (oCurrFilter.getOperator() == 'is')
        {
          if (oCurrFilter.values[0] != oCurrRecord.getValue(oCurrFilter.getName()))
          {
            bAddCurrRecord = false;
            break;
          }
        }
      }
      if (bAddCurrRecord)
      {
        oaResultToReturn.push(oCurrRecord);
      }
    }
  }

  if (oaResultToReturn === null)
    oaResultToReturn = [];

  clu.func.FW.verbosedebug.log({sUIDCaller: p_sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.safeSearchRecord',
                                sMsg: 'end'
                                    + '; oaResultToReturn.length = ' + oaResultToReturn.length});

  return oaResultToReturn;
}

// tenta di estrarre tutti i campi di un custom record
// return hashtable composta da:
//    - chiave = id campo (es: 'custrecord324')
//    - valore = object composto da:
//          . label = label del campo
//          . type = type del campo
clu.func.FW.record.getAllFields = function(p_sRecType) {
  //var oaResult = nlapiSearchGlobal(p_sRecType);
  var oaResult = nlapiSearchRecord(p_sRecType);
  if (!oaResult)
  {
    oaResult = [];
  }
  var nRecId;
  if (oaResult.length <= 0)
  {
    var oRec = nlapiCreateRecord(p_sRecType);
    oRec.setFieldValue('isinactive', clu.cnst.checkbox.checked);
    nRecId = nlapiSubmitRecord(oRec, false, true);
  }
  else
  {
    nRecId = oaResult[0].getId();
  }
  var oRecord = nlapiLoadRecord(p_sRecType, nRecId);
  var saAllFieldsId = oRecord.getAllFields();
  var oaFields = [];
  var oField;
  var iCount;
  //var bFieldXtracted;
  var oFieldDescr;
  for (iCount = 0; iCount < saAllFieldsId.length; iCount++)
  {
    oField = oRecord.getField(saAllFieldsId[iCount]);
    oFieldDescr = {};
    oFieldDescr.type = oField.getType();
    oFieldDescr.label = oField.getLabel();

    // se non ha nessuna label associata, metto l'id stesso come label
    if (clu.func.FW.string.isEmptyString(oFieldDescr.label))
      oFieldDescr.label = saAllFieldsId[iCount];

    oaFields[saAllFieldsId[iCount]] = oFieldDescr;
  }
  return oaFields;
}

// crea un nuovo record con i parametri specificati
// restituisce l'id del record creato
clu.func.FW.record.newRecord = function(_P) {
  var _L = {};
  _L.oaParDescr = [{id: 'sIdTabella'},
                   {id: 'oMapParamsColumns'},
                   {id: 'oMapParamsValues'},
                   {id: 'oMapParamsTexts', defVal: {}}, // hashtable che indica le colonne per le quali usare nlobjRecord.setFieldText(s) anziche' nlobjRecord.setFieldValue(s)
                                                        // - chiave = id colonna dichiarata in oMapParamsColumns
                                                        // - valore (boolean) = true indica di usare nlobjRecord.setFieldText(s);
                                                        //                      false o undefined indica di usare nlobjRecord.setFieldValue(s);
                   {id: 'oaAdditionalValues', defVal: []}, // array di Object ognuno dei quali composto da:
                                                           //       .sIdColumn (OBBLIGATORIO) = id colonna della tabella in cui inserrire il valore
                                                           //       .oValue (OBBLIGATORIO) = valore da inserire nella colonna
                   {id: 'oMapSublists', defVal: []}, // hashtable che mette in relazione le sublist con i valori da inserire in esse, cosi' composta:
                                                     // - chiave = id sublist
                                                     // - valore = array di Object in cui ogni elemento individua una linea della sublist, ed e' composto da:
                                                     //            .oMapValues = hashtable con i valori da inserire, in cui:
                                                     //                          - chiave = id della colonna nella sublist
                                                     //                          - valore = valore da inserire nella colonna
                   {id: 'bIgnoreMandatoryFields', defVal: false}, // passata come parametro alla nlapiSubmitRecord
                   {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.newRecord',
                                sMsg: 'begin'
                                    + '; CURRENT TIMESTAMP = ' + new Date()
                                    + '; _P.sIdTabella = ' + _P.sIdTabella
                                    });

  _L.oNewRec = nlapiCreateRecord(_P.sIdTabella);

  // ---------------------------------
  // colonne base
  // ---------------------------------
  for (_L.sIdParam in _P.oMapParamsColumns)
  {
    if (typeof(_P.oMapParamsValues[_L.sIdParam]) == 'undefined')
    {
      // la colonna non deve essere utilizzata
    }
    else if (_P.oMapParamsValues[_L.sIdParam] === null && _P.oMapParamsValues[_L.sIdParam] !== '' && _P.oMapParamsValues[_L.sIdParam] !== 0)
    {
      // la colonna non deve essere utilizzata
    }
    else
    {
      // Determina se usare nlobjRecord.setFieldText(s) anziche' nlobjRecord.setFieldValue(s)
      _L.bIsTextValue = false;
      if (typeof(_P.oMapParamsTexts[_L.sIdParam]) != 'undefined')
      {
        _L.bIsTextValue = _P.oMapParamsTexts[_L.sIdParam];
      }

      if (clu.func.FW.array.isArray(_P.oMapParamsValues[_L.sIdParam]))
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: 'clu.func.FW.record.newRecord',
                                      sMsg: 'calling setFieldValues for MULTISELECT field id = ' + _P.oMapParamsColumns[_L.sIdParam] + ', value = ' + _P.oMapParamsValues[_L.sIdParam]});
        if (_L.bIsTextValue)
        {
          _L.oNewRec.setFieldTexts(_P.oMapParamsColumns[_L.sIdParam], _P.oMapParamsValues[_L.sIdParam]);
        }
        else
        {
          _L.oNewRec.setFieldValues(_P.oMapParamsColumns[_L.sIdParam], _P.oMapParamsValues[_L.sIdParam]);
        }
      }
      else
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: 'clu.func.FW.record.newRecord',
                                      sMsg: 'calling setFieldValue for other type field id = ' + _P.oMapParamsColumns[_L.sIdParam]});
        if (_L.bIsTextValue)
        {
          _L.oNewRec.setFieldText(_P.oMapParamsColumns[_L.sIdParam], _P.oMapParamsValues[_L.sIdParam]);
        }
        else
        {
          _L.oNewRec.setFieldValue(_P.oMapParamsColumns[_L.sIdParam], _P.oMapParamsValues[_L.sIdParam]);
        }
      }
    }
  }

  // ---------------------------------
  // colonne aggiuntive
  // ---------------------------------
  for (_L.iCount = 0; _L.iCount < _P.oaAdditionalValues.length; _L.iCount++)
  {
    if (clu.func.FW.array.isArray(_P.oaAdditionalValues[_L.iCount].oValue))
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: 'clu.func.FW.record.newRecord',
                                    sMsg: 'calling setFieldValues for MULTISELECT field id = ' + _P.oaAdditionalValues[_L.iCount].sIdColumn + ', value = ' + _P.oaAdditionalValues[_L.iCount].oValue});
      _L.oNewRec.setFieldValues(_P.oaAdditionalValues[_L.iCount].sIdColumn, _P.oaAdditionalValues[_L.iCount].oValue);
    }
    else
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: 'clu.func.FW.record.newRecord',
                                    sMsg: 'calling setFieldValue for other type field id = ' + _P.oaAdditionalValues[_L.iCount].sIdColumn});
      _L.oNewRec.setFieldValue(_P.oaAdditionalValues[_L.iCount].sIdColumn, _P.oaAdditionalValues[_L.iCount].oValue);
    }
  }

  // ---------------------------------
  // sublist
  // ---------------------------------
  for (_L.sIdSublist in _P.oMapSublists)
  {
    _L.oaLines = _P.oMapSublists[_L.sIdSublist];
    for (_L.iCount = 0; _L.iCount < _L.oaLines.length; _L.iCount++)
    {
      _L.oMapCurrentLineValues = _L.oaLines[_L.iCount].oMapValues;
      if (!_L.oMapCurrentLineValues)
      {
        // oMapValues e' obbligatorio
        clu.func.FW.common.throwExc('clu.func.FW.record.newRecord: oMapValues non specificata per sublist ' + _L.sIdSublist);
      }

      // proseguo con inserimento linea nella sublist
      for (_L.sIdColumn in _L.oMapCurrentLineValues)
      {
        _L.oNewRec.setLineItemValue(_L.sIdSublist,
                                    _L.sIdColumn,
                                    (_L.iCount+1),
                                    _L.oMapCurrentLineValues[_L.sIdColumn]);
      }
    }
  }

  _L.nIdRecord = nlapiSubmitRecord(_L.oNewRec, false, _P.bIgnoreMandatoryFields);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.record.newRecord',
                                sMsg: 'End'
                                    + '; CURRENT TIMESTAMP = ' + new Date()
                                    + '; _P.sIdTabella = ' + _P.sIdTabella
                                    });

  return _L.nIdRecord;
}

// aggiorna il record con i parametri specificati
// restituisce l'id del record aggiornato
clu.func.FW.record.updateRecord = function(_P) {
  var _L = {
    sFunctionName: 'clu.func.FW.record.updateRecord',
    oaParDescr: [{id: 'sIdTabella'},
                 {id: 'nIdRecord'},
                 {id: 'oRecord', defVal: null}, // se e' specificato _P.oRecord, il valore di _P.nIdRecord non viene considerato
                 {id: 'oMapParamsColumns'},
                 {id: 'oMapParamsValues'},
                 {id: 'oMapParamsTexts', defVal: {}}, // hashtable che indica le colonne per le quali usare nlobjRecord.setFieldText(s) anziche' nlobjRecord.setFieldValue(s)
                                                      // - chiave = id colonna dichiarata in oMapParamsColumns
                                                      // - valore (boolean) = true indica di usare nlobjRecord.setFieldText(s);
                                                      //                      false o undefined indica di usare nlobjRecord.setFieldValue(s);
                 {id: 'oaAdditionalValues', defVal: []}, // array di Object ognuno dei quali composto da:
                                                         //       .sIdColumn (OBBLIGATORIO) = id colonna della tabella in cui inserrire il valore
                                                         //       .oValue (OBBLIGATORIO) = valore da inserire nella colonna
                 {id: 'oMapSublists', defVal: {}}, // hashtable che mette in relazione le sublist con i valori da aggiornare / inserire in esse, cosi' composta:
                                                   // - chiave = id sublist
                                                   // - valore = array di Object in cui ogni elemento individua una linea della sublist, ed e' composto da:
                                                   //            .oMapFilters = hashtable con i valori necessari a capire se la linea e' da inserire o da aggiornare, cosi' composta:
                                                   //                           - chiave = id della colonna da usare come filtro
                                                   //                           - valore = valore da confrontare come filtro
                                                   //                           NOTA: se oMapFilters e' vuota o non definita, oppure nessuna linea nella sublist rispetta i filtri indicati,
                                                   //                                 la linea viene inserita; se invece esiste una linea che abbia i valori associati alle
                                                   //                                 colonne specificate, tale linea viene aggiornata
                                                   //            .oMapValues = hashtable con i valori da inserire / aggiornare, in cui:
                                                   //                          - chiave = id della colonna nella sublist
                                                   //                          - valore = valore da inserire nella colonna
                 {id: 'oMapSublists_ThrowExc_OnUpdFilterNotFound', defVal: {}}, // hashtable (strettamente collegata al parametro _P.oMapSublists) che indica in quali sublist devono
                                                   // essere esclusivamente individuate linee da aggiornare, come da filtri specificati nel membro .oMapFilters degli oggetti
                                                   // nell'hashtable _P.oMapSublists. Se per una data sublist viene specificato il valore true nell'hashtable
                                                   // _P.oMapSublists_ThrowExc_OnUpdFilterNotFound, e durante la ricerca di una linea da aggiornare il membro .oMapFilters e'
                                                   // specificato (e la sublist non e' specificata a true in _P.oMapSublists_Override) ma non permette di individuare alcuna linea,
                                                   // allora la funzione lancia eccezione.
                                                   // _P.oMapSublists_ThrowExc_OnUpdFilterNotFound e' composta da:
                                                   // - chiave = id sublist
                                                   // - valore = valore boolean che, se vale true, specifica che nella sublist (chiave) devono essere esclusivamente individuate
                                                   //            linee da aggiornare
                 {id: 'oMapSublists_Override', defVal: {}}, // hashtable che individua le sublist da cancellare e reinserire completamente:
                                                            // - chiave = id sublist
                                                            // - valore = valore boolean che, se vale true, determina la cancellazione degli elementi della sublist
                                                            //            (chiave) prima del re-inserimento; per una data sublist, se non e' presente la relativa
                                                            //            chiave in _P.oMapSublists_Override (o se vale false), la funzione tenta di fare update in
                                                            //            base ai filtri specificati nel parametro _P.oMapSublists
                 {id: 'bIgnoreMandatoryFields', defVal: false}, // passata come parametro alla nlapiSubmitRecord
                 {id: 'bSubmitRecord_EvenIfWasSpecified', defVal: false}, // se vale true, il record _P.oRecord viene committato su DB se e' stato specificato.
                                                            // Se vale false, il record viene committato solo se e' stato caricato all'interno di questa funzione
                                                            // tramite una chiamata a nlapiLoadRecord(_P.sIdTabella, _P.nIdRecord)
                 {id: 'bDisapplyAndReApply', defVal: false},
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: function() {
                                  return 'begin'
                                       + '; _P.sIdTabella = ' + _P.sIdTabella
                                       + '; _P.nIdRecord = ' + _P.nIdRecord
                                       + '; _P.oRecord = ' + _P.oRecord
                                       + '; _P.oMapParamsColumns = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapParamsColumns})
                                       + '; _P.oMapParamsValues = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapParamsValues})
                                       + '; _P.oaAdditionalValues = ' + clu.func.FW.debug.dumpProps({oObj: _P.oaAdditionalValues})
                                       + '; _P.oMapSublists = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapSublists})
                                       + '; _P.oMapSublists_ThrowExc_OnUpdFilterNotFound = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapSublists_ThrowExc_OnUpdFilterNotFound})
                                       + '; _P.oMapSublists_Override = ' + clu.func.FW.debug.dumpProps({oObj: _P.oMapSublists_Override})
                                       + '; _P.bIgnoreMandatoryFields = ' + (_P.bIgnoreMandatoryFields?'true':'false')
                                       + '; _P.bSubmitRecord_EvenIfWasSpecified = ' + (_P.bSubmitRecord_EvenIfWasSpecified?'true':'false');
                                }});

  _L.oRecToUpdate = _P.oRecord;
  if (_L.oRecToUpdate == null)
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName,
                                  sMsg: 'caricamento record da DB'});
    _L.oRecToUpdate = nlapiLoadRecord(_P.sIdTabella, _P.nIdRecord);
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'typeof(_L.oRecToUpdate) = ' + typeof(_L.oRecToUpdate)});

  // ---------------------------------
  // colonne base
  // ---------------------------------
  for (_L.sIdParam in _P.oMapParamsColumns)
  {
    if (typeof(_P.oMapParamsValues[_L.sIdParam]) == 'undefined')
    {
      // il filtro non deve essere utilizzato
    }
    else if (_P.oMapParamsValues[_L.sIdParam] === null && _P.oMapParamsValues[_L.sIdParam] !== '' && _P.oMapParamsValues[_L.sIdParam] !== 0)
    {
      // il filtro non deve essere utilizzato
    }
    else
    {
      // Determina se usare nlobjRecord.setFieldText(s) anziche' nlobjRecord.setFieldValue(s)
      _L.bIsTextValue = false;
      if (typeof(_P.oMapParamsTexts[_L.sIdParam]) != 'undefined')
      {
        _L.bIsTextValue = _P.oMapParamsTexts[_L.sIdParam];
      }

      if (clu.func.FW.array.isArray(_P.oMapParamsValues[_L.sIdParam]))
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: 'calling setFieldValues for MULTISELECT field id = ' + _P.oMapParamsColumns[_L.sIdParam] + ', value = ' + _P.oMapParamsValues[_L.sIdParam]});
        if (_L.bIsTextValue)
        {
          _L.oRecToUpdate.setFieldTexts(_P.oMapParamsColumns[_L.sIdParam], _P.oMapParamsValues[_L.sIdParam]);
        }
        else
        {
          _L.oRecToUpdate.setFieldValues(_P.oMapParamsColumns[_L.sIdParam], _P.oMapParamsValues[_L.sIdParam]);
        }
      }
      else
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: 'calling setFieldValue for other type field id = ' + _P.oMapParamsColumns[_L.sIdParam]});
        if (_L.bIsTextValue)
        {
          _L.oRecToUpdate.setFieldText(_P.oMapParamsColumns[_L.sIdParam], _P.oMapParamsValues[_L.sIdParam]);
        }
        else
        {
          _L.oRecToUpdate.setFieldValue(_P.oMapParamsColumns[_L.sIdParam], _P.oMapParamsValues[_L.sIdParam]);
        }
      }
    }
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'settati valori su colonne base da aggiornare'});

  // ---------------------------------
  // colonne aggiuntive
  // ---------------------------------
  for (_L.iCount = 0; _L.iCount < _P.oaAdditionalValues.length; _L.iCount++)
  {
    if (clu.func.FW.array.isArray(_P.oaAdditionalValues[_L.iCount].oValue))
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'calling setFieldValues for MULTISELECT field id = ' + _P.oaAdditionalValues[_L.iCount].sIdColumn} + ', value = ' + _P.oaAdditionalValues[_L.iCount].oValue);
      _L.oRecToUpdate.setFieldValues(_P.oaAdditionalValues[_L.iCount].sIdColumn, _P.oaAdditionalValues[_L.iCount].oValue);
    }
    else
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'calling setFieldValue for other type field id = ' + _P.oaAdditionalValues[_L.iCount].sIdColumn});
      _L.oRecToUpdate.setFieldValue(_P.oaAdditionalValues[_L.iCount].sIdColumn, _P.oaAdditionalValues[_L.iCount].oValue);
    }
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'settati valori su colonne aggiuntive da aggiornare'});

  // ---------------------------------
  // sublist
  // ---------------------------------
  for (_L.sIdSublist in _P.oMapSublists)
  {
    _L.oaLines = _P.oMapSublists[_L.sIdSublist];

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName,
                                  sMsg: 'sublist upd/ins - processing sublist "' + _L.sIdSublist + '"'});
    // -----------------------------------------------------------------------------------------------
    // se _L.bOverrideSublist e' true, elimino prima tutti gli elementi dalla sublist
    // -----------------------------------------------------------------------------------------------
    _L.bOverrideSublist = false;
    if (typeof(_P.oMapSublists_Override[_L.sIdSublist]) != 'undefined')
    {
      _L.bOverrideSublist = _P.oMapSublists_Override[_L.sIdSublist];
    }
    if (_L.bOverrideSublist)
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'sublist upd/ins - sublist will be overridden'});
      _L.nNumItems = _L.oRecToUpdate.getLineItemCount(_L.sIdSublist);
      for (_L.iCount_Item = 1; _L.iCount_Item <= _L.nNumItems; _L.iCount_Item++)
      {
        _L.oRecToUpdate.removeLineItem(_L.sIdSublist, 1);
      }
    }

    // -----------------------------------------------------------------------------------------------
    // scorro le linee da aggiornare / inserire
    // -----------------------------------------------------------------------------------------------
    for (_L.iCount_NewLines = 0; _L.iCount_NewLines < _L.oaLines.length; _L.iCount_NewLines++)
    {
      _L.oMapCurrentLineFilters = _L.oaLines[_L.iCount_NewLines].oMapFilters;
      if (!_L.oMapCurrentLineFilters)
      {
        // oMapFilters e' facoltativo
        _L.oMapCurrentLineFilters = [];
      }
      _L.oMapCurrentLineValues = _L.oaLines[_L.iCount_NewLines].oMapValues;
      if (!_L.oMapCurrentLineValues)
      {
        // oMapValues e' obbligatorio
        clu.func.FW.common.throwExc(_L.sFunctionName + ': oMapValues was not specified for sublist "' + _L.sIdSublist + '"');
      }

      _L.nLineItemCount = _L.oRecToUpdate.getLineItemCount(_L.sIdSublist);

      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: function() {
                                      return 'sublist upd/ins - line #' + _L.iCount_NewLines
                                           + '; _L.oMapCurrentLineFilters = ' + JSON.stringify(_L.oMapCurrentLineFilters)
                                           + '; _L.oMapCurrentLineValues = ' + JSON.stringify(_L.oMapCurrentLineValues)
                                           + '; _L.nLineItemCount = ' + _L.nLineItemCount;
                                    }});

      // -----------------------------------------------------------------------------------------------
      // inizializzo l'indice su cui andro' ad aggiungere la riga, come se fosse una nuova linea;
      // in seguito, se necessario, scorro tutte le linee presenti nella sublist per verificare
      // se esiste una linea da aggiornare; se la trovo, aggiorno _L.nIndexLineToUpdOrIns all'indice della
      // linea da aggiornare
      // -----------------------------------------------------------------------------------------------
      _L.nIndexLineToUpdOrIns = _L.nLineItemCount + 1;
      if (clu.func.FW.array.keyCount({oMap: _L.oMapCurrentLineFilters}) > 0
          && !_L.bOverrideSublist)
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: function() {
                                        return 'sublist upd/ins - line #' + _L.iCount_NewLines
                                             + '; looking for line to update';
                                      }});
        // -----------------------------------------------------------------------------------------------
        // se sono stati specificati filtri per la linea corrente, scorro tutte le linee
        // attuali della sublist e verifico se esiste la linea da aggiornare
        // -----------------------------------------------------------------------------------------------
        _L.bCurrentLineIsToUpdate = false;
        for (_L.iCount_OldLines = 1; _L.iCount_OldLines <= _L.nLineItemCount; _L.iCount_OldLines++)
        {
          _L.bCurrentLineIsToUpdate = true;

          for (_L.sIdFilterColumn_CurrentLine in _L.oMapCurrentLineFilters)
          {
            _L.oFilterValue_CurrentLine = _L.oMapCurrentLineFilters[_L.sIdFilterColumn_CurrentLine];
            _L.oActualValue_CurrentLine = _L.oRecToUpdate.getLineItemValue(_L.sIdSublist,
                                                                           _L.sIdFilterColumn_CurrentLine,
                                                                           _L.iCount_OldLines);
            if (_L.oActualValue_CurrentLine != _L.oFilterValue_CurrentLine)
            {
              // -----------------------------------------------------------------------------------------------
              // se il filtro sulla colonna corrente non e' rispettato, esco dal loop sui
              // filtri, indicando che la linea corrente non e' da aggiornare
              // -----------------------------------------------------------------------------------------------
              _L.bCurrentLineIsToUpdate = false;
              break;
            }
          }

          if (_L.bCurrentLineIsToUpdate)
          {
            // -----------------------------------------------------------------------------------------------
            // se la linea corrente e' da aggiornare, esco dal loop sull'attuale sublist
            // del record, dopo aver memorizzato l'indice della linea da aggiornare
            // -----------------------------------------------------------------------------------------------
            _L.nIndexLineToUpdOrIns = _L.iCount_OldLines;
            break;
          }
        }

        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: function() {
                                        return 'sublist upd/ins - line #' + _L.iCount_NewLines
                                             + '; finished looking for line to update'
                                             + '; _L.nIndexLineToUpdOrIns = ' + _L.nIndexLineToUpdOrIns;
                                      }});

        // -----------------------------------------------------------------------------------------------
        // se non ho trovato la linea da aggiornare ma per la sublist corrente e' richiesto l'update e
        // non l'inserimento, lancio eccezione
        // -----------------------------------------------------------------------------------------------
        if (!_L.bCurrentLineIsToUpdate
            && _P.oMapSublists_ThrowExc_OnUpdFilterNotFound[_L.sIdSublist])
        {
          _L.sExcMessage = _L.sFunctionName + ': no line to update was found in record "' + _L.oRecToUpdate.getRecordType() + '", ID = ' + _L.oRecToUpdate.getId() + ', sublist "' + _L.sIdSublist + '"'
                        + '. Filters used to extract line: ' + JSON.stringify(_L.oMapCurrentLineFilters);
          clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                        sTitle: _L.sFunctionName,
                                        sMsg: function() {
                                          return 'sublist upd/ins - line #' + _L.iCount_NewLines
                                               + '; throwing exception: ' + _L.sExcMessage;
                                        }});
          clu.func.FW.common.throwExc(_L.sExcMessage);
        }
      }

      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: function() {
                                      return 'sublist upd/ins - line #' + _L.iCount_NewLines
                                           + '; going to update / insert line'
                                           + '; _L.nLineItemCount = ' + _L.nLineItemCount
                                           + '; _L.nIndexLineToUpdOrIns = ' + _L.nIndexLineToUpdOrIns;
                                    }});
      // -----------------------------------------------------------------------------------------------
      // inserisco / aggiorno la linea corrente
      // -----------------------------------------------------------------------------------------------
      for (_L.sIdColumn in _L.oMapCurrentLineValues)
      {
        _L.oRecToUpdate.setLineItemValue(_L.sIdSublist,
                                         _L.sIdColumn,
                                         _L.nIndexLineToUpdOrIns,
                                         _L.oMapCurrentLineValues[_L.sIdColumn]);
      }
    }
  }


  if (_P.bDisapplyAndReApply){
    nlapiLogExecution('DEBUG','DELETE ME DefectRelTransactions','Going to de apply and reapply T options');
    var ApplyLineItemsCount = _L.oRecToUpdate.getLineItemCount('apply')

    for (var jj=1; jj <= ApplyLineItemsCount; jj++){

      var currApplyValue = _L.oRecToUpdate.getLineItemValue('apply','apply',jj);

      nlapiLogExecution('DEBUG','DELETE ME DefectRelTransactions','currApplyValue: ' + currApplyValue);

      if (currApplyValue == 'T'){
        nlapiLogExecution('DEBUG','DELETE ME DefectRelTransactions','Disapplying line: ' + jj);
        _L.oRecToUpdate.setLineItemValue('apply',
          'apply',
          jj,
          'F');

        nlapiLogExecution('DEBUG','DELETE ME DefectRelTransactions','Reapplying line: ' + jj);

        _L.oRecToUpdate.setLineItemValue('apply',
          'apply',
          jj,
          'T');
      }


    }
  }

  // -----------------------------------------------------------------------------------------------
  // se da parametro mi e' stato passato l'oggetto record gia' caricato, e
  // _P.bSubmitRecord_EvenIfWasSpecified vale false, NON eseguo submit
  // -----------------------------------------------------------------------------------------------
  _L.nIdRecord = _P.nIdRecord;
  if (_P.oRecord == null
      || _P.bSubmitRecord_EvenIfWasSpecified)
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName,
                                  sMsg: 'Eseguo la nlapiSubmitRecord'});

    _L.nIdRecord = nlapiSubmitRecord(_L.oRecToUpdate, false, _P.bIgnoreMandatoryFields);
  }

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'end'
                                    + '; _L.nIdRecord = ' + _L.nIdRecord});

  return _L.nIdRecord;
}

// dato un oggetto nlobjSearchResultset, lo converte in un'hastable in cui ogni
// elemento e' composto da:
// - chiave = id record
// - valore = nlobjSearchResult corrispondente alla chiave
clu.func.FW.record.searchResultSetToMap = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oaSearchResultSet'}];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oMapReturnValue = {};
  if (_P.oaSearchResultSet != null)
  {
    for (_L.iCount = 0; _L.iCount < _P.oaSearchResultSet.length; _L.iCount++)
    {
      _L.nIdRecord = clu.func.FW.number.safeParseInt(_P.oaSearchResultSet[_L.iCount].getId());
      if (typeof(_L.oMapReturnValue[_L.nIdRecord]) != 'undefined')
      {
        clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'clu.func.FW.record.searchResultSetToMap - Id record "__X__" gia\' esistente nella hashtable.',
                                                               sReplace_X: _L.nIdRecord}));
      }
      _L.oMapReturnValue[_L.nIdRecord] = _P.oaSearchResultSet[_L.iCount];
    }
  }

  return _L.oMapReturnValue;
}

// Dato un nlobjSearchResult, lo trasforma in un array associativo.
// Questa funzione e' stata creata per poter serializzare i risultati delle ricerche effettuare con la nlapiSearchRecord
// Parametri di ingresso:
//   .oSearchResult: record da convetire restituito da nlapiSearchRecord
// Restituisce:
//   .oaRetFields[key] = value: array associativo che contiene l'oggetto nlobjSearchResult convertito. Ogni elemento dell'array contiene i dati di un campo dell'oggetto nlobjSearchResult
//     key: nome del campo
//     value: contiene i dati del campo con la seguente struttura:
//       .sId: nome del campo
//       .sValue: valore del campo (nlapiSearchRecord.getValue())
//       .sText: text del campo (nlapiSearchRecord.getText())
clu.func.FW.record.searchResultToMap = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oSearchResult'}];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oMapRetFields = {};

  _L.oaSearchColumns = _P.oSearchResult.getAllColumns();
  for (_L.iCount = 0; _L.iCount < _L.oaSearchColumns.length; _L.iCount++)
  {
    _L.oColumn = _L.oaSearchColumns[_L.iCount];
    _L.sFieldName = _L.oColumn.getName();
    _L.oMapRetFields[_L.sFieldName] = {sId: _L.sFieldName,
                                       sValue: _P.oSearchResult.getValue(_L.oColumn),
                                       sText: _P.oSearchResult.getText(_L.oColumn)};
  }
  if (typeof(_L.oMapRetFields['internalid']) == 'undefined')
  {
    _L.oMapRetFields['internalid'] = {sId: 'internalid',
                                      sValue: _P.oSearchResult.getId(),
                                      sText: null};
  }

  return _L.oMapRetFields;
}

// dato un oggetto nlobjSearchResultset, lo converte in un array in cui ogni
// elemento e' un nlobjSearchResult convertito in hastable tramite la searchResultToMap
clu.func.FW.record.searchResultsetToArrayOfMaps = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oaSearchResultSet'}];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oRetArray = [];
  if (_P.oaSearchResultSet != null)
  {
    for (_L.iCount = 0; _L.iCount < _P.oaSearchResultSet.length; _L.iCount++)
    {
      _L.oRetArray.push(clu.func.FW.record.searchResultToMap({oSearchResult: _P.oaSearchResultSet[_L.iCount]}));
    }
  }

  return _L.oRetArray;
}

// dato un oggetto nlobjSearchResultset, lo converte in un'hastable in cui ogni
// elemento e' composto da:
// - chiave = id record
// - valore = nlobjSearchResult corrispondente alla chiave, convertito in hastable tramite la searchResultToMap
clu.func.FW.record.searchResultsetToMapOfMaps = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oaSearchResultSet'},
                   {id: 'bThrowExcIfFindDuplicates', defVal: true} // lancia eccezione se trova 2 volte lo stesso ID record estratto
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oRetMap = {};
  if (_P.oaSearchResultSet != null)
  {
    for (_L.iCount = 0; _L.iCount < _P.oaSearchResultSet.length; _L.iCount++)
    {
      _L.nIdRecord = clu.func.FW.number.safeParseInt(_P.oaSearchResultSet[_L.iCount].getId());
      if (typeof(_L.oRetMap[_L.nIdRecord]) != 'undefined')
      {
        if (_P.bThrowExcIfFindDuplicates)
        {
          clu.func.FW.common.throwExc('clu.func.FW.record.searchResultsetToMapOfMaps - Id record ' + _L.nIdRecord + ' gia\' esistente nella hashtable.');
        }
      }
      _L.oRetMap[_L.nIdRecord] = clu.func.FW.record.searchResultToMap({oSearchResult: _P.oaSearchResultSet[_L.iCount]});
    }
  }

  return _L.oRetMap;
}

// Dato un nlobjRecord, lo trasforma in un array associativo.
// Questa funzione e' stata creata per poter serializzare i risultati
// di un oggetto nlobjRecord (caricato ad esempio con nlapiLoadRecord).
// Parametri di ingresso:
//   .oRecord: record da convetire
// Restituisce:
//   .oaRetFields[key] = value: array associativo che contiene l'oggetto nlobjRecord convertito. Ogni elemento dell'array contiene i dati di un campo dell'oggetto nlobjRecord
//     key: nome del campo
//     value: contiene i dati del campo con la seguente struttura:
//       .sId: nome del campo
//       .sValue: valore del campo (nlobjRecord.getFieldValue())
//       .sText: text del campo (nlobjRecord.getFieldText())
clu.func.FW.record.recordToMap = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oRecord'}];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oaRetFields = [];

  _L.saIdFields = _P.oRecord.getAllFields();
  for (_L.iCount = 0; _L.iCount < _L.saIdFields.length; _L.iCount++)
  {
    _L.oaRetFields[_L.saIdFields[_L.iCount]] = {sId: _L.saIdFields[_L.iCount],
                                                sValue: _P.oRecord.getFieldValue(_L.saIdFields[_L.iCount]),
                                                sText: _P.oRecord.getFieldText(_L.saIdFields[_L.iCount])};
  }
  _L.oaRetFields['internalid'] = {sId: 'internalid',
                                  sValue: _P.oRecord.getId(),
                                  sText: null};

  return _L.oaRetFields;
}

// --------------------------------------------------------------------------
// verifica le differenze tra due record appartenenti alla stessa tabella,
// restituisce un array contenente gli id dei campi differenti
// --------------------------------------------------------------------------
clu.func.FW.record.getDifferentFields = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oRecord1'}, // oggetto nlobjRecord
                   {id: 'oRecord2'} // oggetto nlobjRecord
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.saIdAllFields = _P.oRecord1.getAllFields();
  _L.saIdDifferentFields = [];
  for (_L.iCount = 0; _L.iCount < _L.saIdAllFields.length; _L.iCount++)
  {
    _L.oValue1 = _P.oRecord1.getFieldValue(_L.saIdAllFields[_L.iCount]);
    _L.oValue2 = _P.oRecord2.getFieldValue(_L.saIdAllFields[_L.iCount]);
    if (_L.oValue1 != _L.oValue2)
    {
      _L.saIdDifferentFields.push(_L.saIdAllFields[_L.iCount]);
    }
  }

  return _L.saIdDifferentFields;
}


// --------------------------------------------------------------------------
// Estrae l'oggetto nlobjSearchColumn di un resultset usando la label come
// identificativo.
// La funzione restituisce:
//   - null: se il resultset e' vuoto
//   - nlobjSearchColumn: se viene trovata la colonna
//   - exception: se il resultset non e' vuoto e la colonna non e' stata trovata
// --------------------------------------------------------------------------
clu.func.FW.record.getColumnFromLabel = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oaResultSet'}, // resultset restituito dalla funzione clu.func.FW.record.getRawRecords
                   {id: 'sColumnLabel'} // label della colonna da cercare
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oRet = null;

  if (_P.oaResultSet != null)
  {
    if (_P.oaResultSet.length > 0)
    {
      _L.oaCols = _P.oaResultSet[0].getAllColumns();
      for (_L.iCount = 0; _L.iCount < _L.oaCols.length; _L.iCount++)
      {
        if (_L.oaCols[_L.iCount].getLabel() == _P.sColumnLabel)
        {
          _L.oRet = _L.oaCols[_L.iCount];
          break;
        }
      }

      if (_L.oRet == null)
      {
        clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'Column "__X__" not found in recordset.',
                                                               sReplace_X: _P.sColumnLabel}));
      }
    }
  }

  return _L.oRet;
}

// --------------------------------------------------------------------------
// in contesto BeforeLoad, estrae il valore di un campo del record corrente
// dopo l'eventuale aggiornamento dello stesso, secondo la seguente logica:
// - se l'operazione e' uguale a DELETE, allora viene restituito NULL
// - se l'operazione e' uguale a EDIT o XEDIT, allora
//      - se il campo e' stato postato (e' presente tra i campi dell'oggetto
//        restituito dalla nlapiGetNewRecord()), allora il valore viene letto
//        dal nuovo record
//      - se il campo NON e' stato postato (NON e' presente tra i campi
//        dell'oggetto restituito dalla nlapiGetNewRecord()), allora il
//        valore viene letto dal vecchio record
// - se l'operazione e' uguale a CREATE o COPY, allora il valore viene letto
//   dal nuovo record (nlapiGetNewRecord())
// - negli altri casi il valore viene letto dal vecchio record (nlapiLoadRecord())
// --------------------------------------------------------------------------
clu.func.FW.record.beforeLoad_getNewFieldValue = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'sOperation'}, // tipo di operazione (create, edit, ...)
                   {id: 'sFieldId'} // id campo di cui estrarre il valore
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oReturnValue = null;
  if (_P.sOperation == clu.cnst.pageOp.del)
  {
    _L.oReturnValue = null;
  }
  else if (_P.sOperation == clu.cnst.pageOp.edit
        || _P.sOperation == clu.cnst.pageOp.directListEdit)
  {
    _L.oNewRecord = nlapiGetNewRecord();
    _L.saId_PostedFields = _L.oNewRecord.getAllFields();
    if (_L.saId_PostedFields.indexOf(_P.sFieldId) >= 0)
    {
      _L.oReturnValue = _L.oNewRecord.getFieldValue(_P.sFieldId);
    }
    else
    {
      _L.oOldRecord = nlapiGetOldRecord();
      _L.oReturnValue = _L.oOldRecord.getFieldValue(_P.sFieldId);
    }
  }
  else if (_P.sOperation == clu.cnst.pageOp.create
        || _P.sOperation == clu.cnst.pageOp.copy)
  {
    _L.oNewRecord = nlapiGetNewRecord();
    _L.oReturnValue = _L.oNewRecord.getFieldValue(_P.sFieldId);
  }
  else
  {
    _L.oOldRecord = nlapiLoadRecord(nlapiGetRecordType(), nlapiGetRecordId());
    _L.oReturnValue = _L.oOldRecord.getFieldValue(_P.sFieldId);
  }

  return _L.oReturnValue;
}

/************************************************************
 * @param _P{oParentRecord, sParentRecordFieldID, oaSublistData}
 *          -oParentRecord: Record which has the sublist
 *          -sParentRecordFieldID: Internal ID of the parent field for the CustomChildRecordSublist that appear as children on Parent records
 *          -oaSublistData: Array of objects:   -sItemName: Name of the Item
 *                                              -aItemValues: Array of objects: -sSublistItemFieldID: Internal ID of sublist field value
 *                                                                              -oSublistItemFieldValue: field value
 * @type {{oParentRecord: nlobjRecord, sParentRecordFieldID: string, sVerboseDebug_UIDCaller: string,oaSublistData: *[] }}
 * @returns {string|ID_Record}
 * @constructor
 * @note: A custom child record sublist is unique only because it is not identified by a standard sublist internal ID,
 * nor does it contain a standard set of field IDs.
 * The first line number (linenum) for all sublists is 1, not 0.
 * @Important: Be aware that you cannot execute validate line functions on custom child record sublists.
 * Validate line functions are executed when a client event occurs prior to a line being added to a sublist.
 */
clu.func.FW.record.AddChildRecord = function(_P) {
  var _L = {
    oaParDescr : [{id: 'oParentRecord'},
                  {id: 'sParentRecordFieldID'},
                  {id: 'sVerboseDebug_UIDCaller'},
                  {id: 'oaSublistData'}],
    sFunctionName : 'clu.func.FW.record.AddChildRecord'};

  //Check if the function received all right parameters
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  if(_P.sParentRecordFieldID === ''){
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('clu.func.FW.record.AddChildRecord: sParentRecordFieldID is empty')
      + '\nPARAMS DESC: ' + clu.func.FW.debug.dumpProps({oObj: _P}));
  }

  //The internal ID for a custom child record sublist is recmach + field_id_for_the_parent_field (for example: recmachcustrecord112).
  _L.parentFiledID = 'recmach'+ _P.sParentRecordFieldID;

  for (_L.iCount = 0; _L.iCount < _P.oaSublistData.length; _L.iCount++) {
    _P.oParentRecord.selectNewLineItem(_L.parentFiledID);
    _P.oParentRecord.setCurrentLineItemValue(_L.parentFiledID, 'name', _P.oaSublistData[_L.iCount].sItemName);
    if(_P.oaSublistData[_L.iCount].aItemValues.length === 0){
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
        sTitle: _L.sFunctionName,
        sMsg: 'There is not field values'});
    }
    for (_L.iFieldsCount = 0 ; _L.iFieldsCount < _P.oaSublistData[_L.iCount].aItemValues.length;_L.iFieldsCount++){
      _P.oParentRecord.setCurrentLineItemValue(_L.parentFiledID, _P.oaSublistData[_L.iCount].aItemValues[_L.iFieldsCount].sSublistItemFieldID, _P.oaSublistData[_L.iCount].aItemValues[_L.iFieldsCount].oSublistItemFieldValue);

      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
        sTitle: _L.sFunctionName,
        sMsg: 'parentFiledID: ' + _L.parentFiledID +', Line data (Name):' + _P.oaSublistData[_L.iCount].sItemName + ' ItemFieldID:' + _P.oaSublistData[_L.iCount].aItemValues[_L.iFieldsCount].sSublistItemFieldID +', FieldValue: '+ _P.oaSublistData[_L.iCount].aItemValues[_L.iFieldsCount].oSublistItemFieldValue});
    }
    _P.oParentRecord.commitLineItem(_L.parentFiledID);

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
      sTitle: _L.sFunctionName,
      sMsg: 'Record Child Num: ' + _L.iCount +' Commited'});
  }
  _L.nIdRecord = nlapiSubmitRecord(_P.oParentRecord,true);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
    sTitle: _L.sFunctionName,
    sMsg: 'Record Submited'});

  return _L.nIdRecord;
}

/***
 * This function remove all records from the sublist
 * @param _P{oParentRecord, sParentRecordFieldID}
 * @constructor
 * @return ID of the updated record. If it isn't any sublist line to remove return 0
 */
clu.func.FW.record.RemoveAllChildrenRecords = function(_P) {
  var _L = {
    oaParDescr : [{id: 'oParentRecord'},
                  {id: 'sParentRecordFieldID'}],
    sFunctionName : 'clu.func.FW.record.RemoveAllChildrenRecords'};

  _L.nIdRecord = 0;

  //Check if the function received all right parameters
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  if(_P.sParentRecordFieldID === ''){
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('clu.func.FW.record.RemoveAllChildrenRecords: sParentRecordFieldID is empty')
      + '\nPARAMS DESC: ' + clu.func.FW.debug.dumpProps({oObj: _P}));
  }

  //The internal ID for a custom child record sublist is recmach + field_id_for_the_parent_field (for example: recmachcustrecord112).
  _L.parentFiledID = 'recmach'+ _P.sParentRecordFieldID;

  _L.nLineItemCount = _P.oParentRecord.getLineItemCount(_L.parentFiledID);

  if(_L.nLineItemCount > 0) {
    for (_L.iCount = _L.nLineItemCount; _L.iCount > 0; _L.iCount--) {
      _P.oParentRecord.removeLineItem(_L.parentFiledID, _L.iCount);
    }
    _L.nIdRecord = nlapiSubmitRecord(_P.oParentRecord);
  }

  return _L.nIdRecord;
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.Config = new Object();
clu.tab.FW.Config.id = 'customrecord_clu_fw6';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.Config.fields = new Object();
clu.tab.FW.Config.fields.id = new Object();
clu.tab.FW.Config.fields.id.id = 'internalid';
clu.tab.FW.Config.fields.name = new Object();
clu.tab.FW.Config.fields.name.id = 'name';
clu.tab.FW.Config.fields.Inactive = new Object();
clu.tab.FW.Config.fields.Inactive.id = 'isinactive';
clu.tab.FW.Config.fields.UID = new Object();
clu.tab.FW.Config.fields.UID.id = 'custrecord_clu_fw6_1';
clu.tab.FW.Config.fields.FieldsDescriptor = new Object();
clu.tab.FW.Config.fields.FieldsDescriptor.id = 'custrecord_clu_fw8';
clu.tab.FW.Config.fields.FieldsValues = new Object();
clu.tab.FW.Config.fields.FieldsValues.id = 'custrecord_clu_fw9';
clu.tab.FW.Config.fields.SerializerEngine = new Object();
clu.tab.FW.Config.fields.SerializerEngine.id = 'custrecord_clu_fw6_2';


// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.Config.proxy = new Object();

// estrae tutti i record con i parametri specificati
clu.tab.FW.Config.proxy.getRecord = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.Config.fields})},
                            {id: 'nIdRecord', defVal: null},
                            {id: 'sUID', defVal: null});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.FW.Config.id,
                                           oMapFiltersColumns: {nIdRecord: clu.tab.FW.Config.fields.id.id,
                                                                sUID: clu.tab.FW.Config.fields.UID.id},
                                           oMapFiltersValues: _P,
                                           saIdColonneEstrazione: _P.saIdColonneEstrazione});
}


clu.func.FW.config = {};

// variabili interne alla libreria
clu.func.FW.config.vars = {};
// hashtable in cui vengono memorizzate le configurazioni estratte dal custom record "FW Config"
clu.func.FW.config.vars.oMapConfig = {};

// ============================================================================================
// FUNZIONI GENERICHE PER LA GESTIONE DEI RECORD SULLA TABELLA "[FW] Config"
// ============================================================================================

// --------------------------------------------------------------------------------
// richiama la clu.func.FW.config.getConfigValuesMap_FromSerializedValues, dopo aver
// caricato i parametri necessari dal record Config specificato
// --------------------------------------------------------------------------------
clu.func.FW.config.getConfigValuesMap_FromIdRec = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'nIdRecConfig'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oaRstConfig = clu.tab.FW.Config.proxy.getRecord({saIdColonneEstrazione: [clu.tab.FW.Config.fields.FieldsDescriptor.id,
                                                                              clu.tab.FW.Config.fields.FieldsValues.id,
                                                                              clu.tab.FW.Config.fields.SerializerEngine.id],
                                                      nIdRecord: _P.nIdRecConfig});
  
  if (_L.oaRstConfig.length != 1)
  {
    nlapiLogExecution('ERROR', 'errore configurazione [FW] Config', 'sono stati estratti "' + _L.oaRstConfig.length + '" record di parametrazione con internalid="' + _P.nIdRecConfig + '"');
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('I parametri di configurazione dell\'ambiente non sono impostati correttamente. Contattare l\'amministratore di sistema.'));
  }
  
  return clu.func.FW.config.getConfigValuesMap_FromSerializedValues({sFieldsDescriptor_Serialized: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsDescriptor.id),
                                                                     sFieldsValues_Serialized: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsValues.id),
                                                                     sSerializerEngine: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.SerializerEngine.id)});
}

// --------------------------------------------------------------------------------
// restituisce un'hashtable contenente l'associazione parametri / valori estratti
// dal record "[FW] Config" specificato;
// se per un parametro non e' disponibile il valore, lo carica dal defaultValue
// --------------------------------------------------------------------------------
clu.func.FW.config.getConfigValuesMap_FromSerializedValues = function(_P) {
  var _L = {
    sFunctionName: 'clu.func.FW.config.getConfigValuesMap_FromSerializedValues',
    oaParDescr: [{id: 'sFieldsDescriptor_Serialized'},
                 {id: 'sFieldsValues_Serialized'},
                 {id: 'sSerializerEngine', defVal: ''}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oaDescriptor = clu.func.FW.serializerengine.stringToObject({sString: _P.sFieldsDescriptor_Serialized, sSerializerEngine: _P.sSerializerEngine});
  _L.oMapValues = clu.func.FW.serializerengine.stringToObject({sString: _P.sFieldsValues_Serialized, sSerializerEngine: _P.sSerializerEngine});
  
  _L.oMapFinalValues = {};
  for (_L.iCount_Descriptor = 0; _L.iCount_Descriptor < _L.oaDescriptor.length; _L.iCount_Descriptor++)
  {
    if (_L.oaDescriptor[_L.iCount_Descriptor].type == '_fieldgroup'
        || _L.oaDescriptor[_L.iCount_Descriptor].type == '_tab')
    {
      // scarto oggetti che non rappresentano un campo UI
      continue;
    }

    _L.sParamId = _L.oaDescriptor[_L.iCount_Descriptor].id;
    _L.sParamValue = _L.oaDescriptor[_L.iCount_Descriptor].defaultValue;
    if (typeof _L.oMapValues[_L.sParamId] != 'undefined')
    {
      _L.sParamValue = _L.oMapValues[_L.sParamId].value;
    }
    
    _L.oMapFinalValues[_L.sParamId] = _L.sParamValue;
  }
  
  return _L.oMapFinalValues;
}

// --------------------------------------------------------------------------------
// restituisce un'hashtable contenente l'associazione parametri / valori estratti
// dal record "[FW] Config" con UID specificato;
// --------------------------------------------------------------------------------
clu.func.FW.config.getConfigValuesMap_FromUID = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sUID'},
                            {id: 'bThrowExc_IfUIDNotFound', defVal: true},
                            {id: 'oCallback_VerboseDebug', defVal: function(){}} // funzione di callback per il verbose debug;
                                                                                 // i parametri che vengono passati alla funzione specificata sono:
                                                                                 // - sTitle: il titolo del messaggio di debug
                                                                                 // - sMsg: il messaggio di debug
  );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _P.oCallback_VerboseDebug({sTitle: 'FW.config.getConfigByUID',
                             sMsg: 'begin'});

  _P.oCallback_VerboseDebug({sTitle: 'FW.config.getConfigByUID',
                             sMsg: 'caricamento configurazione con UID="' + _P.sUID + '"'});
                             
  if (typeof(clu.func.FW.config.vars.oMapConfig[_P.sUID]) != 'undefined')
  {
    _P.oCallback_VerboseDebug({sTitle: 'FW.config.getConfigByUID',
                               sMsg: 'record gia\' estratto'});
    return clu.func.FW.config.vars.oMapConfig[_P.sUID];
  }
  
  clu.func.FW.config.vars.oMapConfig[_P.sUID] = null;
  
  _P.oCallback_VerboseDebug({sTitle: 'FW.config.getConfigByUID',
                             sMsg: 'eseguo ricerca record configurazione con UID="' + _P.sUID + '"'});

  _L.oaRstConfig = clu.tab.FW.Config.proxy.getRecord({sUID: _P.sUID});
  
  if (_L.oaRstConfig.length > 1)
  {
    nlapiLogExecution('ERROR', 'errore configurazione [FW] Config', 'sono stati estratti ' + _L.oaRstConfig.length + ' record di parametrazione con UID="' + _P.sUID + '"');
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('I parametri di configurazione dell\'ambiente non sono impostati correttamente. Contattare l\'amministratore di sistema.'));
  }
  
  if ((_P.bThrowExc_IfUIDNotFound == true)
   && (_L.oaRstConfig.length == 0))
  {
    nlapiLogExecution('ERROR', 'errore configurazione [FW] Config', 'record di parametrazione con UID="' + _P.sUID + '" non trovato');
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('I parametri di configurazione dell\'ambiente non sono impostati correttamente. Contattare l\'amministratore di sistema.'));
  }
  
  if (_L.oaRstConfig.length == 1)
  {
    _P.oCallback_VerboseDebug({sTitle: 'FW.config.getConfigByUID',
                               sMsg: 'normalizzo record configurazione'});

    clu.func.FW.config.vars.oMapConfig[_P.sUID] =
            clu.func.FW.config.getConfigValuesMap_FromSerializedValues({sFieldsDescriptor_Serialized: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsDescriptor.id),
                                                                        sFieldsValues_Serialized: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsValues.id),
                                                                        sSerializerEngine: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.SerializerEngine.id)});
  }
  
  _P.oCallback_VerboseDebug({sTitle: 'FW.config.getConfigByUID',
                             sMsg: 'end'});

  return clu.func.FW.config.vars.oMapConfig[_P.sUID];
}

// --------------------------------------------------------------------------------
// verifica lo stato di un record FW Config:
// - verifica se esiste
// - verifica se il field descriptor e' aggiornato
// - verifica se i parametri obbligatori sono valorizzati
// restituisce un array di stringhe che rappresentano gli errori riscontrati
// --------------------------------------------------------------------------------
clu.func.FW.config.checkConfigRecord = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sUID'}, // UID del record
                            {id: 'oCallback_GetFieldDescriptor'}, // funzione di callback da chiamare per ottenere il descrittore dei campi
                            {id: 'bConcatUIDAsPrefix', defVal: true}, // se vale true, alle stringhe di warning restituite viene concatenato il prefisso '[UID=' + _P.sUID + '] '
                            {id: 'oCallback_VerboseDebug', defVal: function(){}} // funzione di callback per il verbose debug;
                                                                                 // i parametri che vengono passati alla funzione specificata sono:
                                                                                 // - sTitle: il titolo del messaggio di debug
                                                                                 // - sMsg: il messaggio di debug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  // -----------------------------------------------------------
  // init variabili
  // -----------------------------------------------------------
  _L.saWarnings = new Array();

  // -----------------------------------------------------------
  // estrazione record da UID
  // -----------------------------------------------------------
  _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                             sMsg: 'estrazione record con UID = ' + _P.sUID});
  _L.oaRstConfig = clu.tab.FW.Config.proxy.getRecord({sUID: _P.sUID});
  if (_L.oaRstConfig.length != 1)
  {
    _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                               sMsg: 'estratti ' + _L.oaRstConfig.length + ' record di configurazione con UID = ' + _P.sUID});
    _L.saWarnings.push(clu.func.FW.common.getLbl({sLbl: 'Sono stati estratti __X__ record di configurazione',
                                                  sReplace_X: _L.oaRstConfig.length}));
  }

  // -----------------------------------------------------------
  // proseguo solo se c'e' un unico record
  // -----------------------------------------------------------
  if (_L.oaRstConfig.length == 1)
  {
    // -----------------------------------------------------------
    // verifico che il descrittore dei parametri estratto dal record
    // sia uguale a quello restituito dalla funzione specificata
    // -----------------------------------------------------------
    _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                               sMsg: 'verifica descrittore parametri'});
    _L.sSerializerEngine = _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.SerializerEngine.id);
    _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                               sMsg: 'sSerializerEngine: ' + _L.sSerializerEngine});
    _L.sSerializedDescr_FromRecord = _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsDescriptor.id);
    _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                               sMsg: 'sSerializedDescr_FromRecord: ' + _L.sSerializedDescr_FromRecord});
    _L.sSerializedDescr_FromFunction = clu.func.FW.serializerengine.objectToString({oData: _P.oCallback_GetFieldDescriptor(), sSerializerEngine: _L.sSerializerEngine});
    _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                               sMsg: 'sSerializedDescr_FromFunction: ' + _L.sSerializedDescr_FromFunction});
    if (_L.sSerializedDescr_FromRecord != _L.sSerializedDescr_FromFunction)
    {
      _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                                 sMsg: 'decrittore non aggiornato'});
      _L.saWarnings.push(clu.func.FW.common.getLbl('Il descrittore dei campi estratto da record non coincide con quello ottenuto dalla funzione'));
    }

    // -----------------------------------------------------------
    // verifico che i parametri obbligatori siano valorizzati
    // -----------------------------------------------------------
    _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                               sMsg: 'verifica parametri obbligatori'});
    _L.saPrametriObbligatoriNonSpecificati = new Array();
    _L.oaDescriptor = clu.func.FW.serializerengine.stringToObject({sString: _L.sSerializedDescr_FromRecord, sSerializerEngine: _L.sSerializerEngine});
    _L.oMapValues = clu.func.FW.serializerengine.stringToObject({sString: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsValues.id), sSerializerEngine: _L.sSerializerEngine});
    for (_L.iCount_Descriptor = 0; _L.iCount_Descriptor < _L.oaDescriptor.length; _L.iCount_Descriptor++)
    {
      _L.sParamId = _L.oaDescriptor[_L.iCount_Descriptor].id;
      _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                                 sMsg: 'verifico oggetto con id = ' + _L.sParamId});
      if (_L.oaDescriptor[_L.iCount_Descriptor].type == '_fieldgroup'
          || _L.oaDescriptor[_L.iCount_Descriptor].type == '_tab')
      {
        // ------------------------------------------------
        // scarto oggetti che non rappresentano un campo UI
        // ------------------------------------------------
        _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                                   sMsg: 'scarto oggetto perche\' di tipo = ' + _L.oaDescriptor[_L.iCount_Descriptor].type});
        continue;
      }
  
      if (_L.oaDescriptor[_L.iCount_Descriptor].mandatory)
      {
        _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                                   sMsg: 'mandatory = true'});
        if (typeof _L.oMapValues[_L.sParamId] == 'undefined')
        {
          _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                                     sMsg: 'nella mappa valori e\' undefined'});
          _L.saPrametriObbligatoriNonSpecificati.push(_L.sParamId);
        }
        else
        {
          _L.sParamValue = _L.oMapValues[_L.sParamId].value;
          if (clu.func.FW.string.isEmptyString(_L.sParamValue))
          {
            _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                                       sMsg: 'il valore del parametro e\' vuoto (' + _L.sParamValue + ')'});
            _L.saPrametriObbligatoriNonSpecificati.push(_L.sParamId);
          }
          else
          {
            _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                                       sMsg: 'il valore del parametro e\' valorizzato correttamente'});
          }
        }
      }
    }
    // ------------------------------------------------
    // se esistono parametri non specificati, concateno
    // il warning relativo
    // ------------------------------------------------
    if (_L.saPrametriObbligatoriNonSpecificati.length > 0)
    {
      _L.sStringListOfParams = _L.saPrametriObbligatoriNonSpecificati.join(',');
      _P.oCallback_VerboseDebug({sTitle: 'func.checkConfigRecords',
                                 sMsg: 'trovati parametri non valorizzati: ' + _L.sStringListOfParams});
      _L.saWarnings.push(clu.func.FW.common.getLbl('I seguenti parametri obbligatori non sono valorizzati')
                         + ': ' + _L.sStringListOfParams);
    }
  }
  
  // ------------------------------------------------
  // se richiesto, concateno l'UID come prefisso
  // ------------------------------------------------
  if (_P.bConcatUIDAsPrefix)
  {
    for (_L.iCount = 0; _L.iCount < _L.saWarnings.length; _L.iCount++)
    {
      _L.saWarnings[_L.iCount] = '[UID=' + _P.sUID + '] ' + _L.saWarnings[_L.iCount];
    }
  }
  
  return _L.saWarnings;
}



// ============================================================================================
// FUNZIONI PER LA GESTIONE DEL RECORD DI CONFIGURAZIONE "FW Debug"
// ============================================================================================

// ----------------------------------------------------
// genera la struttura dei campi di configurazione per il
// record "FW Debug" sulla FW_Config
// NOTA: per essere correttamente gestito, il record "FW Debug",
//       una volta creato, deve essere aggiornato andando ad
//       impostare nel campo "UID" il valore "CLU_FW_DEBUG"
// ----------------------------------------------------
clu.func.FW.config.getConfigRec_FW_Debug = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array();
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  return new Array
  (
    //===============================================================
    {
      id: 'VerboseLog',
      type: 'checkbox',
      label: 'Verbose Log',
      defaultValue: clu.cnst.checkbox.unchecked
    },
    //===============================================================
    {
      id: 'DebugViews',
      type: 'textarea',
      label: 'Debug Views',
      defaultValue: ''
    }
    //===============================================================
  );
}

// --------------------------------------------------------------------------------
// se esiste ed e' unico, estrae il record di configurazione "FW Debug", cercandolo
// attraverso il campo UID che deve essere valorizzato con "CLU_FW_DEBUG"
// --------------------------------------------------------------------------------
clu.func.FW.config.getRec_FWDebug_Normalized = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array();
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  //clu.func.FW.config.vars.oRec_FWDebug_Normalized = null;
  if (typeof(clu.func.FW.config.vars.oRec_FWDebug_Normalized) != 'undefined')
  {
    return clu.func.FW.config.vars.oRec_FWDebug_Normalized;
  }
  
  clu.func.FW.config.vars.oRec_FWDebug_Normalized = null;
  
  _L.oaRstConfig = clu.tab.FW.Config.proxy.getRecord({sUID: 'CLU_FW_DEBUG'});
  if (_L.oaRstConfig.length == 1)
  {
    clu.func.FW.config.vars.oRec_FWDebug_Normalized =
            clu.func.FW.config.getConfigValuesMap_FromSerializedValues({sFieldsDescriptor_Serialized: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsDescriptor.id),
                                                                        sFieldsValues_Serialized: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.FieldsValues.id),
                                                                        sSerializerEngine: _L.oaRstConfig[0].getValue(clu.tab.FW.Config.fields.SerializerEngine.id)});
  }

  return clu.func.FW.config.vars.oRec_FWDebug_Normalized;
}

// --------------------------------------------------------------------------------
// estrae il valore di un parametro dal record config "FW Debug"
// --------------------------------------------------------------------------------
clu.func.FW.config.getParam_FWDebug = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sIdParam'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oRec_FWDebug_Normalized = clu.func.FW.config.getRec_FWDebug_Normalized();
  
  if (_L.oRec_FWDebug_Normalized == null)
  {
    return null;
  }
  
  if (typeof(_L.oRec_FWDebug_Normalized[_P.sIdParam]) == 'undefined')
  {
    return null;
  }
  
  return _L.oRec_FWDebug_Normalized[_P.sIdParam];
}


clu.func.FW.debug = new Object();

// variabili interne alla libreria
clu.func.FW.debug.vars = new Object();

// esegue il dump di un oggetto di tipo nlobjRecord
clu.func.FW.debug.dumpObjRecord = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oObjRecord'} // obbl, oggetto di tipo nlobjRecord
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.saIdFields = _P.oObjRecord.getAllFields();
  _L.sDumpString = '';
  for (_L.iCount = 0; _L.iCount < _L.saIdFields.length; _L.iCount++)
  {
    if (!clu.func.FW.string.isEmptyString(_L.sDumpString))
    {
      _L.sDumpString += ', ';
    }
    _L.sDumpString += _L.saIdFields[_L.iCount] + '=' + _P.oObjRecord.getFieldValue(_L.saIdFields[_L.iCount]);
  }
}

clu.func.FW.debug.dumpProps = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oObj'}, // obbl, obj to dump
                            {id: 'nRecursionMaxLevel', defVal: -1}, // fac, massimo livello di ricorsione, -1 se non c'e' limite
                            {id: 'bLogOnClient', defVal: false}, // fac, specifica se loggare il dump client side con uno o piu' alert
                            {id: 'bLogOnServer', defVal: false}, // fac, specifica se loggare il dump sul server con nlapiLogExecution
                            {id: 'sLogLevel', defVal: 'DEBUG'}, // fac, puo' valere: 'DEBUG' (default), 'AUDIT', 'ERROR', 'EMERGENCY'; ha senso solo se _P.bLogOnServer = true
                            {id: 'bDumpOneString', defVal: true}, // fac, specifica se il dump dell'oggetto e' rappresentato da un'unica
                                                                //         stringa o da tanti log e/o alert (a seconda dei parametri
                                                                //         _P.bLogOnClient e _P.bLogOnServer)
                            {id: 'sPrefix', defVal: ''}, // NON USARE, utilizzato internamente dalla ricorsione
                            {id: 'nCurrLvl', defVal: 0} // NON USARE, utilizzato internamente dalla ricorsione
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sIndentation = '--';
  _L.sDumpString = '';
  _L.sCurrLvlIntentation = '';
  _L.bDebuggingThisFunc = false;

  if (_P.nRecursionMaxLevel >= 0)
  {
    clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + _P.nRecursionMaxLevel + '?', _P.nCurrLvl + ' -> ' + _P.nRecursionMaxLevel + '?', _L.bDebuggingThisFunc);
    if (_P.nCurrLvl > _P.nRecursionMaxLevel)
    {
      clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'si\', ritorno...', _P.nCurrLvl + ' -> ' + 'si\', ritorno...', _L.bDebuggingThisFunc);
      // max recursion reached
      return '';
    }
    clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'no, proseguo!', _P.nCurrLvl + ' -> ' + 'no, proseguo!', _L.bDebuggingThisFunc);
  }

  for (_L.iCount = 0; _L.iCount < _P.nCurrLvl; _L.iCount++)
  {
    _L.sCurrLvlIntentation += _L.sIndentation;
  }

  if (_P.nCurrLvl == 0)
  {
    if (!_P.bDumpOneString)
    {
      var sObjName = _P.oObj;
      try {
        sObjName = _P.oObj.toString();
      } catch(oExc) {
        // do nothing
      }
      _L.sMsg = 'Inizio dump oggetto: ' + sObjName;
      if (_P.bLogOnServer)
      {
        nlapiLogExecution(_P.sLogLevel, _L.sMsg, _L.sMsg);
      }
      if (_P.bLogOnClient)
      {
        alert(_L.sMsg);
      }
    }
  }
  
  clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'inizio loop membri', _P.nCurrLvl + ' -> ' + 'inizio loop membri', _L.bDebuggingThisFunc);

  // Go through all the properties of the passed-in object
  for (var iObjIxd in _P.oObj) {
    clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'inizio gestione membro ' + iObjIxd, _P.nCurrLvl + ' -> ' + 'inizio gestione membro ' + iObjIxd, _L.bDebuggingThisFunc);
    
    _L.sObjType = '(unknown)';
    if (iObjIxd == 'class')
    {
      _L.sObjType = '(class definition)';
    }
    else
    {
      _L.sObjType = typeof _P.oObj[iObjIxd];
    }
    clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'typeof = ' + _L.sObjType, _P.nCurrLvl + ' -> ' + 'typeof = ' + _L.sObjType, _L.bDebuggingThisFunc);
    
    // if a prefix (2nd parameter) was passed in, then use that to
    // build the message. Message includes iObjIxd (the object's property name)
    // then the object's property value on a new line
    _L.sMsg = (_P.sPrefix?_P.sPrefix+'.':'') + iObjIxd + " = ";
    if (iObjIxd == 'class')
    {
      _L.sMsg += '(class definition)';
    }
    else
    {
      _L.oConstructor = null;
      try {_L.oConstructor = _P.oObj[iObjIxd].constructor;} catch(oExc) {};
      if (_L.oConstructor == nlobjSearchFilter)
      {
        _L.sMsg += '[object nlobjSearchFilter -name="' + _P.oObj[iObjIxd].getName() + '"'
                 + ',operator="' + _P.oObj[iObjIxd].getOperator() + '"'
                 + ',formula="' + _P.oObj[iObjIxd].getFormula() + '"'
                 + ',join="' + _P.oObj[iObjIxd].getJoin() + '"-]';
      }
      else if (_L.oConstructor == nlobjSearchColumn)
      {
        _L.sMsg += '[object nlobjSearchColumn -name="' + _P.oObj[iObjIxd].getName() + '"'
                 + ',join="' + _P.oObj[iObjIxd].getJoin() + '"'
                 + ',summary="' + _P.oObj[iObjIxd].getSummary() + '"-]';
      }
      else
      {
        _L.sMsg += _P.oObj[iObjIxd];
        //_L.sConstructor = '';
        //try {_L.sConstructor = ''+_P.oObj[iObjIxd].constructor;} catch(oExc) {}
        //_L.sMsg += '[object type ' + _L.sObjType + ', constructor ' + _L.sConstructor + ' -toString="' + _P.oObj[iObjIxd] + '"-]';
      }
    }

    if (!_P.bDumpOneString)
    {
      if (_P.bLogOnServer)
      {
        nlapiLogExecution(_P.sLogLevel, _P.nCurrLvl + ' -> ' + _L.sMsg, _P.nCurrLvl + ' -> ' + _L.sMsg);
      }
      if (_P.bLogOnClient)
      {
        // Display the message. If the user clicks "OK", then continue. If they
        // click "CANCEL" then quit this level of recursion
        if (!confirm(_L.sMsg))
          return;
      }
    }
    else
    {
      _L.sDumpString += (_L.sDumpString==''?'':'\n') + _L.sCurrLvlIntentation + _L.sMsg;
    }
    
    // If this property (iObjIxd) is an object, then recursively process the object
    if (_L.sObjType.toLowerCase() == 'object'
        || _L.sObjType.toLowerCase() == 'array')
    {
      clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'ricorsione!!', _P.nCurrLvl + ' -> ' + 'ricorsione!!', _L.bDebuggingThisFunc);
      _L.sNextLvlDumpString = 
            clu.func.FW.debug.dumpProps({oObj: _P.oObj[iObjIxd],
                                         nRecursionMaxLevel: _P.nRecursionMaxLevel,
                                         bLogOnClient: _P.bLogOnClient,
                                         bLogOnServer: _P.bLogOnServer,
                                         sLogLevel: _P.sLogLevel,
                                         bDumpOneString: _P.bDumpOneString,
                                         sPrefix: (_P.sPrefix?_P.sPrefix+'.':'')+iObjIxd,
                                         nCurrLvl: _P.nCurrLvl+1});
      _L.bStringReturned = (_L.sNextLvlDumpString=='');
      _L.sDumpString += (_L.bStringReturned?'':'\n'+_L.sCurrLvlIntentation+'(\n')
                   + _L.sNextLvlDumpString
                   + (_L.bStringReturned?'':'\n'+_L.sCurrLvlIntentation+')');

      clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'tornato da ricorsione', _P.nCurrLvl + ' -> ' + 'tornato da ricorsione', _L.bDebuggingThisFunc);
    }
    else
    {
      clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'non vado in ricorsione (type = ' + _L.sObjType + ')', _P.nCurrLvl + ' -> ' + 'non vado in ricorsione (type = ' + _L.sObjType + ')', _L.bDebuggingThisFunc);
    }
  }

  clu.func.FW.debug.logIf('DEBUG', _P.nCurrLvl + ' -> ' + 'fine loop membri', _P.nCurrLvl + ' -> ' + 'fine loop membri', _L.bDebuggingThisFunc);

  if (_P.nCurrLvl == 0)
  {
    var sObjName = _P.oObj;
    try {
      sObjName = _P.oObj.toString();
    } catch(oExc) {
      // do nothing
    }

    if (!_P.bDumpOneString)
    {
      _L.sMsg = 'Fine dump oggetto: ' + sObjName;
      if (_P.bLogOnServer)
      {
        nlapiLogExecution(_P.sLogLevel, _L.sMsg, _L.sMsg);
      }
      if (_P.bLogOnClient)
      {
        alert(_L.sMsg);
      }
    }
    else
    {
      _L.sMsg = 'Dump oggetto: ' + sObjName;
      if (_P.bLogOnServer)
      {
        _L.sRemainingDumpStr = _L.sDumpString;
        _L.bOneLogWritten = false;
        _L.iCount = 0;
        while (_L.sRemainingDumpStr.length > 0 || !_L.bOneLogWritten)
        {
          _L.sLoggingPart = _L.sRemainingDumpStr.substr(0, 4000);
          _L.sRemainingDumpStr = _L.sRemainingDumpStr.substr(4000);
          nlapiLogExecution(_P.sLogLevel, '(' + _L.iCount + ') ' + _L.sMsg, _L.sLoggingPart);

          _L.iCount++;
          _L.bOneLogWritten = true;
        }
      }
      if (_P.bLogOnClient)
      {
        alert(_L.sMsg + '\n----------\n\n' + _L.sDumpString);
      }
    }
  }
  
  return _L.sDumpString;
}

// -------------------------------------------------------
// chiama la nlapiLogExecution con i parametri specificati,
// solo se p_bLog vale true
// -------------------------------------------------------
clu.func.FW.debug.logIf = function(p_sLogLevel, p_sTitle, p_sDetails, p_bLog) {
  if (p_bLog)
    nlapiLogExecution(p_sLogLevel, p_sTitle, p_sDetails);
}

// -------------------------------------------------------
// richiama la nlapiLogExecution, andando a splittare il
// messaggio da loggare in piu' log se supera i 4000 caratteri
// -------------------------------------------------------
clu.func.FW.debug.logExecution = function(p_sLevel, p_sTitle, p_sMsg)
{
  var _L = new Object();
  
  if (!p_sMsg)
  {
    p_sMsg = '';
  }
  
  _L.MaxCharsPerLog = 3950;
  
  if (p_sMsg.length <= _L.MaxCharsPerLog)
  {
    nlapiLogExecution(p_sLevel, p_sTitle, p_sMsg);
  }
  else
  {
    _L.sRemainingMessage = p_sMsg;
    _L.bOneLogWritten = false;
    _L.iCount = 0;
    while (_L.sRemainingMessage.length > 0 || !_L.bOneLogWritten)
    {
      _L.sLoggingPart = _L.sRemainingMessage.substr(0, _L.MaxCharsPerLog);
      _L.sRemainingMessage = _L.sRemainingMessage.substr(_L.MaxCharsPerLog);
      nlapiLogExecution(p_sLevel, (_L.iCount<=0?'':'(' + _L.iCount + ') ') + p_sTitle, _L.sLoggingPart);
  
      _L.iCount++;
      _L.bOneLogWritten = true;
    }
  }
}

// -------------------------------------------------------
// Simile alla clu.func.FW.debug.logExecution, ma esegue
// il logging solo se il parametro di configurazione
// "VerboseLog" sul record "FW - Debug" e' checked.
// 
// Il parametro p_oAddLoggingInfo e' un object con i
// seguenti membri:
// .sVerboseLogGUID = id univoco che individua la linea di
//           codice relativamente alla quale e' stato
//           inserito il verbose log
//           NOTA: puo' essere composto solo da numeri e lettere
// .oLocVars = variabile _L della funzione chiamante
//            (puo' essere undefined)
// .oParams = variabile _P della funzione chiamante
//           (puo' essere undefined)
// -------------------------------------------------------
clu.func.FW.debug.verboseLog = function(p_sTitle,
                                        p_sMsg,
                                        p_sLevel,
                                        p_oAddLoggingInfo)
{
  var _L = new Object();
  
  if (!p_sMsg)
  {
    p_sMsg = '';
  }
  if (!p_sLevel)
  {
    p_sLevel = 'DEBUG';
  }
  
  if (clu.func.FW.config.getParam_FWDebug({sIdParam: 'VerboseLog'}) == clu.cnst.checkbox.checked)
  {
    _L.sMsg = p_sMsg;
    if (p_oAddLoggingInfo)
    {
      _L.oDebugViews = clu.func.FW.debug.verboseLog_getDebugViews();
      
      // verifico se nel parametro di config e' presente la GUID specificata
      if (typeof(_L.oDebugViews[p_oAddLoggingInfo.sVerboseLogGUID]) != 'undefined')
      {
        if (_L.oDebugViews[p_oAddLoggingInfo.sVerboseLogGUID] == null)
        {
          _L.sMsg += '\n(unrecognized view specs)';
        }
        else
        {
          _L.sMsg += '\n--- DEBUG VIEWS ---';
          for (_L.iCount_Views = 0; _L.iCount_Views < _L.oDebugViews[p_oAddLoggingInfo.sVerboseLogGUID].length; _L.iCount_Views++)
          {
            _L.oView = _L.oDebugViews[p_oAddLoggingInfo.sVerboseLogGUID][_L.iCount_Views];
            // -------------------------------------------------
            // estraggo tipo variabile
            // -------------------------------------------------
            _L.sVarType = '';
            try {
              eval('_L.sVarType = ' + _L.oView.sTypeToBeRead + ';');
            } catch(oExc) {
              _L.sVarType = '(error: ' + clu.func.FW.common.exceptionToString(oExc) + ')';
            }
            // -------------------------------------------------
            // estraggo valore variabile
            // -------------------------------------------------
            _L.sVarValue = '';
            try {
              eval('_L.sVarValue = ' + _L.oView.sValueToBeRead + ';');
            } catch(oExc) {
              _L.sVarValue = '(error: ' + clu.func.FW.common.exceptionToString(oExc) + ')';
            }
            // -------------------------------------------------
            // messaggio finale da loggare
            // -------------------------------------------------
            _L.sMsg += '\n\n' + _L.oView.sNomeVar + ' ='
                     + '\ntype = ' + _L.sVarType
                     + '\nvalue = ' + _L.sVarValue;
          }
        }
      }
    }
    
    clu.func.FW.debug.logExecution(p_sLevel,
                                   p_sTitle,
                                   _L.sMsg);
  }
}

// --------------------------------------------------------------------------------------------------------------
// Carica, in una struct di facile accesso, il valore del parametro "DebugViews" sul record "[FW] Config" - "FW Debug".
// Il paramtero e' contenuto in una textarea composta da una serie di linee, ognuna delle quali e' una stringa di questo tipo:
// "GUID_RIGA:LISTA_CSV", dove la parte "LISTA_CSV" e' un elenco di stringhe separate da virgola che possono essere:
// - il nome di una variabile (locale o parametro)
// - il nome di una variabile + "&" + una stringa che indica come deve essere stampata; i valori possibili sono:
//                  - string (default se non specificato) -> concatena la variabile al messaggio di log, facendo cast implicito a stringa
//                  - dump -> esegue il dumpProps della variabile
// 
// ESEMPI:
// - "6E6BC4E49DD477EBC98EF4046C067B5F:_L.sNomePartner&string,_L.oMapClienti&dump"
// - "427ADE9C15EC643751860EBA9899355B:_L.sCodiceFiscale,_P.sCodiceCatasto,_P.nAnnoNascita"
// --------------------------------------------------------------------------------------------------------------
clu.func.FW.debug.verboseLog_getDebugViews = function()
{
  var _L = new Object();
  
  // ------------------------------------------
  // se non ho ancora creato la struct per accesso
  // rapido ai valori contenuti nel parametro, lo faccio ora
  // ------------------------------------------
  if (typeof(clu.func.FW.debug.vars.verboseLog_DebugViews) == 'undefined')
  {
    clu.func.FW.debug.vars.verboseLog_DebugViews = new Array();

    // ------------------------------------------
    // carico il parametro dal record config "FW Debug"
    // ------------------------------------------
    _L.sDebugViews_Raw = clu.func.FW.string.trim({sString: clu.func.FW.config.getParam_FWDebug({sIdParam: 'DebugViews'})});
    _L.saLines = clu.func.FW.string.split(_L.sDebugViews_Raw, '\n');
    for (_L.iCount_Lines = 0; _L.iCount_Lines < _L.saLines.length; _L.iCount_Lines++)
    {
      _L.saLineParts = clu.func.FW.string.split(_L.saLines[_L.iCount_Lines], ':');
      // ------------------------------------------
      // scarto le righe con sistassi non riconosciuta
      // ------------------------------------------
      if (_L.saLineParts.length == 2)
      {
        _L.sGUID = _L.saLineParts[0];
        clu.func.FW.debug.vars.verboseLog_DebugViews[_L.sGUID] = null;
        _L.saViews = clu.func.FW.string.split(_L.saLineParts[1], ',');
        for (_L.iCount_Views = 0; _L.iCount_Views < _L.saViews.length; _L.iCount_Views++)
        {
          _L.saViewParts = clu.func.FW.string.split(_L.saViews[_L.iCount_Views], '&');
          if (_L.saViewParts.length > 0)
          {
            _L.sView_NomeVar = _L.saViewParts[0];
            // ------------------------------------------
            // verifico che la variabile su cui aprire una vista
            // sia composta solo da caratteri alfanumerici, punti
            // o underscore
            // ------------------------------------------
            if (/^[a-z0-9_\.]+$/i.test(_L.sView_NomeVar))
            {
              // ------------------------------------------
              // accetto view solo su _P o _L
              // ------------------------------------------
              if (_L.sView_NomeVar.indexOf('_P.') == 0
                  || _L.sView_NomeVar.indexOf('_L.') == 0)
              {
                _L.sViewType = 'string';
                if (_L.saViewParts.length > 1)
                {
                  _L.sViewType = _L.saViewParts[1];
                }

                if (_L.sViewType == 'dump'
                    || _L.sViewType == 'string')
                {
                  // ------------------------------------------
                  // la view e' corretta, la carico nella mappa
                  // ------------------------------------------
                  if (clu.func.FW.debug.vars.verboseLog_DebugViews[_L.sGUID] == null)
                  {
                    clu.func.FW.debug.vars.verboseLog_DebugViews[_L.sGUID] = new Array();
                  }
                  // ------------------------------------------
                  _L.sView_ValueToBeRead = 'null';
                  _L.sView_TypeToBeRead = 'null';
                  // ------------------------------------------
                  if (_L.sView_NomeVar.indexOf('_P.') == 0)
                  {
                    _L.sView_ValueToBeRead = _L.sView_NomeVar.replace('_P', 'p_oAddLoggingInfo.oParams');
                  }
                  else if (_L.sView_NomeVar.indexOf('_L.') == 0)
                  {
                    _L.sView_ValueToBeRead = _L.sView_NomeVar.replace('_L', 'p_oAddLoggingInfo.oLocVars');
                  }
                  // ------------------------------------------
                  _L.sView_TypeToBeRead = 'typeof(' + _L.sView_ValueToBeRead + ')';
                  // ------------------------------------------
                  if (_L.sViewType == 'dump')
                  {
                    _L.sView_ValueToBeRead = 'clu.func.FW.debug.dumpProps({oObj: ' + _L.sView_ValueToBeRead + '})';
                  }
                  // ------------------------------------------
                  clu.func.FW.debug.vars.verboseLog_DebugViews[_L.sGUID].push({sNomeVar: _L.sView_NomeVar,
                                                                               sValueToBeRead: _L.sView_ValueToBeRead,
                                                                               sTypeToBeRead: _L.sView_TypeToBeRead});
                  // ------------------------------------------
                }
              }
            }
          }
        }
      }
    }
  }
  
  return clu.func.FW.debug.vars.verboseLog_DebugViews;
}

clu.func.FW.email = new Object();

// ----------------------------------------------------------------------
// invia una mail alle email administrator
// ----------------------------------------------------------------------
clu.func.FW.email.sendEmailToAdmins = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sSubject'}, // subject aggiuntivo della mail da inviare
                            {id: 'sMessage'}, // messaggio della mail da inviare
                            {id: 'saEmailTo', defVal: clu.cnst.adminEmails}, // array contenente gli indirizzi email da impostare come "To" del mesaggio
                            {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.email.sendEmailToAdmins',
                                sMsg: 'begin'
                                    + '; _P.sSubject = ' + _P.sSubject
                                    + '; _P.saEmailTo = [' + _P.saEmailTo + ']'});
  
  nlapiSendEmail(-5,
                 _P.saEmailTo.join(),
                 '[NS#' + nlapiGetContext().getCompany() + ' ADMIN MESSAGE] ' + _P.sSubject,
                 _P.sMessage);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: 'clu.func.FW.email.sendEmailToAdmins',
                                sMsg: 'end'});
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.Entity = {};
clu.tab.FW.Entity.id = 'entity';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.Entity.fields = {};
clu.tab.FW.Entity.fields.id = {};
clu.tab.FW.Entity.fields.id.id = 'internalid';
clu.tab.FW.Entity.fields.Name_ID = {};
clu.tab.FW.Entity.fields.Name_ID.id = 'entityid';
clu.tab.FW.Entity.fields.CustomForm = {};
clu.tab.FW.Entity.fields.CustomForm.id = 'customform';
clu.tab.FW.Entity.fields.Type = {};
clu.tab.FW.Entity.fields.Type.id = 'type';
clu.tab.FW.Entity.fields.IsPerson = {};
clu.tab.FW.Entity.fields.IsPerson.id = 'isperson';
clu.tab.FW.Entity.fields.FirstName = {};
clu.tab.FW.Entity.fields.FirstName.id = 'firstname';
clu.tab.FW.Entity.fields.LastName = {};
clu.tab.FW.Entity.fields.LastName.id = 'lastname';
clu.tab.FW.Entity.fields.CompanyName = {};
clu.tab.FW.Entity.fields.CompanyName.id = 'companyname';
clu.tab.FW.Entity.fields.Email = {};
clu.tab.FW.Entity.fields.Email.id = 'email';
clu.tab.FW.Entity.fields.Phone = {};
clu.tab.FW.Entity.fields.Phone.id = 'phone';
clu.tab.FW.Entity.fields.MobilePhone = {};
clu.tab.FW.Entity.fields.MobilePhone.id = 'mobilephone';
clu.tab.FW.Entity.fields.VatRegNumber = {};
clu.tab.FW.Entity.fields.VatRegNumber.id = 'vatregnumber';
clu.tab.FW.Entity.fields.Subsidiary = {};
clu.tab.FW.Entity.fields.Subsidiary.id = 'subsidiary';
clu.tab.FW.Entity.fields.Address1 = {};
clu.tab.FW.Entity.fields.Address1.id = 'address1';
clu.tab.FW.Entity.fields.Address2 = {};
clu.tab.FW.Entity.fields.Address2.id = 'address2';
clu.tab.FW.Entity.fields.Address3 = {};
clu.tab.FW.Entity.fields.Address3.id = 'address3';
clu.tab.FW.Entity.fields.AddressId = {};
clu.tab.FW.Entity.fields.AddressId.id = 'addressinternalid';
clu.tab.FW.Entity.fields.Country = {};
clu.tab.FW.Entity.fields.Country.id = 'country';
clu.tab.FW.Entity.fields.ZipCode = {};
clu.tab.FW.Entity.fields.ZipCode.id = 'zipcode';
clu.tab.FW.Entity.fields.IsDefaultBilling = {};
clu.tab.FW.Entity.fields.IsDefaultBilling.id = 'isdefaultbilling';
clu.tab.FW.Entity.fields.Language = {};
clu.tab.FW.Entity.fields.Language.id = 'language';
clu.tab.FW.Entity.fields.BillCity = {};
clu.tab.FW.Entity.fields.BillCity.id = 'billcity';
clu.tab.FW.Entity.fields.BillCountry = {};
clu.tab.FW.Entity.fields.BillCountry.id = 'billcountry';
clu.tab.FW.Entity.fields.BillAddress1 = {};
clu.tab.FW.Entity.fields.BillAddress1.id = 'billaddress1';
clu.tab.FW.Entity.fields.BillAddress2 = {};
clu.tab.FW.Entity.fields.BillAddress2.id = 'billaddress2';
clu.tab.FW.Entity.fields.BillAddress3 = {};
clu.tab.FW.Entity.fields.BillAddress3.id = 'billaddress3';
clu.tab.FW.Entity.fields.QuantityOnOrdered = {};
clu.tab.FW.Entity.fields.QuantityOnOrdered.id = 'quantityonorder';
clu.tab.FW.Entity.fields.QuantityOnHand = {};
clu.tab.FW.Entity.fields.QuantityOnHand.id = 'quantityonhand';

// ------------------------
// VALORI POSSIBILI PER I CAMPI
// ------------------------
clu.tab.FW.Entity.fields.Type.values = {};
clu.tab.FW.Entity.fields.Type.values.Customer = 'CustJob';
clu.tab.FW.Entity.fields.Type.values.Vendor = 'Vendor';
clu.tab.FW.Entity.fields.Type.values.Partner = 'Partner';

// ------------------------
// SUBLIST
// ------------------------
clu.tab.FW.Entity.list = {};
// ------------------------
clu.tab.FW.Entity.list.AddressBook = {};
clu.tab.FW.Entity.list.AddressBook.id = 'addressbook';
// CAMPI SUBLIST TABELLA
clu.tab.FW.Entity.list.AddressBook.fields = {};
clu.tab.FW.Entity.list.AddressBook.fields.DefaultShipping = {};
clu.tab.FW.Entity.list.AddressBook.fields.DefaultShipping.id = 'defaultshipping';
clu.tab.FW.Entity.list.AddressBook.fields.DefaultBilling = {};
clu.tab.FW.Entity.list.AddressBook.fields.DefaultBilling.id = 'defaultbilling';
clu.tab.FW.Entity.list.AddressBook.fields.ZipCode = {};
clu.tab.FW.Entity.list.AddressBook.fields.ZipCode.id = 'zip';
clu.tab.FW.Entity.list.AddressBook.fields.Addr1 = {};
clu.tab.FW.Entity.list.AddressBook.fields.Addr1.id = 'addr1';
clu.tab.FW.Entity.list.AddressBook.fields.City = {};
clu.tab.FW.Entity.list.AddressBook.fields.City.id = 'city';
clu.tab.FW.Entity.list.AddressBook.fields.StateProv = {};
clu.tab.FW.Entity.list.AddressBook.fields.StateProv.id = 'state';
clu.tab.FW.Entity.list.AddressBook.fields.Country = {};
clu.tab.FW.Entity.list.AddressBook.fields.Country.id = 'country';
clu.tab.FW.Entity.list.AddressBook.fields.Phone = {};
clu.tab.FW.Entity.list.AddressBook.fields.Phone.id = 'phone';
// ------------------------


// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.Entity.proxy = {};

// estrae tutti i record con i parametri specificati
clu.tab.FW.Entity.proxy.getRecord = function(_P) {
  var _L = {
    oaParDescr: [{id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.Entity.fields})},
                 {id: 'nIdRecord', defVal: null},
                 {id: 'nIdSubsidiary', defVal: null},
                 {id: 'sCountryCode', defVal: null},
                 {id: 'sDefaultBilling', defVal: null},
                 {id: 'sType', defVal: null},
                 {id: 'nIdRecordNoneOf', defVal: null},
                 {id: 'bEstraiAncheInactive', defVal: false},
                 {id: 'sSavedSearchId', defVal: null},
                 {id: 'oaAdditionalFilters', defVal: []}, // vedi definizione in clu.func.FW.record.prepareAdditionalFilters
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG}
                ]
  }
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.saIdColonneEstrazione = _P.saIdColonneEstrazione;
  
  // tolgo le colonne che non sono search column
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Entity.fields.CustomForm.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Entity.fields.IsPerson.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Entity.fields.FirstName.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Entity.fields.LastName.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Entity.fields.CompanyName.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Entity.fields.MobilePhone.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Entity.fields.VatRegNumber.id});

  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.FW.Entity.id,
                                           oMapFiltersColumns: {nIdRecord: clu.tab.FW.Entity.fields.id.id,
                                                                nIdSubsidiary: clu.tab.FW.Entity.fields.Subsidiary.id,
                                                                sCountryCode: clu.tab.FW.Entity.fields.Country.id,
                                                                sDefaultBilling: clu.tab.FW.Entity.fields.IsDefaultBilling.id,
                                                                sType: clu.tab.FW.Entity.fields.Type.id,
                                                                nIdRecordNoneOf: clu.tab.FW.Entity.fields.id.id},
                                           oMapFiltersValues: _P,
                                           oMapFiltersOperators: {nIdRecordNoneOf: 'noneof'},
                                           saIdColonneEstrazione: _L.saIdColonneEstrazione,
                                           bEstraiAncheInactive: _P.bEstraiAncheInactive,
                                           sSavedSearchId: _P.sSavedSearchId,
                                           oaAdditionalFilters: _P.oaAdditionalFilters,
                                           sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.Translation = new Object();
clu.tab.FW.Translation.id = 'customrecord_clu_fw16';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.Translation.fields = new Object();
clu.tab.FW.Translation.fields.id = new Object();
clu.tab.FW.Translation.fields.id.id = 'internalid';
clu.tab.FW.Translation.fields.Inactive = new Object();
clu.tab.FW.Translation.fields.Inactive.id = 'isinactive';
clu.tab.FW.Translation.fields.Module = new Object();
clu.tab.FW.Translation.fields.Module.id = 'custrecord_clu_fw16_1';
clu.tab.FW.Translation.fields.ModuleUID = new Object();
clu.tab.FW.Translation.fields.ModuleUID.id = 'custrecord_clu_fw16_2';
clu.tab.FW.Translation.fields.LabelUID = new Object();
clu.tab.FW.Translation.fields.LabelUID.id = 'custrecord_clu_fw16_3';
clu.tab.FW.Translation.fields.NSLangCode = new Object();
clu.tab.FW.Translation.fields.NSLangCode.id = 'custrecord_clu_fw16_4';
clu.tab.FW.Translation.fields.Translation = new Object();
clu.tab.FW.Translation.fields.Translation.id = 'custrecord_clu_fw16_5';

// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.Translation.proxy = new Object();

// estrae tutti i record con i parametri specificati
clu.tab.FW.Translation.proxy.getRecord = function(_P) {
  var _L = {
    oaParDescr: [{id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.Translation.fields})},
                 {id: 'sModuleUID', defVal: null},
                 {id: 'sLangCode', defVal: null},
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  
  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.FW.Translation.id,
                                           oMapFiltersColumns: {sModuleUID: clu.tab.FW.Translation.fields.ModuleUID.id,
                                                                sLangCode: clu.tab.FW.Translation.fields.NSLangCode.id},
                                           oMapFiltersValues: _P,
                                           saIdColonneEstrazione: _P.saIdColonneEstrazione,
                                           sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
}



clu.func.FW.translation = {};
clu.func.FW.translation.vars = {};
clu.func.FW.translation.func = {};
clu.func.FW.translation.cnst = {};

clu.func.FW.translation.cnst.ModuleLangSeparator = '/_/';
clu.func.FW.translation.cnst.TranslationsSerializedFields_Prefix = 'custpage_clu_fw_translation_datastructure_';

// -------------------------------------------------------------------------
// These singleton vars contain the engine init parameters.
// In particular, the object clu.func.FW.translation.vars.oTranslations
// is an object with the following members:
// .oMap_Modules_LblCount = hashtable composed by:
//         - key = module UID (e.g.: CLU_CFG)
//         - value = count of the labels in the module specified in the key
// .oMap_ModulesLangs_LblCount = hashtable composed by:
//         - key = string containing the pair ModuleUID/LangCode in the form
//                 ModuleUID
//                 + clu.func.FW.translation.cnst.ModuleLangSeparator
//                 + LangCode
//         - value = count of the labels in the section 
// .oMap_Labels = hashtable composed by:
//         - key = module UID (e.g.: CLU_CFG)
//         - value = hashtable composed by:
//                   - key = lang code (in the form <language>_<territory>)
//                   - value = hashtable composed by:
//                             - key = label UID
//                             - value = translation
// -------------------------------------------------------------------------
clu.func.FW.translation.vars.bInitialized = false;
clu.func.FW.translation.vars.bLoadedByServer = false;
clu.func.FW.translation.vars.saModulesUID = null;
clu.func.FW.translation.vars.saLangCodes = null;
clu.func.FW.translation.vars.oTranslations = null;

// -------------------------------------------------------------------------
// If the engine was initialized (calling clu.func.FW.translation.serverInit
// or clu.func.FW.translation.clientInit depending on the script type), it
// will look for the specified label among the pre-loaded ones
//   - if it finds it, then it returns it
//   - otherwise it returns the original value
// 
// If the engine was not initialized, the original label passed as parameter
// is returned, without translation
// -------------------------------------------------------------------------
clu.func.FW.translation.translate = function(_P)
{
  var _L = {
    sFunctionName: 'clu.func.FW.translation.translate',
    oaParDescr: [{id: 'sLblUID'} // UID label
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  if (!clu.func.FW.translation.vars.bInitialized)
  {
    // engine not initialized, returning original value
    return _P.sLblUID;
  }
  
  if (clu.func.FW.translation.vars.saModulesUID.length != 1
      || clu.func.FW.translation.vars.saLangCodes.length != 1)
  {
    // currently not implemented; when it'll be, the variables _L.sModuleUID and _L.sLangCode
    // can be initialized in a different way, e.g. if additional parameters are passed to the function
    clu.func.FW.common.throwExc('clu.func.FW.translation.translate - unimplemented (saModulesUID or saLangCodes length is != 1)');
  }
  
  // getting the module to look in for the label
  _L.sModuleUID = clu.func.FW.translation.vars.saModulesUID[0];
  // getting the language to use for the translation
  _L.sLangCode = clu.func.FW.translation.vars.saLangCodes[0];
  
  // trying to lad translation
  _L.sTranslation = _P.sLblUID;
  if (typeof(clu.func.FW.translation.vars.oTranslations.oMap_Labels[_L.sModuleUID]) != 'undefined')
  {
    if (typeof(clu.func.FW.translation.vars.oTranslations.oMap_Labels[_L.sModuleUID][_L.sLangCode]) != 'undefined')
    {
      if (typeof(clu.func.FW.translation.vars.oTranslations.oMap_Labels[_L.sModuleUID][_L.sLangCode][_P.sLblUID]) != 'undefined')
      {
        _L.sTranslation = clu.func.FW.translation.vars.oTranslations.oMap_Labels[_L.sModuleUID][_L.sLangCode][_P.sLblUID];
      }
    }
  }
  
  return _L.sTranslation;
}

//// -------------------------------------------------------------------------
//// utility API for getting preferred language code given a user internal ID
//// (parameter "_P.nUserId")
//// -------------------------------------------------------------------------
//clu.func.FW.translation.getUserLangCode = function(_P)
//{
//  var _L = {
//    sFunctionName: 'clu.func.FW.translation.getUserLangCode',
//    oaParDescr: [{id: 'nUserId'},
//                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
//                ]
//  };
//  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
//  
//  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
//                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
//                                sTitle: _L.sFunctionName,
//                                sMsg: 'begin'
//                                    + '; _P.nUserId = ' + _P.nUserId});
//  
//  _L.sLangCode = 'en_US'; // default
//  _L.oaRst_Entity = clu.tab.FW.Entity.proxy.getRecord({nIdRecord: _P.nUserId,
//                                                       saIdColonneEstrazione: [clu.tab.FW.Entity.fields.Language.id]});
//  if (_L.oaRst_Entity.length == 1)
//  {
//    _L.sLangCode = _L.oaRst_Entity[0].getValue(clu.tab.FW.Entity.fields.Language.id);
//    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
//                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
//                                  sTitle: _L.sFunctionName,
//                                  sMsg: 'extracted one record, lang code = ' + _L.sLangCode});
//    if (clu.func.FW.string.isEmptyString(_L.sLangCode))
//    {
//      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
//                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
//                                    sTitle: _L.sFunctionName,
//                                    sMsg: 'lang code empty, resetting back to default'});
//      _L.sLangCode = 'en_US';
//    }
//  }
//  else
//  {
//    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
//                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
//                                  sTitle: _L.sFunctionName,
//                                  sMsg: 'warning: extracted #' + _L.oaRst_Entity.length + ' records given user id ' + _P.nUserId});
//  }
//  
//  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
//                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
//                                sTitle: _L.sFunctionName,
//                                sMsg: 'end'
//                                    + '; _L.sLangCode = ' + _L.sLangCode});
//  return _L.sLangCode;
//}

// -------------------------------------------------------------------------
// This API should be called in the init function of server scripts entry
// points, when the translation engine is needed.
// 
// The mandatory parameter "_P.saModulesUID" contains the list of the
// modules whose labels the init function should extract.
// NOTE: in this first implementation the parameter MUST have lenght = 1,
// otherwise an exception is thrown. For having the engine correctly working
// after extracting several modules' labels, we should define how to manage
// different modules having a common label ID, since at this moment the
// clu.func.FW.common.getLbl API does not provide a "_P.sModuleUID"
// parameter to specify a unique Label UID / Module UID pair.
// 
// The mandatory parameter "_P.saLangCodes" contains the list of language
// codes whose labels the init function should extract.
// NOTE: in this first implementation the parameter MUST have lenght = 1,
// otherwise an exception is thrown. The type of the parameter is set to
// array for future implementation, e.g. when it's needed also for the
// clu.func.FW.common.getLbl API to extract specifying a language parameter,
// for having multiple languages translations in the same script context
// excecution.
// 
// If there's a client script paired with the server script calling this
// API, then the API should be called passing the page renderer object as
// the "_P.oPageObj" parameter (nlobjForm, nlobjAssistant, etc.), so that
// the extracted data during the init operation will be available client
// side without extracting again from the DB.
// 
// NOTE: if the function is called more than once in the same script
//       execution, it will behave as follows:
//       - if it's called with the same parameters "_P.saModulesUID" and
//         "_P.saLangCodes" as the first time it was called, then it just
//         returns doing nothing
//       - if it's called with different parameters, then an exception is
//         thrown, to avoid boring hard-to-find bugs
// -------------------------------------------------------------------------
clu.func.FW.translation.serverInit = function(_P)
{
  var _L = {
    sFunctionName: 'clu.func.FW.translation.serverInit',
    oaParDescr: [{id: 'saModulesUID'},
                 {id: 'saLangCodes'},
                 {id: 'oPageObj', defVal: null},
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'begin'
                                    + '; _P.saModulesUID = ' + _P.saModulesUID
                                    + '; _P.saLangCodes = ' + _P.saLangCodes
                                    + '; _P.oPageObj = ' + _P.oPageObj});
  
  // ---------------------------------------------------------------------
  // checking multiple initialization
  // ---------------------------------------------------------------------
  if (clu.func.FW.translation.func.checkMultipleInit({saModulesUID: _P.saModulesUID,
                                                      saLangCodes: _P.saLangCodes,
                                                      sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller}))
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName,
                                  sMsg: 'the engine has already been initialized, returning'});
    return;
  }
  
  // ---------------------------------------------------------------------
  // initialize library variables, loading data from DB
  // ---------------------------------------------------------------------
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'initializing variables'});
  
  clu.func.FW.translation.vars.saModulesUID = _P.saModulesUID;
  clu.func.FW.translation.vars.saLangCodes = _P.saLangCodes;
  clu.func.FW.translation.vars.oTranslations =
          clu.func.FW.translation.func.loadTranslations({saModulesUID: _P.saModulesUID,
                                                         saLangCodes: _P.saLangCodes,
                                                         sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
  clu.func.FW.translation.vars.bInitialized = true;
  clu.func.FW.translation.vars.bLoadedByServer = true;
  
  // ---------------------------------------------------------------------
  // check if page object was specified
  // ---------------------------------------------------------------------
  if (_P.oPageObj != null)
  {
    clu.func.FW.translation.serverWriteToPage({oPageObj: _P.oPageObj,
                                               sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
  }
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'end'});
}

// -------------------------------------------------------------------------
// This API should be called in the pageInit function of client scripts,
// when the translation engine is needed client side
// 
// The optional parameter "_P.saModulesUID" contains the list of the
// modules whose labels the init function should extract.
// NOTE: in this first implementation the parameter MUST have lenght = 1,
// otherwise an exception is thrown. For having the engine correctly working
// after extracting several modules' labels, we should define how to manage
// different modules having a common label ID, since at this moment the
// clu.func.FW.common.getLbl API does not provide a "_P.sModuleUID"
// parameter to specify a unique Label UID / Module UID pair
// 
// The optional parameter "_P.saLangCodes" contains the list of language
// codes whose labels the init function should extract.
// NOTE: in this first implementation the parameter MUST have lenght = 1,
// otherwise an exception is thrown. The type of the parameter is set to
// array for future implementation, e.g. when it's needed also for the
// clu.func.FW.common.getLbl API to extract specifying a language parameter,
// for having multiple languages translations in the same script context
// excecution.
// 
// IMPORTANT: the parameters "_P.saModulesUID" and "_P.saLangCodes" are not
// mandatory because, if the engine init has been done through server-side
// preloaded data unserialization, they have already been specified
// server-side during data extraction
// 
// The function loads the labels data structure according to the following
// logic:
// - if a series of dinamically added custom fields can be found in the
//   page, having ID =
//   clu.func.FW.translation.cnst.TranslationsSerializedFields_Prefix + "X"
//   (with X >= 0), then the data structure is created unserializing their
//   joint content
// - otherwise:
//     - the parameters "_P.saModulesUID" and "_P.saLangCodes" must
//       be != null, otherwise an error is thrown
//     - the data structure is loaded directly from the DB, using the same
//       function also used to load the data by the
//       clu.func.FW.translation.serverInit API
// 
// NOTE: if the function is called more than once in the same script
//       execution, or if the init is done unserializing the data previously
//       extracted server side, it will behave as follows:
//       - if it's called with the same parameters "_P.saModulesUID" and
//         "_P.saLangCodes" as the first time it was called, then it just
//         returns doing nothing
//       - if it's called with different parameters, then an exception is
//         thrown, to avoid boring hard-to-find bugs
// -------------------------------------------------------------------------
clu.func.FW.translation.clientInit = function(_P)
{
  var _L = {
    sFunctionName: 'clu.func.FW.translation.clientInit',
    oaParDescr: [{id: 'saModulesUID', defVal: null},
                 {id: 'saLangCodes', defVal: null}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  // ---------------------------------------------------------------------
  // params must be both null, or no-one
  // ---------------------------------------------------------------------
  if ((_P.saModulesUID == null || _P.saLangCodes == null)
      && _P.saModulesUID != _P.saLangCodes)
  {
    clu.func.FW.common.throwExc(_L.sFunctionName + ' -'
                              + ' the parameters _P.saModulesUID and _P.saLangCodes must be both null or no-one null');
  }
  
  // ---------------------------------------------------------------------
  // checking multiple initialization
  // ---------------------------------------------------------------------
  if (clu.func.FW.translation.func.checkMultipleInit({saModulesUID: _P.saModulesUID,
                                                      saLangCodes: _P.saLangCodes}))
  {
    return;
  }
  
  // ---------------------------------------------------------------------
  // check if there are client side fields containing preloaded serialized
  // data
  // ---------------------------------------------------------------------
  _L.sTranslationsVars_Serialized = '';
  _L.iCount = 0;
  _L.oField = nlapiGetField(clu.func.FW.translation.cnst.TranslationsSerializedFields_Prefix + _L.iCount);
  while (_L.oField != null)
  {
    // looping until the last available field
    _L.sTranslationsVars_Serialized += nlapiGetFieldValue(clu.func.FW.translation.cnst.TranslationsSerializedFields_Prefix + _L.iCount);
    _L.iCount++;
    _L.oField = nlapiGetField(clu.func.FW.translation.cnst.TranslationsSerializedFields_Prefix + _L.iCount);
  }
  // ---------------------------------------------------------------------
  if (_L.sTranslationsVars_Serialized != '')
  {
    // ---------------------------------------------------------------------
    // using preloaded serialized data to init engine
    // ---------------------------------------------------------------------
    _L.oTranslationsVars = JSON.parse(_L.sTranslationsVars_Serialized);
    clu.func.FW.translation.vars.saModulesUID = _L.oTranslationsVars.saModulesUID;
    clu.func.FW.translation.vars.saLangCodes = _L.oTranslationsVars.saLangCodes;
    clu.func.FW.translation.vars.oTranslations = _L.oTranslationsVars.oTranslations;
    clu.func.FW.translation.vars.bInitialized = true;
    clu.func.FW.translation.vars.bLoadedByServer = true;
    
    // ---------------------------------------------------------------------
    // checking compatibility with server-side preloaded initialization
    // ---------------------------------------------------------------------
    clu.func.FW.translation.func.checkMultipleInit({saModulesUID: _P.saModulesUID,
                                                    saLangCodes: _P.saLangCodes});
  }
  else
  {
    // ---------------------------------------------------------------------
    // params must be both specified
    // ---------------------------------------------------------------------
    if (_P.saModulesUID == null
        || _P.saLangCodes == null)
    {
      clu.func.FW.common.throwExc(_L.sFunctionName + ' -'
                                + ' the parameters _P.saModulesUID and _P.saLangCodes must be specified since no preloaded serialized data was found');
    }
    
    // ---------------------------------------------------------------------
    // initialize library variables, loading data from DB
    // ---------------------------------------------------------------------
    clu.func.FW.translation.vars.saModulesUID = _P.saModulesUID;
    clu.func.FW.translation.vars.saLangCodes = _P.saLangCodes;
    clu.func.FW.translation.vars.oTranslations =
            clu.func.FW.translation.func.loadTranslations({saModulesUID: _P.saModulesUID,
                                                           saLangCodes: _P.saLangCodes});
    clu.func.FW.translation.vars.bInitialized = true;
    clu.func.FW.translation.vars.bLoadedByServer = false;
  }
  // ---------------------------------------------------------------------
}

// -------------------------------------------------------------------------
// This API will serialize the engine init status to the page object
// specified (parameter "_P.oPageObj"), so that it will be automatically
// loaded client-side calling clu.func.FW.translation.clientInit.
// If the clu.func.FW.translation.serverInit is called specifying the
// _P.oPageObj parameter, this function must not be called anymore,
// otherwise an error is thrown by the platform, specifying that the added
// fields ID are duplicated
// -------------------------------------------------------------------------
clu.func.FW.translation.serverWriteToPage = function(_P)
{
  var _L = {
    sFunctionName: 'clu.func.FW.translation.serverWriteToPage',
    oaParDescr: [{id: 'oPageObj', defVal: null},
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'begin'
                                    + '; _P.oPageObj = ' + _P.oPageObj});
  
  if (!clu.func.FW.translation.vars.bInitialized)
  {
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName,
                                  sMsg: 'warning: engine not initialized, returning'});
    return;
  }
  
  _L.oTranslationsVars = {
    saModulesUID: clu.func.FW.translation.vars.saModulesUID,
    saLangCodes: clu.func.FW.translation.vars.saLangCodes,
    oTranslations: clu.func.FW.translation.vars.oTranslations
  };
  _L.sTranslationsVars_Serialized = JSON.stringify(_L.oTranslationsVars);
  _L.oPageObj = _P.oPageObj;
  clu.func.FW.string.chunkCallback({sString: _L.sTranslationsVars_Serialized,
                                    nSize: 90000,
                                    oCallback: function(_P) {
                                      _L.sFieldId = clu.func.FW.translation.cnst.TranslationsSerializedFields_Prefix + _P.iCount;
                                      _L.oPageObj.addField(_L.sFieldId, 'longtext', _L.sFieldId)
                                                 .setDisplayType('hidden')
                                                 .setDefaultValue(_P.sChunk);
                                    }});
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'end'});
}




// ************************************************************************************************************************
// PRIVATE FUNCTIONS
// ************************************************************************************************************************

// -------------------------------------------------------------------------
// Checks if the engine init function has already been called: in that case
// checks if the new parameters are the same as the previously used,
// otherwise it throws an error.
// 
// Returns true if the engine has already been initialized before,
// false otherwise.
// -------------------------------------------------------------------------
clu.func.FW.translation.func.checkMultipleInit = function(_P)
{
  var _L = {
    sFunctionName: 'clu.func.FW.translation.func.checkMultipleInit',
    oaParDescr: [{id: 'saModulesUID'},
                 {id: 'saLangCodes'},
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'begin'
                                    + '; _P.saModulesUID = ' + _P.saModulesUID
                                    + '; _P.saLangCodes = ' + _P.saLangCodes});
  
  if (clu.func.FW.translation.vars.bInitialized)
  {
    if (_P.saModulesUID == null && _P.saLangCodes == null)
    {
      // it's a client-side init, and the init has been done
      // through unserialization of server-side preloaded data
      return true;
    }
    
    // checking saModulesUID param
    if (!clu.func.FW.array.equal({oaArray1: _P.saModulesUID,
                                  oaArray2: clu.func.FW.translation.vars.saModulesUID}))
    {
      clu.func.FW.common.throwExc(_L.sFunctionName + ' -'
                                + ' multiple initialization with different params (_P.saModulesUID = [' + _P.saModulesUID.join(',') + ']'
                                + ', clu.func.FW.translation.vars.saModulesUID = [' + clu.func.FW.translation.vars.saModulesUID.join() + '])');
    }
    // checking saLangCodes param
    if (!clu.func.FW.array.equal({oaArray1: _P.saLangCodes,
                                  oaArray2: clu.func.FW.translation.vars.saLangCodes}))
    {
      clu.func.FW.common.throwExc(_L.sFunctionName + ' -'
                                + ' multiple initialization with different params (_P.saLangCodes = [' + _P.saLangCodes.join(',') + ']'
                                + ', clu.func.FW.translation.vars.saLangCodes = [' + clu.func.FW.translation.vars.saLangCodes.join() + '])');
    }
    
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName,
                                  sMsg: 'the engine has already been initialized, returning true'});
    return true;
  }
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'end, returning false'});
  return false;
}

// -------------------------------------------------------------------------
// loads the labels from DB and returns a data struct ready to be stored
// into clu.func.FW.translation.vars.oTranslations
// -------------------------------------------------------------------------
clu.func.FW.translation.func.loadTranslations = function(_P)
{
  var _L = {
    sFunctionName: 'clu.func.FW.translation.func.loadTranslations',
    oaParDescr: [{id: 'saModulesUID'},
                 {id: 'saLangCodes'},
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'begin'
                                    + '; _P.saModulesUID = ' + _P.saModulesUID
                                    + '; _P.saLangCodes = ' + _P.saLangCodes});
  
  if (_P.saModulesUID.length != 1
      || _P.saLangCodes.length != 1)
  {
    clu.func.FW.common.throwExc(_L.sFunctionName + ' - unimplemented: saModulesUID or saLangCodes length is != 1'
                              + ' (_P.saModulesUID = [' + _P.saModulesUID + '], _P.saLangCodes = [' + _P.saLangCodes + '])');
  }
  
  // ---------------------------------------------------------------------
  // init variables for data extraction
  // ---------------------------------------------------------------------
  _L.sModuleUID = _P.saModulesUID[0];
  _L.sLangCode = _P.saLangCodes[0];
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'params OK, going to extract data'});
  // ---------------------------------------------------------------------
  // load translations from DB
  // ---------------------------------------------------------------------
  _L.oaRst_Translation = clu.tab.FW.Translation.proxy.getRecord({sModuleUID: _L.sModuleUID,
                                                                 sLangCode: _L.sLangCode});
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'extracted records length = ' + _L.oaRst_Translation.length});
  
  // ---------------------------------------------------------------------
  // building final struct
  // ---------------------------------------------------------------------
  _L.oTranslations = {
    oMap_Modules_LblCount: {},
    oMap_ModulesLangs_LblCount: {},
    oMap_Labels: {}
  };
  for (_L.iCount = 0; _L.iCount < _L.oaRst_Translation.length; _L.iCount++)
  {
    // ---------------------------------------------------------------------
    // read values from DB
    // ---------------------------------------------------------------------
    _L.sModuleUID = _L.oaRst_Translation[_L.iCount].getValue(clu.tab.FW.Translation.fields.ModuleUID.id);
    _L.sLangCode = _L.oaRst_Translation[_L.iCount].getValue(clu.tab.FW.Translation.fields.NSLangCode.id);
    _L.sLabelUID = _L.oaRst_Translation[_L.iCount].getValue(clu.tab.FW.Translation.fields.LabelUID.id);
    _L.sTranslation = _L.oaRst_Translation[_L.iCount].getValue(clu.tab.FW.Translation.fields.Translation.id);
    _L.sModuleLang_Key = _L.sModuleUID + clu.func.FW.translation.cnst.ModuleLangSeparator + _L.sLangCode;
    
    // ---------------------------------------------------------------------
    // build oMap_Modules_LblCount member
    // ---------------------------------------------------------------------
    if (typeof(_L.oTranslations.oMap_Modules_LblCount[_L.sModuleUID]) == 'undefined')
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'oMap_Modules_LblCount - creating entry for module "' + _L.sModuleUID + '"'});
      _L.oTranslations.oMap_Modules_LblCount[_L.sModuleUID] = 0;
    }
    // ---------------------------------------------------------------------
    
    // ---------------------------------------------------------------------
    // build oMap_ModulesLangs_LblCount member
    // ---------------------------------------------------------------------
    if (typeof(_L.oTranslations.oMap_ModulesLangs_LblCount[_L.sModuleLang_Key]) == 'undefined')
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'oMap_ModulesLangs_LblCount - creating entry for module/lang pair "' + _L.sModuleLang_Key + '"'});
      _L.oTranslations.oMap_ModulesLangs_LblCount[_L.sModuleLang_Key] = 0;
    }
    // ---------------------------------------------------------------------
    
    // ---------------------------------------------------------------------
    // build oMap_Labels member
    // ---------------------------------------------------------------------
    if (typeof(_L.oTranslations.oMap_Labels[_L.sModuleUID]) == 'undefined')
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'oMap_Labels - creating entry for module "' + _L.sModuleUID + '"'});
      _L.oTranslations.oMap_Labels[_L.sModuleUID] = {};
    }
    // ---------------------------------------------------------------------
    if (typeof(_L.oTranslations.oMap_Labels[_L.sModuleUID][_L.sLangCode]) == 'undefined')
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'oMap_Labels - creating entry for module "' + _L.sModuleUID + '", lang code = "' + _L.sLangCode + '"'});
      _L.oTranslations.oMap_Labels[_L.sModuleUID][_L.sLangCode] = {};
    }
    // ---------------------------------------------------------------------
    if (typeof(_L.oTranslations.oMap_Labels[_L.sModuleUID][_L.sLangCode][_L.sLabelUID]) != 'undefined')
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'oMap_Labels - warning: multiple records found for'
                                        + ' _L.sModuleUID = ' + _L.sModuleUID
                                        + ', _L.sLangCode = ' + _L.sLangCode
                                        + ', _L.sLabelUID = ' + _L.sLabelUID});
    }
    else
    {
      _L.oTranslations.oMap_Modules_LblCount[_L.sModuleUID]++;
      _L.oTranslations.oMap_ModulesLangs_LblCount[_L.sModuleLang_Key]++;
    }
    // ---------------------------------------------------------------------
    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName,
                                  sMsg: 'oMap_Labels - setting definitive translation'
                                      + ' _L.sModuleUID = ' + _L.sModuleUID
                                      + ', _L.sLangCode = ' + _L.sLangCode
                                      + ', _L.sLabelUID = ' + _L.sLabelUID
                                      + ', _L.sTranslation = ' + _L.sTranslation});
    _L.oTranslations.oMap_Labels[_L.sModuleUID][_L.sLangCode][_L.sLabelUID] = _L.sTranslation;
    // ---------------------------------------------------------------------
  }
  
  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'end'
                                    + '; _L.oTranslations.oMap_Modules_LblCount = ' + JSON.stringify(_L.oTranslations.oMap_Modules_LblCount)
                                    + '; _L.oTranslations.oMap_ModulesLangs_LblCount = ' + JSON.stringify(_L.oTranslations.oMap_ModulesLangs_LblCount)});
  
  return _L.oTranslations;
}


clu.func.FW.common = new Object();

// -----------------------------------------------------------
// come la buildObjectStruct, ma utilizzata esclusivamente per
// la costruzione dell'oggetto _P all'ingresso delle funzioni
// TODO_AV: ELIMINARE IL PARAMETRO p_bRestituisciTuttiParamOriginali
// -----------------------------------------------------------
clu.func.FW.common.buildParamStruct = function(p_oOrigParamMap,
                                               p_oaParamsDescriptor,
                                               p_bRestituisciTuttiParamOriginali) {
  return clu.func.FW.common.buildObjectStruct(p_oOrigParamMap, p_oaParamsDescriptor, p_bRestituisciTuttiParamOriginali);
}

// -----------------------------------------------------------
// p_oOrigParamMap = hashtable in cui ogni coppia e' composta da:
//                        - chiave = id parametro
//                        - valore = valore parametro
// p_oaParamsDescriptor = array di Object composti ognuno da:
//                        . id = id parametro
//                        . defVal = valore di default per il parametro
//                                    (se default non specificato, il
//                                    parametro e' obbligatorio e verra'
//                                    lanciata un'eccezione se non e'
//                                    contenuto in p_oOrigParamMap)
// p_bRestituisciTuttiParamOriginali = se impostata a true, la struct
//                                    restituita conterra' anche i
//                                    membri originali presenti in
//                                    p_oOrigParamMap, ma non specificati
//                                    in p_oaParamsDescriptor
// 
// restituisce una struct simile a p_oOrigParamMap, ma con solo i
// parametri specificati in p_oaParamsDescriptor (se
// p_bRestituisciTuttiParamOriginali vale false o non e' valorizzato);
// se i parametri non obbligatori non sono stati specificati in
// p_oOrigParamMap, vengono caricati con il valore di default preso da
// p_oaParamsDescriptor
// -----------------------------------------------------------
clu.func.FW.common.buildObjectStruct = function(p_oOrigParamMap,
                                                p_oaParamsDescriptor,
                                                p_bRestituisciTuttiParamOriginali) {
  // se la funzione non ha parametri, evito che mi siano passati valori null
  if (typeof(p_oOrigParamMap) === 'undefined' || p_oOrigParamMap === null)
  {
    p_oOrigParamMap = new Object();
  }
  if (typeof(p_oaParamsDescriptor) === 'undefined' || p_oaParamsDescriptor === null)
  {
    p_oaParamsDescriptor = new Object();
  }
  
  var _L = new Object();
  _L.oReturnMap = new Object();
  
  for (_L.iCount = 0; _L.iCount < p_oaParamsDescriptor.length; _L.iCount++)
  {
    _L.oParamVal = null;

    if (typeof(p_oOrigParamMap[p_oaParamsDescriptor[_L.iCount].id]) === 'undefined')
    {
      // il parametro NON e' stato passato alla funzione: verifico se esiste un valore di default
      if (typeof(p_oaParamsDescriptor[_L.iCount].defVal) === 'undefined')
      {
        // non esiste un valore di default => errore
        clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('Parametro obbligatorio non specificato') + ': ' + p_oaParamsDescriptor[_L.iCount].id
                                  + '\nPARAMS DESC: ' + clu.func.FW.debug.dumpProps({oObj: p_oaParamsDescriptor}));
      }
      
      _L.oParamVal = p_oaParamsDescriptor[_L.iCount].defVal;
    }
    else
    {
      // il parametro e' stato passato alla funzione: carico quel valore
      _L.oParamVal = p_oOrigParamMap[p_oaParamsDescriptor[_L.iCount].id];
    }
    
    // associo parametro -> valore
    _L.oReturnMap[p_oaParamsDescriptor[_L.iCount].id] = _L.oParamVal;
  }
  
  // se richiesto, aggiungo anche i membri nella struct originale,
  // ma non specificati in p_oaParamsDescriptor
  if (p_bRestituisciTuttiParamOriginali)
  {
    for (_L.sKey in p_oOrigParamMap)
    {
      if (typeof(_L.oReturnMap[_L.sKey]) === 'undefined')
      {
        _L.oReturnMap[_L.sKey] = p_oOrigParamMap[_L.sKey];
      }
    }
  }
  
  return _L.oReturnMap;
}

clu.func.FW.common.getLbl_DEPRECATED = function(p_sIdLbl) {
  return clu.func.FW.common.getLbl({sLbl: p_sIdLbl});
}

clu.func.FW.common.getLbl = function(_P) {
  // NOTA: le seguenti prime righe di codice sono utilizzate
  //       per permettere la chiamata "rapida" alla funzione
  //       (cioe' con unico parametro = ID label)
  if (typeof(_P) == 'string')
  {
    return clu.func.FW.common.getLbl_DEPRECATED(_P);
  }

  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sLbl'}, // id label da estrarre
                            {id: 'sReplace_X', defVal: null}, // prima di restituire la stringa, sostituisce tutte
                                                             // le occorrenze della stringa '__X__' con il valore
                                                             // specificato
                            {id: 'sReplace_Y', defVal: null}, // prima di restituire la stringa, sostituisce tutte
                                                             // le occorrenze della stringa '__Y__' con il valore
                                                             // specificato
                            {id: 'sReplace_Z', defVal: null}, // prima di restituire la stringa, sostituisce tutte
                                                             // le occorrenze della stringa '__Z__' con il valore
                                                             // specificato
                            {id: 'sReplace_A', defVal: null}, // prima di restituire la stringa, sostituisce tutte
                                                             // le occorrenze della stringa '__A__' con il valore
                                                             // specificato
                            {id: 'sReplace_B', defVal: null}, // prima di restituire la stringa, sostituisce tutte
                                                             // le occorrenze della stringa '__B__' con il valore
                                                             // specificato
                            {id: 'sReplace_C', defVal: null}, // prima di restituire la stringa, sostituisce tutte
                                                             // le occorrenze della stringa '__C__' con il valore
                                                             // specificato
                            {id: 'oaReplacePars', defVal: []} // prima di restituire la label, sostituisce tutti i parametri specificati;
                                                              // oaReplacePars e' array di object in cui ogni elemento e' costituito da:
                                                              //    ._find (puo' essere una normale stringa o un'espressione regolare)
                                                              //    ._replace
                                                              //    NOTA: l'underscore nei nomi dei membri e' necessario per non
                                                              //          sovrascrivere funzioni/proprieta' standard di javascript
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.sLabel = clu.func.FW.translation.translate({sLblUID: _P.sLbl});
  
  // prima di restituire la label, eseguo il replace dei parametri specificati
  for (_L.iCount_RepPars = 0; _L.iCount_RepPars < _P.oaReplacePars.length; _L.iCount_RepPars++)
  {
    _L.sLabel = _L.sLabel.replace(_P.oaReplacePars[_L.iCount_RepPars]._find,
                                  _P.oaReplacePars[_L.iCount_RepPars]._replace);
  }
  
  // eseguo il replace di '__X__'
  if (_P.sReplace_X != null)
  {
    _L.sLabel = _L.sLabel.replace(/__X__/g, _P.sReplace_X);
  }
  
  // eseguo il replace di '__Y__'
  if (_P.sReplace_Y != null)
  {
    _L.sLabel = _L.sLabel.replace(/__Y__/g, _P.sReplace_Y);
  }

  // eseguo il replace di '__Z__'
  if (_P.sReplace_Z != null)
  {
    _L.sLabel = _L.sLabel.replace(/__Z__/g, _P.sReplace_Z);
  }

  // eseguo il replace di '__A__'
  if (_P.sReplace_A != null)
  {
    _L.sLabel = _L.sLabel.replace(/__A__/g, _P.sReplace_A);
  }

  // eseguo il replace di '__B__'
  if (_P.sReplace_B != null)
  {
    _L.sLabel = _L.sLabel.replace(/__B__/g, _P.sReplace_B);
  }

  // eseguo il replace di '__C__'
  if (_P.sReplace_C != null)
  {
    _L.sLabel = _L.sLabel.replace(/__C__/g, _P.sReplace_C);
  }

  return _L.sLabel;
}

clu.func.FW.common.throwExc = function(p_sMessage, p_sCode) {
  if (!p_sCode)
    p_sCode = '-1';

  var oExc = nlapiCreateError(p_sCode, p_sMessage);
  //if (!oExc.toString)
  //{
  //  oExc.toString = function() {
  //    return this.getDetails();
  //  }
  //}
  throw oExc;
}

clu.func.FW.common.exceptionToString = function(p_oExc) {
  try {
    return p_oExc.getCode != null ? p_oExc.getCode() + ': ' + p_oExc.getDetails() : 'Error: ' + (p_oExc.message != null ? p_oExc.message : p_oExc);
  } catch (oExc1) {
    try {
      return p_oExc.toString();
    } catch (oExc2) {
      return '' + p_oExc;
    }
  }
}

clu.func.FW.common.getExceptionMessage = function(p_oExc) {
  try {
    return p_oExc.getDetails != null ? p_oExc.getDetails() : 'Error: ' + (p_oExc.message != null ? p_oExc.message : ''+p_oExc.toString());
  } catch (oExc1) {
    try {
      return p_oExc.toString();
    } catch (oExc2) {
      return '' + p_oExc;
    }
  }
}

clu.func.FW.common.getExceptionCode = function(p_oExc) {
  var sCode = '-1';
  try {
    sCode = p_oExc.getCode();
  } catch (oExc1) {
  }
  return sCode;
}

clu.func.FW.common.gestisciExcEvt = function(p_oExc, p_bDebug, p_bSuppressRethrowExc, p_bSendMailToAdmins) {
  var oExc;
  var sMsg = null;
  
  // per esecuzioni da UI
  try { alert(clu.func.FW.common.getLbl('Eccezione non gestita. Contattare l\'amministratore di sistema.')); } catch (oExc) { }
  // per esecuzioni in background
  try { nlapiLogExecution('ERROR', clu.func.FW.common.getLbl('Eccezione non gestita. Contattare l\'amministratore di sistema.'), ''); } catch (oExc) { }
  sMsg = '';
  try {
    sMsg = p_oExc.getCode != null ? p_oExc.getCode() + ': ' + p_oExc.getDetails() : 'Error: ' + (p_oExc.message != null ? p_oExc.message : p_oExc);
    //sMsg = p_oExc.getCode() + '\n' + p_oExc.getDetails();
  } catch (oExc0) {
    try {
      sMsg = clu.func.FW.debug.dumpProps({oObj: p_oExc,
                                          nRecursionMaxLevel: 0,
                                          bLogOnServer: true,
                                          sLogLevel: 'ERROR'});
    } catch (oExc1) {
      try {
        sMsg = p_oExc.toString();
      } catch (oExc2) {
        try {
          sMsg = p_oExc.stackTrace.toString();
        } catch (oExc3) {
          try {
            sMsg = p_oExc.stackTrace;
          } catch (oExc4) {
            sMsg = null;
          }
        }
      }
    }
  }
  if (sMsg == null || sMsg == 'undefined')
  {
    sMsg = 'unknown exception';
  }
  nlapiLogExecution('ERROR', 'exception details', sMsg);
  
  if (p_bSendMailToAdmins)
  {
    var sEmailSubject = 'unhandled exception';
    try { sEmailSubject += ', in execution context = ' + nlapiGetContext().getExecutionContext(); } catch (oExc) { }
    try { sEmailSubject += ', in script ID = ' + nlapiGetContext().getScriptId(); } catch (oExc) { }
    try { sEmailSubject += ', in deployment ID = ' + nlapiGetContext().getDeploymentId(); } catch (oExc) { }
    clu.func.FW.email.sendEmailToAdmins({sSubject: sEmailSubject,
                                         sMessage: sMsg});
  }

  if (typeof(p_bDebug) !== 'undefined' && p_bDebug === true)
  {
    // per esecuzioni da UI
    try {
      clu.func.FW.debug.dumpProps({oObj: p_oExc,
                                   nRecursionMaxLevel: 1,
                                   bLogOnClient: true});
    } catch (oExc) {
      // do nothing
    }
  }

  if (!p_bSuppressRethrowExc)
  {
    // rilancio eccezione
    clu.func.FW.common.throwExc('unhandled error');
  }
}

clu.func.FW.common.gestisciExcSchTask = function(p_oExc, p_bDebug) {
  clu.func.FW.common.gestisciExcEvt(p_oExc, p_bDebug, true, true);
}

// funzione init per il framework, da richiamare all'inizio di qualisasi
// funzione evento (tranne per quelli client, per cui chiamare solo in PageInit)
clu.func.FW.common.init__ALREADY_INVOKED = false;
clu.func.FW.common.init = function() {
  if (clu.func.FW.common.init__ALREADY_INVOKED)
  {
    return;
  }
  
  clu.func.FW.common.initDbgStruct();
  clu.func.FW.common.init__ALREADY_INVOKED = true;
}

// inizializza la struttura clu.cnst.debug
// tutti i parametri sono utilizzati dalla ricorsione,
// quindi occorre chiamarla senza arguments
clu.func.FW.common.initDbgStruct = function(p_oCurrNode, p_baConvAll) {
  if (!p_oCurrNode)
  {
    p_oCurrNode = clu.cnst.debug;
  }
  
  var bConvAllTrue = false;
  if (typeof(p_oCurrNode.all) !== 'undefined')
  {
    if (p_oCurrNode.all === true)
    {
      //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> p_oCurrNode.all=true', '');
      bConvAllTrue = true;
    }
  }
  var bConvAllFalse = false;
  if (typeof(p_oCurrNode.none) !== 'undefined')
  {
    if (p_oCurrNode.none === true)
    {
      //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> p_oCurrNode.none=true', '');
      bConvAllFalse = true;
    }
  }
  if (p_baConvAll != null)
  {
    if (p_baConvAll[0])
    {
      //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> p_baConvAll[0]=true', '');
      bConvAllTrue = true;
    }
    if (p_baConvAll[1])
    {
      //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> p_baConvAll[1]=true', '');
      bConvAllFalse = true;
    }
  }
  
  for (var sCurrIndex in p_oCurrNode)
  {
    // puo' essere un object o un boolean
    if (typeof(p_oCurrNode[sCurrIndex]) === 'object')
    {
      //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> scendo di un livello di ricorsione', '');
      // ricorsione
      p_oCurrNode[sCurrIndex] = clu.func.FW.common.initDbgStruct(p_oCurrNode[sCurrIndex], new Array(bConvAllTrue, bConvAllFalse));
    }
    else if (typeof(p_oCurrNode[sCurrIndex]) === 'boolean' && (bConvAllTrue || bConvAllFalse))
    {
      //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> analizzo elemento corrente: ' + sCurrIndex + '=' + p_oCurrNode[sCurrIndex], '');

      if (bConvAllTrue)
        p_oCurrNode[sCurrIndex] = true;
      else if (bConvAllFalse)
        p_oCurrNode[sCurrIndex] = false;

      //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> elemento corrente analizzato: ' + sCurrIndex + '=' + p_oCurrNode[sCurrIndex], '');
    }
    else
    {
      //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> qualcosa non va: ' + p_oCurrNode[sCurrIndex] + '=' + typeof(p_oCurrNode[sCurrIndex]), '');
      // do nothing
    }
  }
  
  //nlapiLogExecution('DEBUG', 'clu.func.FW.common.initDbgStruct -> salgo di un livello di ricorsione', '');
  return p_oCurrNode;
}

clu.func.FW.common.isNull = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oObj2Check'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  if (_P.oObj2Check === null && _P.oObj2Check !== '' && _P.oObj2Check !== 0)
  {
    return true;
  }
  
  return false;
}

clu.func.FW.common.getAllColsIdFromTabStruct = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oTabStruct'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.saAllColsId = new Array();
  
  for (_L.sColIdx in _P.oTabStruct)
  {
    _L.saAllColsId.push(_P.oTabStruct[_L.sColIdx].id);
  }
  
  return _L.saAllColsId;
}


//// =====================================================================
//// (RI)DEFINIZIONE DI ALCUNE FUNZIONI SU OGGETTI JS / NS
//// =====================================================================
//if (!nlobjResponse.prototype.toString)
//{
//  nlobjResponse.prototype.toString = function()
//  {
//    var sToString = 'HTTP ' + this.getCode() + '\r\n';
//    var saHeaders = this.getAllHeaders();
//    for (var iCount_Headers = 0; iCount_Headers < saHeaders.length; iCount_Headers++)
//    {
//      var saHeadersValues = this.getHeaders(saHeaders[iCount_Headers]);
//      for (var iCount_HeadersValues = 0; iCount_HeadersValues < saHeadersValues.length; iCount_HeadersValues++)
//      {
//        sToString += saHeaders[iCount_Headers] + ': ' + saHeadersValues[iCount_HeadersValues] + '\r\n';
//      }
//    }
//
//    sToString += '\r\n' + this.getBody();
//    
//    return sToString;
//  };
//}




// =====================================================================
// FUNZIONI DA DEFINIRE MEGLIO
// =====================================================================
// -------------------------------------------------------
// al momento viene utilizzata in tutti qegli script che non
// hanno un parametro specifico di VerboseDebug, quindi
// caricano la varibile .bVerboseDebug con il valore
// restituito da questa funzione
// -------------------------------------------------------
clu.func.FW.common.getGlobalVerboseDebug = function()
{
  var _L = new Object();
  
  return clu.func.FW.common.isCluAdminEmail(nlapiGetContext().getEmail());
}
// -------------------------------------------------------
// restituisce true se l'indirizzo email specificato e' tra
// quelli "global admin"
// -------------------------------------------------------
clu.func.FW.common.isCluAdminEmail = function(p_sEmail)
{
  var _L = new Object();
  
  _L.sEmail = p_sEmail;
  if (!_L.sEmail)
  {
    _L.sEmail = '';
  }
  
  return ((_L.sEmail.indexOf('@clustin.com') > 0) || (_L.sEmail.indexOf('@glowest.it') > 0));
}

clu.cnst.IL = {};
clu.func.IL = {};
clu.tab.IL = {};
clu.form.IL = {};
clu.proc.IL = {};
clu.wiz.IL = {};
clu.por.IL = {};
clu.sui.IL = {};
clu.upd.IL = {};
clu.entfld.IL = {};
clu.itemfld.IL = {};
clu.tranbodyfld.IL = {};
clu.trancolfld.IL = {};
clu.otherfld.IL = {};
clu.inst.IL = {};


// ----------------------------------------------------------
// ALTRE COSTANTI
// ----------------------------------------------------------
clu.cnst.debug.IL = {};
clu.cnst.debug.IL.all = false;
clu.cnst.debug.IL.none = false;
clu.cnst.debug.IL.Transaction = true;
clu.cnst.debug.IL.Entity = true;
clu.cnst.debug.IL.SalesTaxItem = true;
clu.cnst.debug.IL.WizardBankFlows = true;
clu.cnst.debug.IL.WizardOutstandingDebt = true;
clu.cnst.debug.IL.WizardVatSettlement = true;
clu.cnst.debug.IL.WizardBillSalesOrders = true;
clu.cnst.debug.IL.WizardBlacklist = true;
clu.cnst.debug.IL.WizardWhtDeclaration = true;
clu.cnst.debug.IL.WizardAnnualTranDecl = true;
clu.cnst.debug.IL.WizardIntra = true;
clu.cnst.debug.IL.BSReclassification = true;
clu.cnst.debug.IL.SuiPrinBalanceSheet = true;
// ----------------------------------------------------------
// SOVRASCRITTURA COSTANTI ALTRI LIVELLI
// ----------------------------------------------------------
clu.cnst.loadLabels = false;



// ----------------------------------------------------------
// CUSTOM ENTITY FIELDS
// ----------------------------------------------------------
clu.entfld.IL.FiscalCode = {};
clu.entfld.IL.FiscalCode.id = 'custentity_clu_il1';
clu.entfld.IL.BankDetails = {};
clu.entfld.IL.BankDetails.id = 'custentity_clu_il2';
clu.entfld.IL.SubjectToVAT = {};
clu.entfld.IL.SubjectToVAT.id = 'custentity_clu_il3';
clu.entfld.IL.LastName_LR = {};
clu.entfld.IL.LastName_LR.id = 'custentity_clu_il7';
clu.entfld.IL.FirstName_LR = {};
clu.entfld.IL.FirstName_LR.id = 'custentity_clu_il8';
clu.entfld.IL.FiscalCode_LR = {};
clu.entfld.IL.FiscalCode_LR.id = 'custentity_clu_il9';
clu.entfld.IL.Gender_LR = {};
clu.entfld.IL.Gender_LR.id = 'custentity_clu_il4';
clu.entfld.IL.PlaceOfBirth_LR = {};
clu.entfld.IL.PlaceOfBirth_LR.id = 'custentity_clu_il6';
clu.entfld.IL.DateOfBirth_LR = {};
clu.entfld.IL.DateOfBirth_LR.id = 'custentity_clu_il5';
clu.entfld.IL.CompanyBank = {};
clu.entfld.IL.CompanyBank.id = 'custentity_clu_il12';
// Campi per discriminare form individual o company
clu.entfld.IL.DefaultFormCompany = {};
clu.entfld.IL.DefaultFormCompany.id = 'custentity_clu_il10';
clu.entfld.IL.DefaultFormIndividual = {};
clu.entfld.IL.DefaultFormIndividual.id = 'custentity_clu_il11';
//Fields to the representative of the company
clu.entfld.IL.IsRepresentativeOfCompany = {};
clu.entfld.IL.IsRepresentativeOfCompany.id = 'custentity_clu_il18';
clu.entfld.IL.PositionCode_ROC = {};
clu.entfld.IL.PositionCode_ROC.id = 'custentity_clu_il19';
clu.entfld.IL.StartDateOfProcedure_ROC = {};
clu.entfld.IL.StartDateOfProcedure_ROC.id = 'custentity_clu_il20';
clu.entfld.IL.EndDateOfProcedure_ROC = {};
clu.entfld.IL.EndDateOfProcedure_ROC.id = 'custentity_clu_il21';
clu.entfld.IL.PositionCodeDescription_ROC = {};
clu.entfld.IL.PositionCodeDescription_ROC.id = 'custentity_clu_il22';
clu.entfld.IL.EditableByAdmin = {};
clu.entfld.IL.EditableByAdmin.id = 'custentity_clu_il23';
clu.entfld.IL.EntityBank = {};
clu.entfld.IL.EntityBank.id = 'custentity_clu_il24';
clu.entfld.IL.PaymentMethodExt = {};
clu.entfld.IL.PaymentMethodExt.id = 'custentity_clu_il25';
clu.entfld.IL.BankFlowAuthorisation = {};
clu.entfld.IL.BankFlowAuthorisation.id = 'custentity_clu_il26';
clu.entfld.IL.BankFlowNotificationEmail = {};
clu.entfld.IL.BankFlowNotificationEmail.id = 'custentity_clu_il27';
clu.entfld.IL.IncludeInIntrastatDeclaration = {};
clu.entfld.IL.IncludeInIntrastatDeclaration.id = 'custentity_clu_il28';
clu.entfld.IL.isIndividualCompany = {};
clu.entfld.IL.isIndividualCompany.id = 'custentity_clu_il_is_individual_company';
clu.entfld.IL.excludeFromSpesometro = {};
clu.entfld.IL.excludeFromSpesometro.id = 'custentity_clu_il_excludefromspesometro';
clu.entfld.IL.tipologiaReddWht = {};
clu.entfld.IL.tipologiaReddWht.id = 'custentity_clu_il_tipologiareddwht';
clu.entfld.IL.isShippingCarrier = {};
clu.entfld.IL.isShippingCarrier.id = 'custentity_clu_il_is_shipping_carrier';
clu.entfld.IL.thirdIntEoriCode = {};
clu.entfld.IL.thirdIntEoriCode.id = 'custentity_clu_il_thirdint_eoricode';
clu.entfld.IL.thirdIntLastName = {};
clu.entfld.IL.thirdIntLastName.id = 'custentity_clu_il_thirdint_lastname';
clu.entfld.IL.thirdIntName = {};
clu.entfld.IL.thirdIntName.id = 'custentity_clu_il_thirdint_name';
clu.entfld.IL.thirdIntCompanyName = {};
clu.entfld.IL.thirdIntCompanyName.id = 'custentity_clu_il_thirdint_companyname';
clu.entfld.IL.thirdIntFiscalCode = {};
clu.entfld.IL.thirdIntFiscalCode.id = 'custentity_clu_il_thirdint_fiscalcode';
clu.entfld.IL.thirdIntVatRegNum = {};
clu.entfld.IL.thirdIntVatRegNum.id = 'custentity_clu_il_thirdint_vatregnumber';
clu.entfld.IL.thirdIntCountry = {};
clu.entfld.IL.thirdIntCountry.id = 'custentity_clu_il_thirdint_country';
clu.entfld.IL.fiscalReportLastName = {};
clu.entfld.IL.fiscalReportLastName.id = 'custentity_clu_il_fiscalrepr_last_name';
clu.entfld.IL.fiscalReportName = {};
clu.entfld.IL.fiscalReportName.id = 'custentity_clu_il_fiscalrepr_name';
clu.entfld.IL.fiscalReportCompanyName = {};
clu.entfld.IL.fiscalReportCompanyName.id = 'custentity_clu_il_fiscalrepr_companyname';
clu.entfld.IL.fiscalReportVatRegNum = {};
clu.entfld.IL.fiscalReportVatRegNum.id = 'custentity_clu_il_fiscalrepres_vatregnum';
clu.entfld.IL.stableOrganizationCountry = {};
clu.entfld.IL.stableOrganizationCountry.id = 'custentity_clu_il_stable_org_country';
clu.entfld.IL.stableOrganizationState = {};
clu.entfld.IL.stableOrganizationState.id = 'custentity_clu_il_stable_org_state';
clu.entfld.IL.stableOrganizationZip = {};
clu.entfld.IL.stableOrganizationZip.id = 'custentity_clu_il_stable_org_zip';
clu.entfld.IL.stableOrganizationCity = {};
clu.entfld.IL.stableOrganizationCity.id = 'custentity_clu_il_stable_org_city';
clu.entfld.IL.stableOrganizationAddress = {};
clu.entfld.IL.stableOrganizationAddress.id = 'custentity_clu_il_stable_org_address';
clu.entfld.IL.subjectToETransaction = {};
clu.entfld.IL.subjectToETransaction.id = 'custentity_clu_il_subject_to_etrans';
clu.entfld.IL.thirdIntermediate = {};
clu.entfld.IL.thirdIntermediate.id = 'custentity_clu_il_is_thirdintermediate';
clu.entfld.IL.fiscalRepresentative = {};
clu.entfld.IL.fiscalRepresentative.id = 'custentityclu_il_fiscal_representative';
clu.entfld.IL.stableOrganization = {};
clu.entfld.IL.stableOrganization.id = 'custentity_clu_il_stable_organization';
clu.entfld.IL.pec = {};
clu.entfld.IL.pec.id = 'custentity_clu_il_pec';
clu.entfld.IL.dontShowVatOnPrint = {};
clu.entfld.IL.dontShowVatOnPrint.id = 'custentity_clu_il_donotshowvat';
clu.entfld.IL.SDICode = {};
clu.entfld.IL.SDICode.id = 'custentity_clu_il_sdi_code';
clu.entfld.IL.EROICode = {};
clu.entfld.IL.EROICode.id = 'custentity_il_eori_code';
clu.entfld.IL.IPACode = {};
clu.entfld.IL.IPACode.id = 'custentity_clu_il_ipa_code';
clu.entfld.IL.vandorCategoryExt = {};
clu.entfld.IL.vandorCategoryExt.id = 'custentity_clu_aa1';
clu.entfld.IL.isCustomsVendor = {};
clu.entfld.IL.isCustomsVendor.id = 'custentity_clu_aa2';
clu.entfld.IL.ribaPayment = {};
clu.entfld.IL.ribaPayment.id = 'custentity_clu_il13';



// ----------------------------------------------------------
// CUSTOM ITEM FIELDS
// ----------------------------------------------------------
clu.itemfld.IL.GoodsServices = {};
clu.itemfld.IL.GoodsServices.id = 'custitem_clu_il1';
clu.itemfld.IL.CommodityServiceCode = {};
clu.itemfld.IL.CommodityServiceCode.id = 'custitem_clu_il2';
clu.itemfld.IL.IntrastatSuppUnitConvFactor = {};
clu.itemfld.IL.IntrastatSuppUnitConvFactor.id = 'custitem_clu_il3';
clu.itemfld.IL.ProductionPlace = {};
clu.itemfld.IL.ProductionPlace.id = 'custitem_clu_il4';



// ----------------------------------------------------------
// CUSTOM TRANSACTION BODY FIELDS
// ----------------------------------------------------------
clu.tranbodyfld.IL.FiscalCode = {};
clu.tranbodyfld.IL.FiscalCode.id = 'custbody_clu_il1';
clu.tranbodyfld.IL.DueDates = {};
clu.tranbodyfld.IL.DueDates.id = 'custbody_clu_il5';
clu.tranbodyfld.IL.DueDates_SerializedJSON = {};
clu.tranbodyfld.IL.DueDates_SerializedJSON.id = 'custbody_clu_il77';
clu.tranbodyfld.IL.ReferenceDate = {};
clu.tranbodyfld.IL.ReferenceDate.id = 'custbody_clu_il7';
clu.tranbodyfld.IL.ReferenceNum = {};
clu.tranbodyfld.IL.ReferenceNum.id = 'custbody_clu_il8';
clu.tranbodyfld.IL.ProgressiveNumWithinYear = {};
clu.tranbodyfld.IL.ProgressiveNumWithinYear.id = 'custbody_clu_il6';
clu.tranbodyfld.IL.IsDeliveryNote = {};
clu.tranbodyfld.IL.IsDeliveryNote.id = 'custbody_clu_il9';
clu.tranbodyfld.IL.IsShippingInvoice = {};
clu.tranbodyfld.IL.IsShippingInvoice.id = 'custbody_clu_il15';
clu.tranbodyfld.IL.RelatedDeliveryNotes = {};
clu.tranbodyfld.IL.RelatedDeliveryNotes.id = 'custbody_clu_il17';
clu.tranbodyfld.IL.CreditRelatedTransactions = {};
clu.tranbodyfld.IL.CreditRelatedTransactions.id = 'custbody_clu_il18';
clu.tranbodyfld.IL.RelatedDeliveryNotes_Print = {};
clu.tranbodyfld.IL.RelatedDeliveryNotes_Print.id = 'custbody_clu_il19';
clu.tranbodyfld.IL.TaxSummary = {};
clu.tranbodyfld.IL.TaxSummary.id = 'custbody_clu_il20';
clu.tranbodyfld.IL.TaxSummary_Serialized = {};
clu.tranbodyfld.IL.TaxSummary_Serialized.id = 'custbody_clu_il71';
clu.tranbodyfld.IL.IsECPurchase = {};
clu.tranbodyfld.IL.IsECPurchase.id = 'custbody_clu_il21';
clu.tranbodyfld.IL.IsNonECPurchase = {};
clu.tranbodyfld.IL.IsNonECPurchase.id = 'custbody_clu_il22';
clu.tranbodyfld.IL.Vendor_NonNationalPurchase = {};
clu.tranbodyfld.IL.Vendor_NonNationalPurchase.id = 'custbody_clu_il23';
clu.tranbodyfld.IL.Terms_Custom = {};
clu.tranbodyfld.IL.Terms_Custom.id = 'custbody_clu_il24';
clu.tranbodyfld.IL.IsECVendCred = {};
clu.tranbodyfld.IL.IsECVendCred.id = 'custbody_clu_il25';
clu.tranbodyfld.IL.IsNonECVendCred = {};
clu.tranbodyfld.IL.IsNonECVendCred.id = 'custbody_clu_il26';
clu.tranbodyfld.IL.EntityBank = {};
clu.tranbodyfld.IL.EntityBank.id = 'custbody_clu_il27';
clu.tranbodyfld.IL.CompanyBank = {};
clu.tranbodyfld.IL.CompanyBank.id = 'custbody_clu_il28';
clu.tranbodyfld.IL.IsRevChTransaction = {};
clu.tranbodyfld.IL.IsRevChTransaction.id = 'custbody_clu_il29';
clu.tranbodyfld.IL.MasterTranOfRevChGroup = {};
clu.tranbodyfld.IL.MasterTranOfRevChGroup.id = 'custbody_clu_il30';
clu.tranbodyfld.IL.Weight_Kg = {};
clu.tranbodyfld.IL.Weight_Kg.id = 'custbody_clu_il12';
clu.tranbodyfld.IL.NumberOfPackages = {};
clu.tranbodyfld.IL.NumberOfPackages.id = 'custbody_clu_il11';
clu.tranbodyfld.IL.TransportReason = {};
clu.tranbodyfld.IL.TransportReason.id = 'custbody_clu_il10';
clu.tranbodyfld.IL.VatSettlement = {};
clu.tranbodyfld.IL.VatSettlement.id = 'custbody_clu_il31';
clu.tranbodyfld.IL.ReverseChargeSchedTaskRef = {};
clu.tranbodyfld.IL.ReverseChargeSchedTaskRef.id = 'custbody_clu_il32';
clu.tranbodyfld.IL.ReverseChargeProcessing = {};
clu.tranbodyfld.IL.ReverseChargeProcessing.id = 'custbody_clu_il33';
clu.tranbodyfld.IL.NotificationMessages = {};
clu.tranbodyfld.IL.NotificationMessages.id = 'custbody_clu_il34';
clu.tranbodyfld.IL.IsCustomsBillOfEntry = {};
clu.tranbodyfld.IL.IsCustomsBillOfEntry.id = 'custbody_clu_il36';
clu.tranbodyfld.IL.SenderVendor = {};
clu.tranbodyfld.IL.SenderVendor.id = 'custbody_clu_il37';
clu.tranbodyfld.IL.CustomsBillOfEntryRef = {};
clu.tranbodyfld.IL.CustomsBillOfEntryRef.id = 'custbody_clu_il38';
clu.tranbodyfld.IL.DueDate_Custom = {};
clu.tranbodyfld.IL.DueDate_Custom.id = 'custbody_clu_il39';
clu.tranbodyfld.IL.DueDates_Serialized = {};
clu.tranbodyfld.IL.DueDates_Serialized.id = 'custbody_clu_il40';
clu.tranbodyfld.IL.ExcludeFromIALScripts_OnCreate = {};
clu.tranbodyfld.IL.ExcludeFromIALScripts_OnCreate.id = 'custbody_clu_il41';
clu.tranbodyfld.IL.ExcludeFromIALScripts_OnOther = {};
clu.tranbodyfld.IL.ExcludeFromIALScripts_OnOther.id = 'custbody_clu_il43';
clu.tranbodyfld.IL.ExcludeFromProtocolSearch = {};
clu.tranbodyfld.IL.ExcludeFromProtocolSearch.id = 'custbody_clu_il42';
clu.tranbodyfld.IL.ExcludeFromAnnualTranDecl = {};
clu.tranbodyfld.IL.ExcludeFromAnnualTranDecl.id = 'custbody_clu_il58';
clu.tranbodyfld.IL.ExcludeFromIntrastat = {};
clu.tranbodyfld.IL.ExcludeFromIntrastat.id = 'custbody_clu_il72';
clu.tranbodyfld.IL.ExcludeFromBlacklist = {};
clu.tranbodyfld.IL.ExcludeFromBlacklist.id = 'custbody_clu_il78';
clu.tranbodyfld.IL.TransactionCounterLink = {};
clu.tranbodyfld.IL.TransactionCounterLink.id = 'custbody_clu_il44';
clu.tranbodyfld.IL.EntityLastName = {};
clu.tranbodyfld.IL.EntityLastName.id = 'custbody_clu_il49';
clu.tranbodyfld.IL.EntityFirstName = {};
clu.tranbodyfld.IL.EntityFirstName.id = 'custbody_clu_il50';
clu.tranbodyfld.IL.EntityCompanyName = {};
clu.tranbodyfld.IL.EntityCompanyName.id = 'custbody_clu_il51';
clu.tranbodyfld.IL.EntityIsPerson = {};
clu.tranbodyfld.IL.EntityIsPerson.id = 'custbody_clu_il52';
clu.tranbodyfld.IL.EntityBillingCountryCode = {};
clu.tranbodyfld.IL.EntityBillingCountryCode.id = 'custbody_clu_il48';
clu.tranbodyfld.IL.EntityBillingCity = {};
clu.tranbodyfld.IL.EntityBillingCity.id = 'custbody_clu_il53';
clu.tranbodyfld.IL.EntityBillingAddress1 = {};
clu.tranbodyfld.IL.EntityBillingAddress1.id = 'custbody_clu_il54';
clu.tranbodyfld.IL.EntityBillingAddress2 = {};
clu.tranbodyfld.IL.EntityBillingAddress2.id = 'custbody_clu_il55';
clu.tranbodyfld.IL.EntityTaxRegNumber = {};
clu.tranbodyfld.IL.EntityTaxRegNumber.id = 'custbody_clu_il47';
clu.tranbodyfld.IL.EntityDateOfBirth_LR = {};
clu.tranbodyfld.IL.EntityDateOfBirth_LR.id = 'custbody_clu_il56';
clu.tranbodyfld.IL.EntityPlaceOfBirth_LR = {};
clu.tranbodyfld.IL.EntityPlaceOfBirth_LR.id = 'custbody_clu_il57';
clu.tranbodyfld.IL.ExcludeFromVatReports = {};
clu.tranbodyfld.IL.ExcludeFromVatReports.id = 'custbody_clu_il45';
clu.tranbodyfld.IL.ExcludeFromGeneralLedger = {};
clu.tranbodyfld.IL.ExcludeFromGeneralLedger.id = 'custbody_clu_il46';
clu.tranbodyfld.IL.PaymentMethodExt = {};
clu.tranbodyfld.IL.PaymentMethodExt.id = 'custbody_clu_il59';
clu.tranbodyfld.IL.PaymentMethodTypeUID = {};
clu.tranbodyfld.IL.PaymentMethodTypeUID.id = 'custbody_clu_il60';
clu.tranbodyfld.IL.SDDMandate = {};
clu.tranbodyfld.IL.SDDMandate.id = 'custbody_clu_il61';
clu.tranbodyfld.IL.SDDMandateDateOfSignature = {};
clu.tranbodyfld.IL.SDDMandateDateOfSignature.id = 'custbody_clu_il62';
clu.tranbodyfld.IL.SDDMandateExpiryDate = {};
clu.tranbodyfld.IL.SDDMandateExpiryDate.id = 'custbody_clu_il63';
clu.tranbodyfld.IL.SDDMandateSequenceTypeUID = {};
clu.tranbodyfld.IL.SDDMandateSequenceTypeUID.id = 'custbody_clu_il64';
clu.tranbodyfld.IL.PaymentMethodIsIncoming = {};
clu.tranbodyfld.IL.PaymentMethodIsIncoming.id = 'custbody_clu_il65';
clu.tranbodyfld.IL.CIG = {};
clu.tranbodyfld.IL.CIG.id = 'custbody_clu_il66';
clu.tranbodyfld.IL.CIGCode = {};
clu.tranbodyfld.IL.CIGCode.id = 'custbody_clu_il68';
clu.tranbodyfld.IL.CUP = {};
clu.tranbodyfld.IL.CUP.id = 'custbody_clu_il67';
clu.tranbodyfld.IL.CUPCode = {};
clu.tranbodyfld.IL.CUPCode.id = 'custbody_clu_il69';
clu.tranbodyfld.IL.IsETransaction = {};
clu.tranbodyfld.IL.IsETransaction.id = 'custbody_clu_il70';
clu.tranbodyfld.IL.IsVatMossTransaction = {};
clu.tranbodyfld.IL.IsVatMossTransaction.id = 'custbody_clu_il79';
clu.tranbodyfld.IL.IntrastatTransportMode = {};
clu.tranbodyfld.IL.IntrastatTransportMode.id = 'custbody_clu_il73';
clu.tranbodyfld.IL.IntrastatStatValueCorrection = {};
clu.tranbodyfld.IL.IntrastatStatValueCorrection.id = 'custbody_clu_il74';
clu.tranbodyfld.IL.NumberingProcessing = {};
clu.tranbodyfld.IL.NumberingProcessing.id = 'custbody_clu_il75';
clu.tranbodyfld.IL.IncludeInIntrastatDeclaration = {};
clu.tranbodyfld.IL.IncludeInIntrastatDeclaration.id = 'custbody_clu_il76';
clu.tranbodyfld.IL.whtRegimeMinimi = {};
clu.tranbodyfld.IL.whtRegimeMinimi.id = 'custbody_clu_il_includewhtifescluded';
clu.tranbodyfld.IL.dontShowVatOnPrint = {};
clu.tranbodyfld.IL.dontShowVatOnPrint.id = 'custbody_clu_il_donotshowvat';
clu.tranbodyfld.IL.tipologiaRedditualeWht = {};
clu.tranbodyfld.IL.tipologiaRedditualeWht.id = 'custbody_clu_il_tipologiareddwht';
clu.tranbodyfld.IL.descriptionOfGoods = {};
clu.tranbodyfld.IL.descriptionOfGoods.id = 'custbody_clu_il13';
clu.tranbodyfld.IL.shipHour = {};
clu.tranbodyfld.IL.shipHour.id = 'custbody_clu_il14';
clu.tranbodyfld.IL.subjectToStamp = {};
clu.tranbodyfld.IL.subjectToStamp.id = 'custbody_clu_il_subject_to_stamp';
clu.tranbodyfld.IL.admionistratorReference = {};
clu.tranbodyfld.IL.admionistratorReference.id = 'custbody_il_riferim_amministrazione';
clu.tranbodyfld.IL.SDICode = {};
clu.tranbodyfld.IL.SDICode.id = 'custbody_clu_il_sdi_code';
clu.tranbodyfld.IL.IPACode = {};
clu.tranbodyfld.IL.IPACode.id = 'custbody_clu_il_ipa_code';
clu.tranbodyfld.IL.lastETransaction = {};
clu.tranbodyfld.IL.lastETransaction.id = 'custbody_clu_il_last_etransaction';
clu.tranbodyfld.IL.alreadyPrinted = {};
clu.tranbodyfld.IL.alreadyPrinted.id = 'custbody_clu_il_is_already_printed';
clu.tranbodyfld.IL.shippingCarrier = {};
clu.tranbodyfld.IL.shippingCarrier.id = 'custbody_clu_il_shipping_carrier';
clu.tranbodyfld.IL.iban = {};
clu.tranbodyfld.IL.iban.id = 'custbody_clu_il4';
clu.tranbodyfld.IL.formatDetails = {};
clu.tranbodyfld.IL.formatDetails.id = 'custbody_clu_il3';
clu.tranbodyfld.IL.bankDetails = {};
clu.tranbodyfld.IL.bankDetails.id = 'custbody_clu_il2';
clu.tranbodyfld.IL.relatedDueDate = {};
clu.tranbodyfld.IL.relatedDueDate.id = 'custbody_clu_il16';
clu.tranbodyfld.IL.isCreatedFromTransferOrder = {};
clu.tranbodyfld.IL.isCreatedFromTransferOrder.id = 'custbody_clu_il_iscreatedfromto';
clu.tranbodyfld.IL.vendorCategoryExt = {};
clu.tranbodyfld.IL.vendorCategoryExt.id = 'custbody_clu_aa1';



// ----------------------------------------------------------
// CUSTOM TRANSACTION COLUMN FIELDS
// ----------------------------------------------------------
clu.trancolfld.IL.TotalVATRate = {};
clu.trancolfld.IL.TotalVATRate.id = 'custcol_clu_il1';
clu.trancolfld.IL.VATNonDeductiblePart = {};
clu.trancolfld.IL.VATNonDeductiblePart.id = 'custcol_clu_il2';
clu.trancolfld.IL.DeductibleVATRate = {};
clu.trancolfld.IL.DeductibleVATRate.id = 'custcol_clu_il4';
clu.trancolfld.IL.VATBaseAmount = {};
clu.trancolfld.IL.VATBaseAmount.id = 'custcol_clu_il3';
clu.trancolfld.IL.IntrastatDeclaration = {};
clu.trancolfld.IL.IntrastatDeclaration.id = 'custcol_clu_il5';
clu.trancolfld.IL.IntrastatRow = {};
clu.trancolfld.IL.IntrastatRow.id = 'custcol_clu_il6';



// ----------------------------------------------------------
// CUSTOM OTHER FIELDS
// ----------------------------------------------------------
clu.otherfld.IL.TotalVATRate = {};
clu.otherfld.IL.TotalVATRate.id = 'custrecord_clu_il1';
clu.otherfld.IL.VATNonDeductiblePart = {};
clu.otherfld.IL.VATNonDeductiblePart.id = 'custrecord_clu_il2';
clu.otherfld.IL.DeductibleVATRate = {};
clu.otherfld.IL.DeductibleVATRate.id = 'custrecord_clu_il16';
clu.otherfld.IL.NonECCode = {};
clu.otherfld.IL.NonECCode.id = 'custrecord_clu_il15';
clu.otherfld.IL.TaxFree = {};
clu.otherfld.IL.TaxFree.id = 'custrecord_clu_il17';
clu.otherfld.IL.CashBasisVATCode = {}; // Tax Code
clu.otherfld.IL.CashBasisVATCode.id = 'custrecord_clu_il18';
clu.otherfld.IL.BlacklistTaxType = {}; // Tax Code
clu.otherfld.IL.BlacklistTaxType.id = 'custrecord_clu_il37';
clu.otherfld.IL.AnnualTranDeclTaxType = {}; // Tax Code
clu.otherfld.IL.AnnualTranDeclTaxType.id = 'custrecord_clu_il41';
clu.otherfld.IL.GoodsServices = {};
clu.otherfld.IL.GoodsServices.id = 'custrecord_clu_il20';
clu.otherfld.IL.FiscalCode = {}; // Subsidiary
clu.otherfld.IL.FiscalCode.id = 'custrecord_clu_il21';
clu.otherfld.IL.ATECOActivityCode	  = {}; // Subsidiary
clu.otherfld.IL.ATECOActivityCode.id = 'custrecord_clu_il22';
clu.otherfld.IL.ATECOActivityDescription = {}; // Subsidiary
clu.otherfld.IL.ATECOActivityDescription.id = 'custrecord_clu_il23';
clu.otherfld.IL.SubsidiaryIsPerson = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryIsPerson.id = 'custrecord_clu_il24';
clu.otherfld.IL.SubsidiaryFirstName = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryFirstName.id = 'custrecord_clu_il25';
clu.otherfld.IL.SubsidiaryLastName = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryLastName.id = 'custrecord_clu_il26';
clu.otherfld.IL.SubsidiaryGender = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryGender.id = 'custrecord_clu_il27';
clu.otherfld.IL.SubsidiaryDateOfBirth = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryDateOfBirth.id = 'custrecord_clu_il28';
clu.otherfld.IL.SubsidiaryPlaceOfBirth = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryPlaceOfBirth.id = 'custrecord_clu_il29';
clu.otherfld.IL.SubsidiaryProvinceOfBirth = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryProvinceOfBirth.id = 'custrecord_clu_il30';
clu.otherfld.IL.SubsidiaryPhoneNumber = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryPhoneNumber.id = 'custrecord_clu_il31';
clu.otherfld.IL.TaxRule = {}; // Subsidiary
clu.otherfld.IL.TaxRule.id = 'custrecord_clu_il32';
clu.otherfld.IL.EORICode = {}; // Subsidiary
clu.otherfld.IL.EORICode.id = 'custrecord_clu_il33';
clu.otherfld.IL.CompanyRegistrationNumberREA = {}; // Subsidiary
clu.otherfld.IL.CompanyRegistrationNumberREA.id = 'custrecord_clu_il34';
clu.otherfld.IL.Shareholder = {}; // Subsidiary
clu.otherfld.IL.Shareholder.id = 'custrecord_clu_il35';
clu.otherfld.IL.Liquidation = {}; // Subsidiary
clu.otherfld.IL.Liquidation.id = 'custrecord_clu_il36';
clu.otherfld.IL.OfficeREA = {}; // Subsidiary
clu.otherfld.IL.OfficeREA.id = 'custrecord_clu_il38';
clu.otherfld.IL.SharedCapitalAmount = {}; // Subsidiary
clu.otherfld.IL.SharedCapitalAmount.id = 'custrecord_clu_il39';
clu.otherfld.IL.SubsidiaryCodeHeadquarters = {}; // Subsidiary
clu.otherfld.IL.SubsidiaryCodeHeadquarters.id = 'custrecord_clu_il40';
clu.otherfld.IL.SEPACreditorID = {}; // Subsidiary
clu.otherfld.IL.SEPACreditorID.id = 'custrecord_clu_il42';
clu.otherfld.IL.ReverseChargeSubstituteTaxCode = {}; // Tax Code
clu.otherfld.IL.ReverseChargeSubstituteTaxCode.id = 'custrecord_clu_il43';
clu.otherfld.IL.SplitPayment = {}; // Tax Code
clu.otherfld.IL.SplitPayment.id = 'custrecord_clu_il19';
clu.otherfld.IL.IntrastatCustomsCode = {}; // Tax Code
clu.otherfld.IL.IntrastatCustomsCode.id = 'custrecord_clu_il44';
clu.otherfld.IL.isNonOneWorld = {}; // Tax Code
clu.otherfld.IL.isNonOneWorld.id = 'custrecord_clu_il_is_non_one_world';
clu.otherfld.IL.stableOrganization = {}; // Tax Code
clu.otherfld.IL.stableOrganization.id = 'custrecord_clu_il_stable_organization';
clu.otherfld.IL.PecEmailCompany = {}; // Tax Code
clu.otherfld.IL.PecEmailCompany.id = 'custrecord_clu_il_pec_email_company';
clu.otherfld.IL.fiscalRepresentative = {}; // Tax Code
clu.otherfld.IL.fiscalRepresentative.id = 'custrecord_clu_il_fiscal_representative';
clu.otherfld.IL.companyAdministrationReference = {}; // Tax Code
clu.otherfld.IL.companyAdministrationReference.id = 'custrecord_clu_il_administration_ref';
clu.otherfld.IL.address = {}; // Tax Code
clu.otherfld.IL.address.id = 'custrecord_clu_il_address';
clu.otherfld.IL.zip = {}; // Tax Code
clu.otherfld.IL.zip.id = 'custrecord_clu_il_zip';
clu.otherfld.IL.city = {}; // Tax Code
clu.otherfld.IL.city.id = 'custrecord_clu_il_city';
clu.otherfld.IL.natura = {}; // Tax Code
clu.otherfld.IL.natura.id = 'custrecord_clu_il_natura';

// ----------------------------------------------------------
// MASCHERE
// ----------------------------------------------------------

// --- MASCHERA "[IL] Term"
clu.form.IL.Term = {};
clu.form.IL.Term.vars = {};
clu.form.IL.Term.func = {};

// --- MASCHERA "[IL] Term Ext"
clu.form.IL.TermExt = {};
clu.form.IL.TermExt.vars = {};
clu.form.IL.TermExt.func = {};
// SUBLIST
clu.form.IL.TermExt.list = {};
clu.form.IL.TermExt.list.TermDetails = {};
clu.form.IL.TermExt.list.TermDetails.id = 'recmachcustrecord_clu_il7';
// BUTTONS SUBLIST
clu.form.IL.TermExt.list.TermDetails.btn = {};
clu.form.IL.TermExt.list.TermDetails.btn.AttachRecord = {};
clu.form.IL.TermExt.list.TermDetails.btn.AttachRecord.id = 'attach';

// --- MASCHERA "[IL] Transaction"
clu.form.IL.Transaction = {};
clu.form.IL.Transaction.vars = {};
clu.form.IL.Transaction.func = {};
// campi aggiunti alla maschera da script
clu.form.IL.Transaction.fields = {};
clu.form.IL.Transaction.fields.IALConfiguration = {};
clu.form.IL.Transaction.fields.IALConfiguration.id = 'custpage_ial_configuration';
clu.form.IL.Transaction.fields.IALForms = {};
clu.form.IL.Transaction.fields.IALForms.id = 'custpage_ial_forms';
clu.form.IL.Transaction.fields.VerboseDebugContainer = {};
clu.form.IL.Transaction.fields.VerboseDebugContainer.id = 'custpage_verbosedebugcontainer';
// script legati alla maschera
clu.form.IL.Transaction.script = {};
clu.form.IL.Transaction.script.SRV = {};
clu.form.IL.Transaction.script.SRV.id = 'customscript_clu_il4';
clu.form.IL.Transaction.script.SRV.params = {};
clu.form.IL.Transaction.script.SRV.params.VerboseDebug_EnabledFor = {};
clu.form.IL.Transaction.script.SRV.params.VerboseDebug_EnabledFor.id = 'custscript_clu_il20';
clu.form.IL.Transaction.script.SRV.params.SerializedFakeConfig = {};
clu.form.IL.Transaction.script.SRV.params.SerializedFakeConfig.id = 'custscript_clu_il21';
clu.form.IL.Transaction.script.SRV.params.IdSubs_ForceDynamicLoad = {};
clu.form.IL.Transaction.script.SRV.params.IdSubs_ForceDynamicLoad.id = 'custscript_clu_il22';
clu.form.IL.Transaction.script.CLI = {};
clu.form.IL.Transaction.script.CLI.id = 'customscript_clu_il3';

// --- MASCHERA "[IL] Entity"
clu.form.IL.Entity = {};
clu.form.IL.Entity.vars = {};
clu.form.IL.Entity.func = {};
// campi aggiunti alla maschera da script
clu.form.IL.Entity.fields = {};
clu.form.IL.Entity.fields.IALConfiguration = {};
clu.form.IL.Entity.fields.IALConfiguration.id = 'custpage_ial_configuration';
clu.form.IL.Entity.fields.IALForms = {};
clu.form.IL.Entity.fields.IALForms.id = 'custpage_ial_forms';
clu.form.IL.Entity.fields.VerboseDebugContainer = {};
clu.form.IL.Entity.fields.VerboseDebugContainer.id = 'custpage_verbosedebugcontainer';
clu.form.IL.Entity.fields.DisableFieldIsPerson = {};
clu.form.IL.Entity.fields.DisableFieldIsPerson.id = 'custpage_disablefieldisperson';
clu.form.IL.Entity.fields.FieldIsPerson_DefaultValue = {};
clu.form.IL.Entity.fields.FieldIsPerson_DefaultValue.id = 'custpage_fieldisperson_defaultvalue';
// script legati alla maschera
clu.form.IL.Entity.script = {};
clu.form.IL.Entity.script.SRV = {};
clu.form.IL.Entity.script.SRV.id = 'customscript_clu_il5';
clu.form.IL.Entity.script.SRV.params = {};

// --- MASCHERA "[IL] Sales Tax Item"
clu.form.IL.SalesTaxItem = {};
clu.form.IL.SalesTaxItem.vars = {};
clu.form.IL.SalesTaxItem.func = {};
// campi aggiunti alla maschera da script
clu.form.IL.SalesTaxItem.fields = {};
clu.form.IL.SalesTaxItem.fields.IALConfiguration = {};
clu.form.IL.SalesTaxItem.fields.IALConfiguration.id = 'custpage_ial_configuration';
clu.form.IL.SalesTaxItem.fields.IsItalianTaxCode = {};
clu.form.IL.SalesTaxItem.fields.IsItalianTaxCode.id = 'custpage_isitaliantaxcode';
// script legati alla maschera
clu.form.IL.SalesTaxItem.script = {};
clu.form.IL.SalesTaxItem.script.SRV = {};
clu.form.IL.SalesTaxItem.script.SRV.id = 'customscript_clu_il6';
clu.form.IL.SalesTaxItem.script.SRV.params = {};
clu.form.IL.SalesTaxItem.script.SRV.params.VerboseDebug = {};
clu.form.IL.SalesTaxItem.script.SRV.params.VerboseDebug.id = 'custscript_clu_il18';

// --- MASCHERA "[IL] BS Reclassification Link"
clu.form.IL.BSReclassificationLink = {};
clu.form.IL.BSReclassificationLink.vars = {};
clu.form.IL.BSReclassificationLink.func = {};
// campi aggiunti alla maschera da script
clu.form.IL.BSReclassificationLink.fields = {};
clu.form.IL.BSReclassificationLink.fields.VerboseDebugContainer = {};
clu.form.IL.BSReclassificationLink.fields.VerboseDebugContainer.id = 'custpage_verbosedebugcontainer';
clu.form.IL.BSReclassificationLink.fields.AccountSelection = {};
clu.form.IL.BSReclassificationLink.fields.AccountSelection.id = 'custpage_accountselection';
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_1 = {};
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_1.id = 'custpage_accountsdataserialized_1';
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_2 = {};
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_2.id = 'custpage_accountsdataserialized_2';
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_3 = {};
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_3.id = 'custpage_accountsdataserialized_3';
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_4 = {};
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_4.id = 'custpage_accountsdataserialized_4';
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_5 = {};
clu.form.IL.BSReclassificationLink.fields.AccountsDataSerialized_5.id = 'custpage_accountsdataserialized_5';

// --- MASCHERA "[IL] BankFlows Sched Task"
clu.form.IL.BankFlowsSchedTask = {};
clu.form.IL.BankFlowsSchedTask.vars = {};
clu.form.IL.BankFlowsSchedTask.func = {};
// script legati alla maschera
clu.form.IL.BankFlowsSchedTask.script = {};
clu.form.IL.BankFlowsSchedTask.script.SRV = {};
clu.form.IL.BankFlowsSchedTask.script.SRV.id = 'customscript_clu_il43';
clu.form.IL.BankFlowsSchedTask.script.SRV.params = {};
clu.form.IL.BankFlowsSchedTask.script.SRV.params.LivelloVerboseDebug = {};
clu.form.IL.BankFlowsSchedTask.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il43_1';
clu.form.IL.BankFlowsSchedTask.script.SRV.params.LimitaVerboseDebugA = {};
clu.form.IL.BankFlowsSchedTask.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il43_2';

// --- MASCHERA "[IL] Payment Method"
clu.form.IL.PaymentMethod = {};
clu.form.IL.PaymentMethod.func = {};
// form tabs added by script
clu.form.IL.PaymentMethod.tabs = {};
clu.form.IL.PaymentMethod.tabs.PaymentMethodExt = {};
clu.form.IL.PaymentMethod.tabs.PaymentMethodExt.id = 'custpage_clu_ilpaymentmethod';
// form fields added by script
clu.form.IL.PaymentMethod.fields = {};
clu.form.IL.PaymentMethod.fields.PaymentMethodType = {};
clu.form.IL.PaymentMethod.fields.PaymentMethodType.id = 'custpage_clu_ilpaymentmethodtype';
clu.form.IL.PaymentMethod.fields.IsIncoming = {};
clu.form.IL.PaymentMethod.fields.IsIncoming.id = 'custpage_clu_isincoming';
// form script
clu.form.IL.PaymentMethod.script = {};
clu.form.IL.PaymentMethod.script.SRV = {};
clu.form.IL.PaymentMethod.script.SRV.id = 'customscript_clu_il52';

// --- MASCHERA "[IL] Subsidiary"
clu.form.IL.Subsidiary = {};
clu.form.IL.Subsidiary.func = {};
// form tabs added by script
/*clu.form.IL.Subsidiary.tabs = {};

// form fields added by script
clu.form.IL.Subsidiary.fields = {};

clu.form.IL.Subsidiary.fields.IsIncoming = {};
clu.form.IL.Subsidiary.fields.IsIncoming.id = '';
// form script
clu.form.IL.Subsidiary.script = {};
clu.form.IL.Subsidiary.script.SRV = {};
clu.form.IL.Subsidiary.script.SRV.id = '';*/

// ----------------------------------------------------------
// PORTLET
// ----------------------------------------------------------
//clu.por.IL.BasicFunctions = {};
//clu.por.IL.BasicFunctions.func = {};
// ----------------------------------------------------------
clu.por.IL.BasicFunctions_Ita = {};
clu.por.IL.BasicFunctions_Ita.func = {};
// ----------------------------------------------------------
clu.por.IL.BasicFunctions_Std = {};
clu.por.IL.BasicFunctions_Std.func = {};
// ----------------------------------------------------------

// ----------------------------------------------------------
// SCHEDULED
// ----------------------------------------------------------

// ---
// SCHEDULED IL Flussi Bancari
// ---
clu.proc.IL.BankFlows = {};
clu.proc.IL.BankFlows.func = {};
clu.proc.IL.BankFlows.vars = {};
// script legati allo scheduled task
clu.proc.IL.BankFlows.script = {};
clu.proc.IL.BankFlows.script.SRV = {};
clu.proc.IL.BankFlows.script.SRV.id = 'customscript_clu_il14';
clu.proc.IL.BankFlows.script.SRV.deployments = {};
clu.proc.IL.BankFlows.script.SRV.deployments.BankFlows = {};
clu.proc.IL.BankFlows.script.SRV.deployments.BankFlows.id = 'customdeploy_clu_il14_1';
clu.proc.IL.BankFlows.script.SRV.params = {};
clu.proc.IL.BankFlows.script.SRV.params.VerboseDebug = {};
clu.proc.IL.BankFlows.script.SRV.params.VerboseDebug.id = 'custscript_clu_il14_1';

// ---
// SCHEDULED IL Reverse Charge
// ---
clu.proc.IL.ReverseCharge = {};
clu.proc.IL.ReverseCharge.func = {};
clu.proc.IL.ReverseCharge.vars = {};
// script legati allo scheduled task
clu.proc.IL.ReverseCharge.script = {};
clu.proc.IL.ReverseCharge.script.SRV = {};
clu.proc.IL.ReverseCharge.script.SRV.id = 'customscript_clu_il32';
clu.proc.IL.ReverseCharge.script.SRV.deployments = {};
clu.proc.IL.ReverseCharge.script.SRV.deployments.ReverseCharge_NotScheduled = {};
clu.proc.IL.ReverseCharge.script.SRV.deployments.ReverseCharge_NotScheduled.id = 'customdeploy_clu_il32_1';
clu.proc.IL.ReverseCharge.script.SRV.params = {};
clu.proc.IL.ReverseCharge.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.IL.ReverseCharge.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il32_1';
/***
 * SCHEDULED IL Print VAT Register
 * @type {{vars:{},script:{SRV:{id: string,deployments:{PrintVatRegister_NotScheduled:{id:string}},params:{LivelloVerboseDebug:{id:string}}}}}}
 */
clu.proc.IL.PrintVatRegister = {};
clu.proc.IL.PrintVatRegister.vars = {};
clu.proc.IL.PrintVatRegister.script = {};
clu.proc.IL.PrintVatRegister.script.SRV = {};
clu.proc.IL.PrintVatRegister.script.SRV.id = 'customscript_clu_il36';
clu.proc.IL.PrintVatRegister.script.SRV.deployments = {};
clu.proc.IL.PrintVatRegister.script.SRV.deployments.PrintVatRegister_NotScheduled = {};
clu.proc.IL.PrintVatRegister.script.SRV.deployments.PrintVatRegister_NotScheduled.id = 'customdeploy_clu_il36_1';
clu.proc.IL.PrintVatRegister.script.SRV.params = {};
clu.proc.IL.PrintVatRegister.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.IL.PrintVatRegister.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il36_1';
/***
 * SCHEDULED IL VAT Register Load Data to Browser
 * @type {{vars:{},script:{SRV:{id: string,deployments:{VatRegisterDataProxy_NotScheduled:{id:string}},params:{LivelloVerboseDebug:{id:string}}}}}}
 */
clu.proc.IL.VatRegisterDataProxy = {};
clu.proc.IL.VatRegisterDataProxy.vars = {};
clu.proc.IL.VatRegisterDataProxy.script = {};
clu.proc.IL.VatRegisterDataProxy.script.SRV={};
clu.proc.IL.VatRegisterDataProxy.script.SRV.id ='customscript_clu_il39';
clu.proc.IL.VatRegisterDataProxy.script.SRV.deployments={};
clu.proc.IL.VatRegisterDataProxy.script.SRV.deployments.VatRegisterDataProxy_NotScheduled={};
clu.proc.IL.VatRegisterDataProxy.script.SRV.deployments.VatRegisterDataProxy_NotScheduled.id='customdeploy_clu_il39_1';
clu.proc.IL.VatRegisterDataProxy.script.SRV.params = {};
clu.proc.IL.VatRegisterDataProxy.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.IL.VatRegisterDataProxy.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il39_1';
/***
 * SCHEDULED IL Print General Ledger
 * @type {{vars:{sVerboseDebug_UIDCaller:string},script:{SRV:{id: string,deployments:{PrintPrintGeneralLedger_NotScheduled:{id:string}},params:{LivelloVerboseDebug:{id:string}}}}}}
 */
clu.proc.IL.PrintGeneralLedger = {};
clu.proc.IL.PrintGeneralLedger.vars = {};
clu.proc.IL.PrintGeneralLedger.script = {};
clu.proc.IL.PrintGeneralLedger.script.SRV = {};
clu.proc.IL.PrintGeneralLedger.script.SRV.id = 'customscript_clu_il40';
clu.proc.IL.PrintGeneralLedger.script.SRV.deployments = {};
clu.proc.IL.PrintGeneralLedger.script.SRV.deployments.PrintPrintGeneralLedger_NotScheduled = {};
clu.proc.IL.PrintGeneralLedger.script.SRV.deployments.PrintPrintGeneralLedger_NotScheduled.id = 'customdeploy_clu_il40_1';
clu.proc.IL.PrintGeneralLedger.script.SRV.params = {};
clu.proc.IL.PrintGeneralLedger.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.IL.PrintGeneralLedger.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il40_1';
/***
 * SCHEDULED IL General Ledger Load Data to Browser
 * @type {{vars:{sVerboseDebug_UIDCaller:string},script:{SRV:{id: string,deployments:{GeneralLedgerDataProxy_NotScheduled:{id:string}},params:{LivelloVerboseDebug:{id:string}}}},func:{},cnst:{sVerboseDebug_UIDCaller:string}}}
 */
clu.proc.IL.GeneralLedgerDataProxy = {};
clu.proc.IL.GeneralLedgerDataProxy.vars = {};
clu.proc.IL.GeneralLedgerDataProxy.script = {};
clu.proc.IL.GeneralLedgerDataProxy.script.SRV={};
clu.proc.IL.GeneralLedgerDataProxy.script.SRV.id ='customscript_clu_il42';
clu.proc.IL.GeneralLedgerDataProxy.script.SRV.deployments={};
clu.proc.IL.GeneralLedgerDataProxy.script.SRV.deployments.GeneralLedgerDataProxy_NotScheduled={};
clu.proc.IL.GeneralLedgerDataProxy.script.SRV.deployments.GeneralLedgerDataProxy_NotScheduled.id='customdeploy_clu_il42_1';
clu.proc.IL.GeneralLedgerDataProxy.script.SRV.params = {};
clu.proc.IL.GeneralLedgerDataProxy.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.IL.GeneralLedgerDataProxy.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il42_1';
/***
 * SHEDULED IL WHT Declaration
 * @type {{vars:{sVerboseDebug_UIDCaller: string, nIdSubsidiary: number},cnst:{nWhtDcl_MaxNumRowFile:number,nWhtDcl_MaxFileSize:number,nWhtDcl_FolderId:number},script:{SRV:{id: string,deployments:{WhtDeclaration_NotScheduled:{id:string}},params:{LivelloVerboseDebug:{id:string}}}}}}
 */
clu.proc.IL.WhtDeclaration = {};
clu.proc.IL.WhtDeclaration.vars = {};
clu.proc.IL.WhtDeclaration.cnst = {};
clu.proc.IL.WhtDeclaration.script = {};
clu.proc.IL.WhtDeclaration.script.SRV={};
clu.proc.IL.WhtDeclaration.script.SRV.id ='customscript_clu_il47';
clu.proc.IL.WhtDeclaration.script.SRV.deployments={};
clu.proc.IL.WhtDeclaration.script.SRV.deployments.WhtDeclaration_NotScheduled={};
clu.proc.IL.WhtDeclaration.script.SRV.deployments.WhtDeclaration_NotScheduled.id='customdeploy_clu_il47_1';
clu.proc.IL.WhtDeclaration.script.SRV.params = {};
clu.proc.IL.WhtDeclaration.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.IL.WhtDeclaration.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il47_1';
// ---
// SCHEDULED IL Annual Transaction Declaration
// ---
clu.proc.IL.AnnualTranDecl = {};
clu.proc.IL.AnnualTranDecl.func = {};
clu.proc.IL.AnnualTranDecl.vars = {};
// script legati allo scheduled task
clu.proc.IL.AnnualTranDecl.script = {};
clu.proc.IL.AnnualTranDecl.script.SRV = {};
clu.proc.IL.AnnualTranDecl.script.SRV.id = 'customscript_clu_il48';
clu.proc.IL.AnnualTranDecl.script.SRV.deployments = {};
clu.proc.IL.AnnualTranDecl.script.SRV.deployments.AnnualTranDeclaration_NotScheduled = {};
clu.proc.IL.AnnualTranDecl.script.SRV.deployments.AnnualTranDeclaration_NotScheduled.id = 'customdeploy_clu_il48_1';
clu.proc.IL.AnnualTranDecl.script.SRV.params = {};
clu.proc.IL.AnnualTranDecl.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.IL.AnnualTranDecl.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il48_1';
// ---
// SCHEDULED IL Intrastat Declaration
// ---
clu.proc.IL.Intrastat = {};
clu.proc.IL.Intrastat.func = {};
clu.proc.IL.Intrastat.vars = {};
// script legati allo scheduled task
clu.proc.IL.Intrastat.script = {};
clu.proc.IL.Intrastat.script.SRV = {};
clu.proc.IL.Intrastat.script.SRV.id = 'customscript_clu_il54';
clu.proc.IL.Intrastat.script.SRV.deployments = {};
clu.proc.IL.Intrastat.script.SRV.deployments.Intrastat_NotScheduled = {};
clu.proc.IL.Intrastat.script.SRV.deployments.Intrastat_NotScheduled.id = 'customdeploy_clu_il54_1';
// ---
// SCHEDULED IL Liquidazione IVA
// ---
clu.proc.IL.VatSettlement = {};
clu.proc.IL.VatSettlement.func = {};
clu.proc.IL.VatSettlement.vars = {};
// script legati allo scheduled task
clu.proc.IL.VatSettlement.script = {};
clu.proc.IL.VatSettlement.script.SRV = {};
clu.proc.IL.VatSettlement.script.SRV.id = 'customscript_clu_il51';
clu.proc.IL.VatSettlement.script.SRV.deployments = {};
clu.proc.IL.VatSettlement.script.SRV.deployments.VatSettlement_NotScheduled = {};
clu.proc.IL.VatSettlement.script.SRV.deployments.VatSettlement_NotScheduled.id = 'customdeploy_clu_il51_1';
clu.proc.IL.VatSettlement.script.SRV.params = {};
clu.proc.IL.VatSettlement.script.SRV.params.LivelloVerboseDebug = {};
clu.proc.IL.VatSettlement.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il51_1';
// ---
// SCHEDULED IL Transaction Numbering
// ---
clu.proc.IL.TransactionNumbering = {};
clu.proc.IL.TransactionNumbering.func = {};
clu.proc.IL.TransactionNumbering.vars = {};
// script legati allo scheduled task
clu.proc.IL.TransactionNumbering.script = {};
clu.proc.IL.TransactionNumbering.script.SRV = {};
clu.proc.IL.TransactionNumbering.script.SRV.id = 'customscript_clu_il57';
clu.proc.IL.TransactionNumbering.script.SRV.deployments = {};
clu.proc.IL.TransactionNumbering.script.SRV.deployments.TransactionNumbering_NotScheduled = {};
clu.proc.IL.TransactionNumbering.script.SRV.deployments.TransactionNumbering_NotScheduled.id = 'customdeploy_clu_il57_1';

// ----------------------------------------------------------
// MASS UPDATES
// ----------------------------------------------------------
// update schedulato per valorizzare il campo CumulativeAmount delle Due Date
clu.upd.IL.DueDate_Set_CumAmount = {};
clu.upd.IL.DueDate_Set_CumAmount.func = {};
clu.upd.IL.DueDate_Set_CumAmount.vars = {};
// script legati all'update
clu.upd.IL.DueDate_Set_CumAmount.script = {};
clu.upd.IL.DueDate_Set_CumAmount.script.SRV = {};
clu.upd.IL.DueDate_Set_CumAmount.script.SRV.id = 'customscript_clu_il24';
clu.upd.IL.DueDate_Set_CumAmount.script.SRV.deployments = {};
clu.upd.IL.DueDate_Set_CumAmount.script.SRV.deployments.DueDate_Set_CumAmount = {};
clu.upd.IL.DueDate_Set_CumAmount.script.SRV.deployments.DueDate_Set_CumAmount.id = 'customdeploy_clu_il24_1';

/***
 * Permette di eliminare i VatRegister (testa, figli e file PDF)
 * @type {{func:{},vars:{}, script:{SRV:{id:string, deployments:{id:string},params:{LivelloVerboseDebug:{id:string},LimitaVerboseDebugA:{id:string}}}},remove:function(p_sRecType, p_sRecId)}}
 */
clu.upd.IL.Remove_VatRegister = {};
clu.upd.IL.Remove_VatRegister.func = {};
clu.upd.IL.Remove_VatRegister.vars = {};
clu.upd.IL.Remove_VatRegister.script = {};
clu.upd.IL.Remove_VatRegister.script.SRV = {};
clu.upd.IL.Remove_VatRegister.script.SRV.id= 'customscript_clu_il37';
clu.upd.IL.Remove_VatRegister.script.SRV.deployments={};
clu.upd.IL.Remove_VatRegister.script.SRV.deployments.id='customdeploy_clu_il37_1';
clu.upd.IL.Remove_VatRegister.script.SRV.params={};
clu.upd.IL.Remove_VatRegister.script.SRV.params.LivelloVerboseDebug= {};
clu.upd.IL.Remove_VatRegister.script.SRV.params.LivelloVerboseDebug.id='custscript_clu_il37_1';
clu.upd.IL.Remove_VatRegister.script.SRV.params.LimitaVerboseDebugA = {};
clu.upd.IL.Remove_VatRegister.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il37_2';

/***
 * Permette di eliminare i GeneralLedger (testa, figli e file PDF)
 * @type {{func:{},vars:{}, script:{SRV:{id:string, deployments:{id:string},params:{LivelloVerboseDebug:{id:string},LimitaVerboseDebugA:{id:string}}}},remove:function(p_sRecType, p_sRecId)}}
 */
clu.upd.IL.Remove_GeneralLedger = {};
clu.upd.IL.Remove_GeneralLedger.func = {};
clu.upd.IL.Remove_GeneralLedger.vars = {};
clu.upd.IL.Remove_GeneralLedger.script = {};
clu.upd.IL.Remove_GeneralLedger.script.SRV = {};
clu.upd.IL.Remove_GeneralLedger.script.SRV.id= 'customscript_clu_il44';
clu.upd.IL.Remove_GeneralLedger.script.SRV.deployments={};
clu.upd.IL.Remove_GeneralLedger.script.SRV.deployments.id='customdeploy_clu_il44_1';
clu.upd.IL.Remove_GeneralLedger.script.SRV.params={};
clu.upd.IL.Remove_GeneralLedger.script.SRV.params.LivelloVerboseDebug= {};
clu.upd.IL.Remove_GeneralLedger.script.SRV.params.LivelloVerboseDebug.id='custscript_clu_il44_1';
clu.upd.IL.Remove_GeneralLedger.script.SRV.params.LimitaVerboseDebugA = {};
clu.upd.IL.Remove_GeneralLedger.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il44_2';

// ----------------------------------------------------------
// SUITELET
// ----------------------------------------------------------

// SUITELET IL PrintBalanceSheet
clu.sui.IL.PrintBalanceSheet = {};
clu.sui.IL.PrintBalanceSheet.func = {};
// script / deployments legati alla suitelet
clu.sui.IL.PrintBalanceSheet.script = {};
clu.sui.IL.PrintBalanceSheet.script.SRV = {};
clu.sui.IL.PrintBalanceSheet.script.SRV.id = 'customscript_clu_il19';
clu.sui.IL.PrintBalanceSheet.script.SRV.deployments = {};
clu.sui.IL.PrintBalanceSheet.script.SRV.deployments.PrintBalanceSheet = {};
clu.sui.IL.PrintBalanceSheet.script.SRV.deployments.PrintBalanceSheet.id = 'customdeploy_clu_il19_1';

// SUITELET IL Rev Ch Proxy
clu.sui.IL.RevChProxy = {};
clu.sui.IL.RevChProxy.func = {};
// script / deployments legati alla suitelet
clu.sui.IL.RevChProxy.script = {};
clu.sui.IL.RevChProxy.script.SRV = {};
clu.sui.IL.RevChProxy.script.SRV.id = 'customscript_clu_il29';
clu.sui.IL.RevChProxy.script.SRV.deployments = {};
clu.sui.IL.RevChProxy.script.SRV.deployments.CtxExecProxy = {};
clu.sui.IL.RevChProxy.script.SRV.deployments.CtxExecProxy.id = 'customdeploy_clu_il29_1';

// ----------------------------------------------------------
// WIZARD
// ----------------------------------------------------------

// ---
// WIZARD IL Flussi Bancari
// ---
clu.wiz.IL.BankFlows = {};
clu.wiz.IL.BankFlows.func = {};
clu.wiz.IL.BankFlows.vars = {};
// script legati al wizard
clu.wiz.IL.BankFlows.script = {};
clu.wiz.IL.BankFlows.script.SRV = {};
clu.wiz.IL.BankFlows.script.SRV.id = 'customscript_clu_il9';
clu.wiz.IL.BankFlows.script.SRV.deployments = {};
clu.wiz.IL.BankFlows.script.SRV.deployments.BankFlows = {};
clu.wiz.IL.BankFlows.script.SRV.deployments.BankFlows.id = 'customdeploy_clu_il9_1';
clu.wiz.IL.BankFlows.script.SRV.params = {};
clu.wiz.IL.BankFlows.script.SRV.params.VerboseDebug = {};
clu.wiz.IL.BankFlows.script.SRV.params.VerboseDebug.id = 'custscript_clu_il9_1';
clu.wiz.IL.BankFlows.script.CLI = {};
clu.wiz.IL.BankFlows.script.CLI.id = 'customscript_clu_il12';
// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.BankFlows.fields = {};
clu.wiz.IL.BankFlows.fields.IdCurrentStep = {};
clu.wiz.IL.BankFlows.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.BankFlows.fields.UserEmail = {};
clu.wiz.IL.BankFlows.fields.UserEmail.id = 'custpage_user_email_client';
clu.wiz.IL.BankFlows.fields.ClientData = {};
clu.wiz.IL.BankFlows.fields.ClientData.id = 'custpage_clientdata_client';
clu.wiz.IL.BankFlows.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.BankFlows.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.BankFlows.step = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.id = 'parametriricerca';
clu.wiz.IL.BankFlows.step.SelezioneRate = {};
clu.wiz.IL.BankFlows.step.SelezioneRate.id = 'selezionerate';
// ---
// CAMPI STEP
// ---
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.Subsidiary = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.Subsidiary.id = 'custpage_subsidiary';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.PaymentMethodType = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.PaymentMethodType.id = 'custpage_paymentmethodtype';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.SDDSequenceType = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.SDDSequenceType.id = 'custpage_sddsequencetype';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.SendNotificationEmail = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.SendNotificationEmail.id = 'custpage_sendnotificationemail';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.NotificationSender = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.NotificationSender.id = 'custpage_notificationsender';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.BancaAzienda = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.BancaAzienda.id = 'custpage_companybank';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.BancaAzienda_BeforeLoad = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.BancaAzienda_BeforeLoad.id = 'custpage_companybank_beforeload';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.DataInizio = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.DataInizio.id = 'custpage_startdate';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.DataFine = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.DataFine.id = 'custpage_enddate';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.DataRegistrazionePagamento = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.DataRegistrazionePagamento.id = 'custpage_paymentregdate';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.CIG = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.CIG.id = 'custpage_cig';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.CUP = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.CUP.id = 'custpage_cup';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.CurrencyOfTransfer = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.CurrencyOfTransfer.id = 'custpage_transfercurrency';
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.Rate = {};
clu.wiz.IL.BankFlows.step.ParametriDiRicerca.fields.Rate.id = 'custpage_rete';
clu.wiz.IL.BankFlows.step.SelezioneRate.fields = {};
clu.wiz.IL.BankFlows.step.SelezioneRate.fields.DataFromClient = {};
clu.wiz.IL.BankFlows.step.SelezioneRate.fields.DataFromClient.id = 'custpage_datafromclient';
clu.wiz.IL.BankFlows.step.SelezioneRate.fields.ElencoRate = {};
clu.wiz.IL.BankFlows.step.SelezioneRate.fields.ElencoRate.id = 'custpage_duedate_list';

// ---
// WIZARD IL Insoluti
// ---
clu.wiz.IL.OutstandingDebt = {};
clu.wiz.IL.OutstandingDebt.func = {};
clu.wiz.IL.OutstandingDebt.vars = {};
// script legati al wizard
clu.wiz.IL.OutstandingDebt.script = {};
clu.wiz.IL.OutstandingDebt.script.SRV = {};
clu.wiz.IL.OutstandingDebt.script.SRV.id = 'customscript_clu_il22';
clu.wiz.IL.OutstandingDebt.script.SRV.deployments = {};
clu.wiz.IL.OutstandingDebt.script.SRV.deployments.OutstandingDebt = {};
clu.wiz.IL.OutstandingDebt.script.SRV.deployments.OutstandingDebt.id = 'customdeploy_clu_il22_1';
clu.wiz.IL.OutstandingDebt.script.SRV.params = {};
clu.wiz.IL.OutstandingDebt.script.SRV.params.VerboseDebug_EnabledFor = {};
clu.wiz.IL.OutstandingDebt.script.SRV.params.VerboseDebug_EnabledFor.id = 'custscript_clu_il22_1';
clu.wiz.IL.OutstandingDebt.script.CLI = {};
clu.wiz.IL.OutstandingDebt.script.CLI.id = 'customscript_clu_il23';
// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.OutstandingDebt.fields = {};
clu.wiz.IL.OutstandingDebt.fields.IdCurrentStep = {};
clu.wiz.IL.OutstandingDebt.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.OutstandingDebt.fields.UserEmail = {};
clu.wiz.IL.OutstandingDebt.fields.UserEmail.id = 'custpage_user_email_client';
clu.wiz.IL.OutstandingDebt.fields.ClientData = {};
clu.wiz.IL.OutstandingDebt.fields.ClientData.id = 'custpage_clientdata_client';
clu.wiz.IL.OutstandingDebt.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.OutstandingDebt.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.OutstandingDebt.step = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.id = 'parametriricerca_datireginsoluti';
clu.wiz.IL.OutstandingDebt.step.SelezionePagamenti = {};
clu.wiz.IL.OutstandingDebt.step.SelezionePagamenti.id = 'selezionepagamenti';
// ---
// CAMPI STEP
// ---
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.Subsidiary = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.Subsidiary.id = 'custpage_subsidiary';
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.PaymentMethodType = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.PaymentMethodType.id = 'custpage_paymentmethodtype';
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.ContoBancaRegInsoluti = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.ContoBancaRegInsoluti.id = 'custpage_accountbankregunpaid';
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.ContoBancaRegInsoluti_BeforeLoad = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.ContoBancaRegInsoluti_BeforeLoad.id = 'custpage_accountbankregunpaid_beforeload';
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.FiltraPerData = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.FiltraPerData.id = 'custpage_filterdatefor';
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.DataInizio = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.DataInizio.id = 'custpage_startdate';
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.DataFine = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.DataFine.id = 'custpage_enddate';
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.DataRegistrazioneInsoluto = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.DataRegistrazioneInsoluto.id = 'custpage_outstandingdebtregdate';
clu.wiz.IL.OutstandingDebt.step.SelezionePagamenti.fields = {};
clu.wiz.IL.OutstandingDebt.step.SelezionePagamenti.fields.ElencoPagamentiChecked_CSV = {};
clu.wiz.IL.OutstandingDebt.step.SelezionePagamenti.fields.ElencoPagamentiChecked_CSV.id = 'custpage_payments_checked_csv';
clu.wiz.IL.OutstandingDebt.step.SelezionePagamenti.fields.ElencoPagamenti = {};
clu.wiz.IL.OutstandingDebt.step.SelezionePagamenti.fields.ElencoPagamenti.id = 'custpage_payments_list';
// ---
// VALORI CAMPI STEP
// ---
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.FiltraPerData.values = {};
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.FiltraPerData.values.Payment_Date = 'PAYMENT_DATE';
clu.wiz.IL.OutstandingDebt.step.ParametriDiRicerca_E_DatiRegInsoluti.fields.FiltraPerData.values.DueDate_Date = 'DUEDATE_DATE';

// ---
// WIZARD IL Stampa Del Bilancio
// ---
clu.wiz.IL.PrintBalanceSheet = {};
clu.wiz.IL.PrintBalanceSheet.func = {};
clu.wiz.IL.PrintBalanceSheet.vars = {};
// script legati al wizard
clu.wiz.IL.PrintBalanceSheet.script = {};
clu.wiz.IL.PrintBalanceSheet.script.SRV = {};
clu.wiz.IL.PrintBalanceSheet.script.SRV.id = 'customscript_clu_il17';
clu.wiz.IL.PrintBalanceSheet.script.SRV.deployments = {};
clu.wiz.IL.PrintBalanceSheet.script.SRV.deployments.PrintBalanceSheet = {};
clu.wiz.IL.PrintBalanceSheet.script.SRV.deployments.PrintBalanceSheet.id = 'customdeploy_clu_il17_1';
clu.wiz.IL.PrintBalanceSheet.script.SRV.params = {};
clu.wiz.IL.PrintBalanceSheet.script.SRV.params.VerboseDebug = {};
clu.wiz.IL.PrintBalanceSheet.script.SRV.params.VerboseDebug.id = 'custscript_clu_il17_1';
clu.wiz.IL.PrintBalanceSheet.script.CLI = {};
clu.wiz.IL.PrintBalanceSheet.script.CLI.id = 'customscript_clu_il18';
// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.PrintBalanceSheet.fields = {};
clu.wiz.IL.PrintBalanceSheet.fields.IdCurrentStep = {};
clu.wiz.IL.PrintBalanceSheet.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.PrintBalanceSheet.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.PrintBalanceSheet.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.PrintBalanceSheet.step = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.id = 'parametrielaborazione';
clu.wiz.IL.PrintBalanceSheet.step.RisultatoElaborazione = {};
clu.wiz.IL.PrintBalanceSheet.step.RisultatoElaborazione.id = 'risultatoelaborazione';
// ---
// CAMPI STEP
// ---
// ParametriEleborazione
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.ReclassifiedBS = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.ReclassifiedBS.id = 'custpage_reclassifiedbs';
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.BSReclassification = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.BSReclassification.id = 'custpage_bsreclassification';
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.BSReclassification_BeforeLoad = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.BSReclassification_BeforeLoad.id = 'custpage_bsreclassification_beforeload';
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.StartPeriod = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.StartPeriod.id = 'custpage_startperiod';
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.EndPeriod = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.EndPeriod.id = 'custpage_endperiod';
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.Subsidiary = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.Subsidiary.id = 'custpage_subsidiary';
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.TemplateXML = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.TemplateXML.id = 'custpage_templatexml';
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.TemplateXML_BeforeLoad = {};
clu.wiz.IL.PrintBalanceSheet.step.ParametriEleborazione.fields.TemplateXML_BeforeLoad.id = 'custpage_templatexml_beforeload';
// RisultatoElaborazione
clu.wiz.IL.PrintBalanceSheet.step.RisultatoElaborazione.fields = {};
clu.wiz.IL.PrintBalanceSheet.step.RisultatoElaborazione.fields.HtmlResults = {};
clu.wiz.IL.PrintBalanceSheet.step.RisultatoElaborazione.fields.HtmlResults.id = 'custpage_htmlresults';


// ---------------------------------------------------------------------------------------------------------
// WIZARD IL Bill Sales Orders
// ---------------------------------------------------------------------------------------------------------
clu.wiz.IL.BillSalesOrders = {};
clu.wiz.IL.BillSalesOrders.func = {};
clu.wiz.IL.BillSalesOrders.vars = {};
// script legati al wizard
clu.wiz.IL.BillSalesOrders.script = {};
clu.wiz.IL.BillSalesOrders.script.SRV = {};
clu.wiz.IL.BillSalesOrders.script.SRV.id = 'customscript_clu_il27';
clu.wiz.IL.BillSalesOrders.script.SRV.deployments = {};
clu.wiz.IL.BillSalesOrders.script.SRV.deployments.BillSalesOrders = {};
clu.wiz.IL.BillSalesOrders.script.SRV.deployments.BillSalesOrders.id = 'customdeploy_clu_il27_1';
clu.wiz.IL.BillSalesOrders.script.SRV.params = {};
clu.wiz.IL.BillSalesOrders.script.SRV.params.LivelloVerboseDebug = {};
clu.wiz.IL.BillSalesOrders.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il27_1';
clu.wiz.IL.BillSalesOrders.script.SRV.params.LimitaVerboseDebugA = {};
clu.wiz.IL.BillSalesOrders.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il27_2';
clu.wiz.IL.BillSalesOrders.script.CLI = {};
clu.wiz.IL.BillSalesOrders.script.CLI.id = 'customscript_clu_il28';
// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.BillSalesOrders.fields = {};
clu.wiz.IL.BillSalesOrders.fields.IdCurrentStep = {};
clu.wiz.IL.BillSalesOrders.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.BillSalesOrders.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.BillSalesOrders.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.BillSalesOrders.step = {};
clu.wiz.IL.BillSalesOrders.step.ParametriRicerca = {};
clu.wiz.IL.BillSalesOrders.step.ParametriRicerca.id = 'parametriricerca';
clu.wiz.IL.BillSalesOrders.step.AnteprimaOperazione = {};
clu.wiz.IL.BillSalesOrders.step.AnteprimaOperazione.id = 'anteprimaoperazione';
// ---
// CAMPI STEP
// ---
// ParametriRicerca
clu.wiz.IL.BillSalesOrders.step.ParametriRicerca.fields = {};
clu.wiz.IL.BillSalesOrders.step.ParametriRicerca.fields.RicercaPerEstrazione = {};
clu.wiz.IL.BillSalesOrders.step.ParametriRicerca.fields.RicercaPerEstrazione.id = 'custpage_ricercaperestrazione';
// AnteprimaOperazione
clu.wiz.IL.BillSalesOrders.step.AnteprimaOperazione.fields = {};
clu.wiz.IL.BillSalesOrders.step.AnteprimaOperazione.fields.HtmlResults = {};
clu.wiz.IL.BillSalesOrders.step.AnteprimaOperazione.fields.HtmlResults.id = 'custpage_htmlresults';


// ---------------------------------------------------------------------------------------------------------
// WIZARD IL Liquidazione IVA
// ---------------------------------------------------------------------------------------------------------
clu.wiz.IL.VatSettlement = {};
clu.wiz.IL.VatSettlement.func = {};
clu.wiz.IL.VatSettlement.vars = {};
clu.wiz.IL.VatSettlement.cnst = {};
// costanti legate al wizard
clu.wiz.IL.VatSettlement.cnst.ViewVatSettlement = 'viewvatsettlement';
clu.wiz.IL.VatSettlement.cnst.CalculateProvisionalVatSettlement = 'calculateprovisionalvatsettlement';
clu.wiz.IL.VatSettlement.cnst.CalculateDefinitiveVatSettlement = 'calculatedefinitivevatsettlement';
clu.wiz.IL.VatSettlement.cnst.CalculateAnnualVatSettlement = 'calculateannualvatsettlement';
// script legati al wizard
clu.wiz.IL.VatSettlement.script = {};
clu.wiz.IL.VatSettlement.script.SRV = {};
clu.wiz.IL.VatSettlement.script.SRV.id = 'customscript_clu_il25';
clu.wiz.IL.VatSettlement.script.SRV.deployments = {};
clu.wiz.IL.VatSettlement.script.SRV.deployments.VatSettlement = {};
clu.wiz.IL.VatSettlement.script.SRV.deployments.VatSettlement.id = 'customdeploy_clu_il25_1';
clu.wiz.IL.VatSettlement.script.SRV.params = {};
clu.wiz.IL.VatSettlement.script.SRV.params.LivelloVerboseDebug = {};
clu.wiz.IL.VatSettlement.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il25_1';
clu.wiz.IL.VatSettlement.script.SRV.params.LimitaVerboseDebugA = {};
clu.wiz.IL.VatSettlement.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il25_2';
clu.wiz.IL.VatSettlement.script.CLI = {};
clu.wiz.IL.VatSettlement.script.CLI.id = 'customscript_clu_il26';

// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.VatSettlement.fields = {};
clu.wiz.IL.VatSettlement.fields.IdCurrentStep = {};
clu.wiz.IL.VatSettlement.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.VatSettlement.fields.UserEmail = {};
clu.wiz.IL.VatSettlement.fields.UserEmail.id = 'custpage_user_email_client';
clu.wiz.IL.VatSettlement.fields.ClientData = {};
clu.wiz.IL.VatSettlement.fields.ClientData.id = 'custpage_clientdata_client';
clu.wiz.IL.VatSettlement.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.VatSettlement.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.VatSettlement.step = {};
clu.wiz.IL.VatSettlement.step.SelectFilter = {};
clu.wiz.IL.VatSettlement.step.SelectFilter.id = 'selectfilter';
clu.wiz.IL.VatSettlement.step.SelectTaxPeriod = {};
clu.wiz.IL.VatSettlement.step.SelectTaxPeriod.id = 'selecttaxperiod';
clu.wiz.IL.VatSettlement.step.WaitExtractData = {};
clu.wiz.IL.VatSettlement.step.WaitExtractData.id = 'waitextractdata';
clu.wiz.IL.VatSettlement.step.PeriodData = {};
clu.wiz.IL.VatSettlement.step.PeriodData.id = 'perioddata';
clu.wiz.IL.VatSettlement.step.VatCompensation = {};
clu.wiz.IL.VatSettlement.step.VatCompensation.id = 'vatcompensation';
clu.wiz.IL.VatSettlement.step.ViewVatSettlement = {};
clu.wiz.IL.VatSettlement.step.ViewVatSettlement.id = 'viewvatsettlement';
// ---
// CAMPI STEP
// ---
clu.wiz.IL.VatSettlement.step.SelectFilter.fields = {};
clu.wiz.IL.VatSettlement.step.SelectFilter.fields.Subsidiary = {};
clu.wiz.IL.VatSettlement.step.SelectFilter.fields.Subsidiary.id = 'custpage_subsidiary';
clu.wiz.IL.VatSettlement.step.SelectFilter.fields.Operation = {};
clu.wiz.IL.VatSettlement.step.SelectFilter.fields.Operation.id = 'custpage_operation';
clu.wiz.IL.VatSettlement.step.SelectTaxPeriod.fields = {};
clu.wiz.IL.VatSettlement.step.SelectTaxPeriod.fields.TaxPeriod = {};
clu.wiz.IL.VatSettlement.step.SelectTaxPeriod.fields.TaxPeriod.id = 'custpage_taxperiod';
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields = {};
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields.ExtractDataComplete = {};
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields.ExtractDataComplete.id = 'custpage_extractdatacomplete';
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields.VATSettlementName = {};
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields.VATSettlementName.id = 'custpage_vatsettlementname';
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields.VATSettlementStatusName = {};
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields.VATSettlementStatusName.id = 'custpage_vatsettlementstatusname';
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields.VATSettlementSchedTaskLogMsg = {};
clu.wiz.IL.VatSettlement.step.WaitExtractData.fields.VATSettlementSchedTaskLogMsg.id = 'custpage_vatsettlementschedtasklogmsg';
clu.wiz.IL.VatSettlement.step.PeriodData.fields = {};
clu.wiz.IL.VatSettlement.step.PeriodData.fields.PeriodDataHTML = {};
clu.wiz.IL.VatSettlement.step.PeriodData.fields.PeriodDataHTML.id = 'custpage_perioddatahtml';
clu.wiz.IL.VatSettlement.step.VatCompensation.fields = {};
clu.wiz.IL.VatSettlement.step.VatCompensation.fields.ViewHTML = {};
clu.wiz.IL.VatSettlement.step.VatCompensation.fields.ViewHTML.id = 'custpage_viewhtml';
clu.wiz.IL.VatSettlement.step.VatCompensation.fields.VatCompensationAdditionalClientData = {};
clu.wiz.IL.VatSettlement.step.VatCompensation.fields.VatCompensationAdditionalClientData.id = 'custpage_vatcompensationadditionalclientdata';
clu.wiz.IL.VatSettlement.step.ViewVatSettlement.fields = {};
clu.wiz.IL.VatSettlement.step.ViewVatSettlement.fields.ViewHTML = {};
clu.wiz.IL.VatSettlement.step.ViewVatSettlement.fields.ViewHTML.id = 'custpage_viewhtml';


// ---------------------------------------------------------------------------------------------------------
// WIZARD IL Blacklist
// ---------------------------------------------------------------------------------------------------------
clu.wiz.IL.Blacklist = {};
clu.wiz.IL.Blacklist.func = {};
clu.wiz.IL.Blacklist.vars = {};
clu.wiz.IL.Blacklist.cnst = {};
// script legati al wizard
clu.wiz.IL.Blacklist.script = {};
clu.wiz.IL.Blacklist.script.SRV = {};
clu.wiz.IL.Blacklist.script.SRV.id = 'customscript_clu_il30';
clu.wiz.IL.Blacklist.script.SRV.deployments = {};
clu.wiz.IL.Blacklist.script.SRV.deployments.Blacklist = {};
clu.wiz.IL.Blacklist.script.SRV.deployments.Blacklist.id = 'customdeploy_clu_il30_1';
clu.wiz.IL.Blacklist.script.SRV.params = {};
clu.wiz.IL.Blacklist.script.SRV.params.LivelloVerboseDebug = {};
clu.wiz.IL.Blacklist.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il30_1';
clu.wiz.IL.Blacklist.script.SRV.params.LimitaVerboseDebugA = {};
clu.wiz.IL.Blacklist.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il30_2';
clu.wiz.IL.Blacklist.script.CLI = {};
clu.wiz.IL.Blacklist.script.CLI.id = 'customscript_clu_il31';
// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.Blacklist.fields = {};
clu.wiz.IL.Blacklist.fields.IdCurrentStep = {};
clu.wiz.IL.Blacklist.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.Blacklist.fields.UserEmail = {};
clu.wiz.IL.Blacklist.fields.UserEmail.id = 'custpage_user_email_client';
clu.wiz.IL.Blacklist.fields.ClientData = {};
clu.wiz.IL.Blacklist.fields.ClientData.id = 'custpage_clientdata_client';
clu.wiz.IL.Blacklist.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.Blacklist.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.Blacklist.step = {};
clu.wiz.IL.Blacklist.step.SelectFilter = {};
clu.wiz.IL.Blacklist.step.SelectFilter.id = 'selectfilter';
clu.wiz.IL.Blacklist.step.SelectData = {};
clu.wiz.IL.Blacklist.step.SelectData.id = 'selectdata';
clu.wiz.IL.Blacklist.step.AdditionalData = {};
clu.wiz.IL.Blacklist.step.AdditionalData.id = 'additionaldata';
// ---
// CAMPI STEP
// ---
clu.wiz.IL.Blacklist.step.SelectFilter.fields = {};
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Subsidiary = {};
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Subsidiary.id = 'custpage_subsidiary';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.BlacklistCountry = {};
clu.wiz.IL.Blacklist.step.SelectFilter.fields.BlacklistCountry.id = 'custpage_blacklistcountry';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period = {};
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.id = 'custpage_period';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Year = {};
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Year.id = 'custpage_year';
clu.wiz.IL.Blacklist.step.SelectData.fields = {};
clu.wiz.IL.Blacklist.step.SelectData.fields.SelectDataHTML = {};
clu.wiz.IL.Blacklist.step.SelectData.fields.SelectDataHTML.id = 'custpage_selectdatahtml';
clu.wiz.IL.Blacklist.step.SelectData.fields.DataFromClient = {};
clu.wiz.IL.Blacklist.step.SelectData.fields.DataFromClient.id = 'custpage_datafromclient';
clu.wiz.IL.Blacklist.step.AdditionalData.fields = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationSenderType = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationSenderType.id = 'custpage_declarationsendertype';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationType = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationType.id = 'custpage_declarationtype';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.CommunicationNumber = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.CommunicationNumber.id = 'custpage_communicationnumber';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DocumentNumber = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DocumentNumber.id = 'custpage_documentnumber';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.RepresentativeOfCompany = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.RepresentativeOfCompany.id = 'custpage_representativeofcompany';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.IntermediateFiscalCode = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.IntermediateFiscalCode.id = 'custpage_intermediatefiscalcode';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.IntermediateCAFNumber = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.IntermediateCAFNumber.id = 'custpage_intermediatecafnumber';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.IntermediateContractDate = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.IntermediateContractDate.id = 'custpage_intermediatecontractdate';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationPromise = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationPromise.id = 'custpage_declarationpromise';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.SoftwareProducerFiscalCode = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.SoftwareProducerFiscalCode.id = 'custpage_softwareproducerfiscalcode';
// ---
// VALORI CAMPI STEP
// ---
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values = {};
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.January = '01';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.February = '02';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.March = '03';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.April = '04';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.May = '05';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.June = '06';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.July = '07';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.August = '08';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.September = '09';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.October = '10';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.November = '11';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.December = '12';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.Quarter1 = 'T1';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.Quarter2 = 'T2';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.Quarter3 = 'T3';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.Quarter4 = 'T4';
clu.wiz.IL.Blacklist.step.SelectFilter.fields.Period.values.Annual = 'ANNUAL';
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationSenderType.values = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationSenderType.values.IdDeclarationSentByCompanyContributor = 1;
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationSenderType.values.IdDeclarationSentByIntermediateOrCAF = 10;
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationType.values = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationType.values.IdStandardDeclaration = 1;
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationType.values.IdSubstituteDeclaration = 2;
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationType.values.IdCancellationDeclaration = 3;
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationPromise.values = {};
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationPromise.values.IdDeclarationMadeByCompanyContributor = 0;
clu.wiz.IL.Blacklist.step.AdditionalData.fields.DeclarationPromise.values.IdDeclarationMadeByIntermediate = 1;


// ---------------------------------------------------------------------------------------------------------
// WIZARD IL Withholding Tax Declaration
// ---------------------------------------------------------------------------------------------------------
clu.wiz.IL.WhtDeclaration = {};
clu.wiz.IL.WhtDeclaration.func = {};
clu.wiz.IL.WhtDeclaration.vars = {};
clu.wiz.IL.WhtDeclaration.cnst = {};
// script legati al wizard
clu.wiz.IL.WhtDeclaration.script = {};
clu.wiz.IL.WhtDeclaration.script.SRV = {};
clu.wiz.IL.WhtDeclaration.script.SRV.id = 'customscript_clu_il45';
clu.wiz.IL.WhtDeclaration.script.SRV.deployments = {};
clu.wiz.IL.WhtDeclaration.script.SRV.deployments.WhtDeclaration = {};
clu.wiz.IL.WhtDeclaration.script.SRV.deployments.WhtDeclaration.id = 'customdeploy_clu_il45_1';
clu.wiz.IL.WhtDeclaration.script.SRV.params = {};
clu.wiz.IL.WhtDeclaration.script.SRV.params.LivelloVerboseDebug = {};
clu.wiz.IL.WhtDeclaration.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il45_1';
clu.wiz.IL.WhtDeclaration.script.SRV.params.LimitaVerboseDebugA = {};
clu.wiz.IL.WhtDeclaration.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il45_2';
clu.wiz.IL.WhtDeclaration.script.CLI = {};
clu.wiz.IL.WhtDeclaration.script.CLI.id = 'customscript_clu_il46';
// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.WhtDeclaration.fields = {};
clu.wiz.IL.WhtDeclaration.fields.IdCurrentStep = {};
clu.wiz.IL.WhtDeclaration.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.WhtDeclaration.fields.UserEmail = {};
clu.wiz.IL.WhtDeclaration.fields.UserEmail.id = 'custpage_user_email_client';
clu.wiz.IL.WhtDeclaration.fields.ClientData = {};
clu.wiz.IL.WhtDeclaration.fields.ClientData.id = 'custpage_clientdata_client';
clu.wiz.IL.WhtDeclaration.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.WhtDeclaration.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.WhtDeclaration.step = {};
clu.wiz.IL.WhtDeclaration.step.SelectFilter = {};
clu.wiz.IL.WhtDeclaration.step.SelectFilter.id = 'selectfilter';
clu.wiz.IL.WhtDeclaration.step.SelectData = {};
clu.wiz.IL.WhtDeclaration.step.SelectData.id = 'selectdata';
clu.wiz.IL.WhtDeclaration.step.AdditionalData = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.id = 'additionaldata';
// ---
// CAMPI STEP
// ---
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields = {};
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Subsidiary = {};
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Subsidiary.id = 'custpage_subsidiary';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period = {};
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.id = 'custpage_period';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Year = {};
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Year.id = 'custpage_year';
clu.wiz.IL.WhtDeclaration.step.SelectData.fields = {};
clu.wiz.IL.WhtDeclaration.step.SelectData.fields.SelectDataHTML = {};
clu.wiz.IL.WhtDeclaration.step.SelectData.fields.SelectDataHTML.id = 'custpage_selectdatahtml';
clu.wiz.IL.WhtDeclaration.step.SelectData.fields.DataFromClient = {};
clu.wiz.IL.WhtDeclaration.step.SelectData.fields.DataFromClient.id = 'custpage_datafromclient';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationSenderType = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationSenderType.id = 'custpage_declarationsendertype';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationType = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationType.id = 'custpage_declarationtype';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CommunicationNumber = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CommunicationNumber.id = 'custpage_communicationnumber';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DocumentNumber = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DocumentNumber.id = 'custpage_documentnumber';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.Anticipation = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.Anticipation.id = 'custpage_anticipation';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.RepresentativeOfCompany = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.RepresentativeOfCompany.id = 'custpage_representativeofcompany';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateFiscalCode = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateFiscalCode.id = 'custpage_intermediatefiscalcode';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateCAFNumber = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateCAFNumber.id = 'custpage_intermediatecafnumber';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateContractDate = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateContractDate.id = 'custpage_intermediatecontractdate';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateSignature = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateSignature.id = 'custpage_intermediatesignature';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CompanySignature = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CompanySignature.id = 'custpage_companysignature';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CompanySignatureDate = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CompanySignatureDate.id = 'custpage_companysignaturedate';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationPromise = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationPromise.id = 'custpage_declarationpromise';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.SoftwareProducerFiscalCode = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.SoftwareProducerFiscalCode.id = 'custpage_softwareproducerfiscalcode';
// ---
// VALORI CAMPI STEP
// ---
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values = {};
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.January = '01';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.February = '02';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.March = '03';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.April = '04';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.May = '05';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.June = '06';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.July = '07';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.August = '08';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.September = '09';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.October = '10';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.November = '11';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.December = '12';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.Quarter1 = 'T1';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.Quarter2 = 'T2';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.Quarter3 = 'T3';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.Quarter4 = 'T4';
clu.wiz.IL.WhtDeclaration.step.SelectFilter.fields.Period.values.Annual = 'AA';
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationSenderType.values = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationSenderType.values.IdDeclarationSentByCompanyContributor = 1;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationSenderType.values.IdDeclarationSentByIntermediateOrCAF = 10;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationType.values = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationType.values.IdStandardDeclaration = 1;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationType.values.IdSubstituteDeclaration = 2;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationType.values.IdCancellationDeclaration = 3;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.Anticipation.values = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.Anticipation.values.No = 0;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.Anticipation.values.Yes = 1;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateSignature.values = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateSignature.values.NotSigned = 0;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.IntermediateSignature.values.Signed = 1;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CompanySignature.values = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CompanySignature.values.NotSigned = 0;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.CompanySignature.values.Signed = 1;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationPromise.values = {};
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationPromise.values.IdDeclarationMadeAndSentByTaxPayer = 0;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationPromise.values.IdDeclarationMadeByTaxPayerAndSentByIntermediate = 1;
clu.wiz.IL.WhtDeclaration.step.AdditionalData.fields.DeclarationPromise.values.IdDeclarationMadeAndSentByIntermediate = 2;


// ---------------------------------------------------------------------------------------------------------
// WIZARD IL Annual Transaction Declaration
// ---------------------------------------------------------------------------------------------------------
clu.wiz.IL.AnnualTranDecl = {};
clu.wiz.IL.AnnualTranDecl.func = {};
clu.wiz.IL.AnnualTranDecl.vars = {};
clu.wiz.IL.AnnualTranDecl.cnst = {};
// script legati al wizard
clu.wiz.IL.AnnualTranDecl.script = {};
clu.wiz.IL.AnnualTranDecl.script.SRV = {};
clu.wiz.IL.AnnualTranDecl.script.SRV.id = 'customscript_clu_il49';
clu.wiz.IL.AnnualTranDecl.script.SRV.deployments = {};
clu.wiz.IL.AnnualTranDecl.script.SRV.deployments.AnnualTranDecl = {};
clu.wiz.IL.AnnualTranDecl.script.SRV.deployments.AnnualTranDecl.id = 'customdeploy_clu_il49_1';
clu.wiz.IL.AnnualTranDecl.script.SRV.params = {};
clu.wiz.IL.AnnualTranDecl.script.SRV.params.LivelloVerboseDebug = {};
clu.wiz.IL.AnnualTranDecl.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il49_1';
clu.wiz.IL.AnnualTranDecl.script.SRV.params.LimitaVerboseDebugA = {};
clu.wiz.IL.AnnualTranDecl.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il49_2';
clu.wiz.IL.AnnualTranDecl.script.CLI = {};
clu.wiz.IL.AnnualTranDecl.script.CLI.id = 'customscript_clu_il50';
// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.AnnualTranDecl.fields = {};
clu.wiz.IL.AnnualTranDecl.fields.IdCurrentStep = {};
clu.wiz.IL.AnnualTranDecl.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.AnnualTranDecl.fields.UserEmail = {};
clu.wiz.IL.AnnualTranDecl.fields.UserEmail.id = 'custpage_user_email_client';
clu.wiz.IL.AnnualTranDecl.fields.ClientData = {};
clu.wiz.IL.AnnualTranDecl.fields.ClientData.id = 'custpage_clientdata_client';
clu.wiz.IL.AnnualTranDecl.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.AnnualTranDecl.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.AnnualTranDecl.step = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.id = 'selectfilter';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.id = 'additionaldata';
// ---
// CAMPI STEP
// ---
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Subsidiary = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Subsidiary.id = 'custpage_subsidiary';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.id = 'custpage_period';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Year = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Year.id = 'custpage_year';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.TypeOperation = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.TypeOperation.id = 'custpage_typeoperation';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationSenderType = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationSenderType.id = 'custpage_declarationsendertype';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationType = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationType.id = 'custpage_declarationtype';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.CommunicationNumber = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.CommunicationNumber.id = 'custpage_communicationnumber';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DocumentNumber = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DocumentNumber.id = 'custpage_documentnumber';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.RepresentativeOfCompany = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.RepresentativeOfCompany.id = 'custpage_representativeofcompany';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.IntermediateFiscalCode = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.IntermediateFiscalCode.id = 'custpage_intermediatefiscalcode';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.IntermediateCAFNumber = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.IntermediateCAFNumber.id = 'custpage_intermediatecafnumber';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.IntermediateContractDate = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.IntermediateContractDate.id = 'custpage_intermediatecontractdate';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationPromise = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationPromise.id = 'custpage_declarationpromise';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.SoftwareProducerFiscalCode = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.SoftwareProducerFiscalCode.id = 'custpage_softwareproducerfiscalcode';
// ---
// VALORI CAMPI STEP
// ---
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.January = '01';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.February = '02';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.March = '03';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.April = '04';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.May = '05';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.June = '06';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.July = '07';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.August = '08';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.September = '09';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.October = '10';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.November = '11';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.December = '12';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.Quarter1 = 'T1';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.Quarter2 = 'T2';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.Quarter3 = 'T3';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.Quarter4 = 'T4';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.Period.values.Annual = 'AA';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.TypeOperation.values = {};
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.TypeOperation.values.CheckData = 'CLU_IL__WIZ_ANNUALTRANDECL__TYPEOPERATION__CHECKDATA';
clu.wiz.IL.AnnualTranDecl.step.SelectFilter.fields.TypeOperation.values.GenerateFile = 'CLU_IL__WIZ_ANNUALTRANDECL__TYPEOPERATION__GENERATEFILE';
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationSenderType.values = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationSenderType.values.IdDeclarationSentByCompanyContributor = 1;
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationSenderType.values.IdDeclarationSentByIntermediateOrCAF = 10;
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationType.values = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationType.values.IdStandardDeclaration = 1;
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationType.values.IdSubstituteDeclaration = 2;
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationType.values.IdCancellationDeclaration = 3;
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationPromise.values = {};
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationPromise.values.IdDeclarationMadeByCompanyContributor = 0;
clu.wiz.IL.AnnualTranDecl.step.AdditionalData.fields.DeclarationPromise.values.IdDeclarationMadeByIntermediate = 1;


// ---------------------------------------------------------------------------------------------------------
// WIZARD IL Intrastat
// ---------------------------------------------------------------------------------------------------------
clu.wiz.IL.Intrastat = {};
clu.wiz.IL.Intrastat.func = {};
clu.wiz.IL.Intrastat.vars = {};
clu.wiz.IL.Intrastat.cnst = {};
// script legati al wizard
clu.wiz.IL.Intrastat.script = {};
clu.wiz.IL.Intrastat.script.SRV = {};
clu.wiz.IL.Intrastat.script.SRV.id = 'customscript_clu_il55';
clu.wiz.IL.Intrastat.script.SRV.deployments = {};
clu.wiz.IL.Intrastat.script.SRV.deployments.Intrastat = {};
clu.wiz.IL.Intrastat.script.SRV.deployments.Intrastat.id = 'customdeploy_clu_il55_1';
clu.wiz.IL.Intrastat.script.SRV.params = {};
clu.wiz.IL.Intrastat.script.SRV.params.LivelloVerboseDebug = {};
clu.wiz.IL.Intrastat.script.SRV.params.LivelloVerboseDebug.id = 'custscript_clu_il55_1';
clu.wiz.IL.Intrastat.script.SRV.params.LimitaVerboseDebugA = {};
clu.wiz.IL.Intrastat.script.SRV.params.LimitaVerboseDebugA.id = 'custscript_clu_il55_2';
clu.wiz.IL.Intrastat.script.CLI = {};
clu.wiz.IL.Intrastat.script.CLI.id = 'customscript_clu_il56';
// ---
// CAMPI COMUNI
// ---
clu.wiz.IL.Intrastat.fields = {};
clu.wiz.IL.Intrastat.fields.IdCurrentStep = {};
clu.wiz.IL.Intrastat.fields.IdCurrentStep.id = 'custpage_current_step_client';
clu.wiz.IL.Intrastat.fields.UserEmail = {};
clu.wiz.IL.Intrastat.fields.UserEmail.id = 'custpage_user_email_client';
clu.wiz.IL.Intrastat.fields.ClientData = {};
clu.wiz.IL.Intrastat.fields.ClientData.id = 'custpage_clientdata_client';
clu.wiz.IL.Intrastat.fields.VerboseDebug_Viewer = {};
clu.wiz.IL.Intrastat.fields.VerboseDebug_Viewer.id = 'custpage_verbosedebugviewer_client';
// ---
// STEP
// ---
clu.wiz.IL.Intrastat.step = {};
clu.wiz.IL.Intrastat.step.SelectFilter = {};
clu.wiz.IL.Intrastat.step.SelectFilter.id = 'selectfilter';
clu.wiz.IL.Intrastat.step.AdditionalData = {};
clu.wiz.IL.Intrastat.step.AdditionalData.id = 'additionaldata';
// ---
// CAMPI STEP
// ---
clu.wiz.IL.Intrastat.step.SelectFilter.fields = {};
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Subsidiary = {};
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Subsidiary.id = 'custpage_subsidiary';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period = {};
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.id = 'custpage_period';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Year = {};
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Year.id = 'custpage_year';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.TypeOperation = {};
clu.wiz.IL.Intrastat.step.SelectFilter.fields.TypeOperation.id = 'custpage_typeoperation';
clu.wiz.IL.Intrastat.step.AdditionalData.fields = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationSenderType = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationSenderType.id = 'custpage_declarationsendertype';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationType = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationType.id = 'custpage_declarationtype';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationNumberSales = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationNumberSales.id = 'custpage_declarationnumbersales';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationNumberPurchase = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationNumberPurchase.id = 'custpage_declarationnumberpurchase';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DelegateSubjectVATRegNumber = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DelegateSubjectVATRegNumber.id = 'custpage_delegatesubjectvatregnumber';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.ChangePeriodicity = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.ChangePeriodicity.id = 'custpage_changepriodicity';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.FirstDeclaration = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.FirstDeclaration.id = 'custpage_firstdeclaration';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.CheckSalesMandatoryField = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.CheckSalesMandatoryField.id = 'custpage_checksalesmandatoryfield';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.CheckPurchaseMandatoryField = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.CheckPurchaseMandatoryField.id = 'custpage_checkpurchasemandatoryfield';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.CustomsCode = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.CustomsCode.id = 'custpage_customscode';

// ---
// VALORI CAMPI STEP
// ---
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values = {};
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.January = '01';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.February = '02';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.March = '03';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.April = '04';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.May = '05';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.June = '06';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.July = '07';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.August = '08';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.September = '09';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.October = '10';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.November = '11';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.December = '12';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.Quarter1 = 'Q1';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.Quarter2 = 'Q2';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.Quarter3 = 'Q3';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.Period.values.Quarter4 = 'Q4';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.TypeOperation.values = {};
clu.wiz.IL.Intrastat.step.SelectFilter.fields.TypeOperation.values.CheckData = 'CLU_IL__WIZ_INTRASTAT__TYPEOPERATION__CHECKDATA';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.TypeOperation.values.GenerateFile = 'CLU_IL__WIZ_INTRASTAT__TYPEOPERATION__GENERATEFILE';
clu.wiz.IL.Intrastat.step.SelectFilter.fields.TypeOperation.values.EnterPreviousDeclaration = 'CLU_IL__WIZ_INTRASTAT__TYPEOPERATION__ENTERPREVIOUSDECLARATION';
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationSenderType.values = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationSenderType.values.IdDeclarationSentByCompanyContributor = 1;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationSenderType.values.IdDeclarationSentByDelegateSubject = 2;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationType.values = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationType.values.IdStandardDeclaration = 1;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.DeclarationType.values.IdCorrectiveDeclaration = 2;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.ChangePeriodicity.values = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.ChangePeriodicity.values.FullQuarter = 0;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.ChangePeriodicity.values.FirstMonth = 8;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.ChangePeriodicity.values.FirstAndSecondMonth = 9;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.FirstDeclaration.values = {};
clu.wiz.IL.Intrastat.step.AdditionalData.fields.FirstDeclaration.values.StandardDeclation = 0;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.FirstDeclaration.values.FirstDeclaration = 7;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.FirstDeclaration.values.VATChangendOrActivityClosed = 8;
clu.wiz.IL.Intrastat.step.AdditionalData.fields.FirstDeclaration.values.FirstDeclarationPostVATChanged = 9;




// *********************************************************************************************************
// IL CLIENT REPORTS
// *********************************************************************************************************

// ---------------------------------------------------------------------------------------------------------
// VAT REGISTER DATA PROXY
// ---------------------------------------------------------------------------------------------------------
clu.sui.IL.VatRegisterReportDataProxy = {};
// ---------------------------------------------------------------------------------------------------------

// ---------------------------------------------------------------------------------------------------------
// GENERAL LEDGER DATA PROXY
// ---------------------------------------------------------------------------------------------------------
clu.sui.IL.GLReportDataProxy = {};
// ---------------------------------------------------------------------------------------------------------

// ---------------------------------------------------------------------------------------------------------
// TRANSACTIONS EXTRACTOR
// ---------------------------------------------------------------------------------------------------------
clu.sui.IL.VatRegisterPagesCreator = {};
// ---------------------------------------------------------------------------------------------------------
// SCRIPT
clu.sui.IL.VatRegisterPagesCreator.script = {};
clu.sui.IL.VatRegisterPagesCreator.script.SRV = {};
clu.sui.IL.VatRegisterPagesCreator.script.SRV.id = 'customscript_clu_il37';
clu.sui.IL.VatRegisterPagesCreator.script.SRV.deployments = {};
clu.sui.IL.VatRegisterPagesCreator.script.SRV.deployments.VatRegisterPagesCreator = {};
clu.sui.IL.VatRegisterPagesCreator.script.SRV.deployments.VatRegisterPagesCreator.id = 'customdeploy_clu_il37_1';

// ---------------------------------------------------------------------------------------------------------
// FILE PROXY
// ---------------------------------------------------------------------------------------------------------
clu.sui.IL.AppsFileProxy = {};
// ---------------------------------------------------------------------------------------------------------
// SCRIPT
clu.sui.IL.AppsFileProxy.script = {};
clu.sui.IL.AppsFileProxy.script.SRV = {};
clu.sui.IL.AppsFileProxy.script.SRV.id = 'customscript_clu_il35';
clu.sui.IL.AppsFileProxy.script.SRV.deployments = {};
clu.sui.IL.AppsFileProxy.script.SRV.deployments.AppsFileProxy = {};
clu.sui.IL.AppsFileProxy.script.SRV.deployments.AppsFileProxy.id = 'customdeploy_clu_il35_1';


// ---------------------------------------------------------------------------------------------------------
// APP RUNNER
// ---------------------------------------------------------------------------------------------------------
clu.sui.IL.AppsRunner = {};
// ---------------------------------------------------------------------------------------------------------

// SCRIPT
clu.sui.IL.AppsRunner.script = {};
clu.sui.IL.AppsRunner.script.SRV = {};
clu.sui.IL.AppsRunner.script.SRV.id = 'customscript_clu_il33';
clu.sui.IL.AppsRunner.script.SRV.deployments = {};
clu.sui.IL.AppsRunner.script.SRV.deployments.AppsRunner = {};
clu.sui.IL.AppsRunner.script.SRV.deployments.AppsRunner.id = 'customdeploy_clu_il33_1';
clu.sui.IL.AppsRunner.script.SRV.params = {};
clu.sui.IL.AppsRunner.script.SRV.params.FileProxyScriptId = {};
clu.sui.IL.AppsRunner.script.SRV.params.FileProxyScriptId.id = 'custscript_clu_il33_2';
clu.sui.IL.AppsRunner.script.SRV.params.DataProxyScriptId = {};
clu.sui.IL.AppsRunner.script.SRV.params.DataProxyScriptId.id = 'custscript_clu_il33_1';
clu.sui.IL.AppsRunner.script.SRV.params.IsDebugMode = {};
clu.sui.IL.AppsRunner.script.SRV.params.IsDebugMode.id = 'custscript_clu_il33_3';

// FORM FIELDS
clu.sui.IL.AppsRunner.fields = {};
clu.sui.IL.AppsRunner.fields.AppRunnerIFrame = 'custpage_iframe';
// ---------------------------------------------------------------------------------------------------------

// *********************************************************************************************************
// END IL CLIENT REPORTS
// *********************************************************************************************************

/***
 * SAVED SEARCH
 * @type {{MaximumInvoiceDate:{id:string}, MaximumBillDate:{id:string}, MaximumInvoiceAndCreditMemoDate:{id:string},MaximumCreditMemoDate:{id:string}, MaximumCreditMemoDate:{id:string},MaximumDeliveryNoteDate:{id:string},MaximumItemFulfillmentDate:{id:string},MaximumECPurchaseDate:{id:string},MaximumNonECPurchaseDate:{id:string},MaximumInvoiceAndCreditMemoDateForRevCh_ECPurchase:{id:string},MaximumInvoiceAndCreditMemoDateForRevCh_NonECPurchase:{id:string},MaximumInvoiceAndCreditMemoDateForRevCh_NationalPurchase:{id:string},MaximumInvoiceAndCreditMemoDateForRevCh_NationalAndNonECPurchase:{id:string},AllInvoices:{id:string}}}
 */
clu.search.IL = {};
clu.search.IL.MaximumInvoiceDate = {};
clu.search.IL.MaximumInvoiceDate.id = 'customsearch_clu_il38';
clu.search.IL.MaximumBillDate = {};
clu.search.IL.MaximumBillDate.id = 'customsearch_clu_il_max_bill_billcredit';
clu.search.IL.MaximumBillDateRevCh = {};
clu.search.IL.MaximumBillDateRevCh.id = 'customsearch_clu_il_max_bill_billcred_rc';
clu.search.IL.MaximumBillDateNonRevCh = {};
clu.search.IL.MaximumBillDateNonRevCh.id = 'customsearch_clu_il35';
clu.search.IL.MaximumInvoiceAndCreditMemoDate = {};
clu.search.IL.MaximumInvoiceAndCreditMemoDate.id = 'customsearch_clu_il40';
clu.search.IL.MaximumCreditMemoDate = {};
clu.search.IL.MaximumCreditMemoDate.id = 'customsearch_clu_il39';
clu.search.IL.MaximumDeliveryNoteDate = {};
clu.search.IL.MaximumDeliveryNoteDate.id = 'customsearch_clu_il6';
clu.search.IL.MaximumItemFulfillmentDate = {};
clu.search.IL.MaximumItemFulfillmentDate.id = 'customsearch_clu_il7';
clu.search.IL.MaximumECPurchaseDate = {};
clu.search.IL.MaximumECPurchaseDate.id = 'customsearch_clu_il36';
clu.search.IL.MaximumNonECPurchaseDate = {};
clu.search.IL.MaximumNonECPurchaseDate.id = 'customsearch_clu_il37';
clu.search.IL.MaximumInvoiceAndCreditMemoDateForRevCh_ECPurchase = {};
clu.search.IL.MaximumInvoiceAndCreditMemoDateForRevCh_ECPurchase.id = 'customsearch_clu_il41';
clu.search.IL.MaximumInvoiceAndCreditMemoDateForRevCh_NonECPurchase = {};
clu.search.IL.MaximumInvoiceAndCreditMemoDateForRevCh_NonECPurchase.id = 'customsearch_clu_il42';
clu.search.IL.MaximumInvoiceAndCreditMemoDateForRevCh_NationalPurchase = {};
clu.search.IL.MaximumInvoiceAndCreditMemoDateForRevCh_NationalPurchase.id = 'customsearch_clu_il43';
clu.search.IL.MaximumInvoiceAndCreditMemoDateForRevCh_NationalAndNonECPurchase = {};
clu.search.IL.MaximumInvoiceAndCreditMemoDateForRevCh_NationalAndNonECPurchase.id = 'customsearch_clu_il46';
clu.search.IL.MaximumEInvoiceDate = {};
clu.search.IL.MaximumEInvoiceDate.id = 'customsearch_clu_il77';
clu.search.IL.MaximumECreditMemoDate = {};
clu.search.IL.MaximumECreditMemoDate.id = 'customsearch_clu_il78';
clu.search.IL.MaximumEInvoiceAndECreditMemoDate = {};
clu.search.IL.MaximumEInvoiceAndECreditMemoDate.id = 'customsearch_clu_il79';
clu.search.IL.MaximumVatMossInvoiceDate = {};
clu.search.IL.MaximumVatMossInvoiceDate.id = 'customsearch_clu_il85';
clu.search.IL.MaximumVatMossCreditMemoDate = {};
clu.search.IL.MaximumVatMossCreditMemoDate.id = 'customsearch_clu_il86';
clu.search.IL.MaximumVatMossInvoiceAndVatMossCreditMemoDate = {};
clu.search.IL.MaximumVatMossInvoiceAndVatMossCreditMemoDate.id = 'customsearch_clu_il87';
clu.search.IL.MaximumVatMossCashSaleDate = {};
clu.search.IL.MaximumVatMossCashSaleDate.id = 'customsearch_clu_il88';
clu.search.IL.MaximumVatMossCashRefundDate = {};
clu.search.IL.MaximumVatMossCashRefundDate.id = 'customsearch_clu_il89';
clu.search.IL.AllInvoices = {};
clu.search.IL.AllInvoices.id = 'customsearch_clu_il10';
clu.search.IL.AllBills_JournalEntry = {};
clu.search.IL.AllBills_JournalEntry.id = 'customsearch_clu_il66';
clu.search.IL.AllBills_VendorBill = {};
clu.search.IL.AllBills_VendorBill.id = 'customsearch_clu_il67';
clu.search.IL.AllDeliveryNotes = {};
clu.search.IL.AllDeliveryNotes.id = 'customsearch_clu_il9';
clu.search.IL.NationalBills = {};
clu.search.IL.NationalBills.id = 'customsearch_clu_il44';
clu.search.IL.NationalVendorCredits = {};
clu.search.IL.NationalVendorCredits.id = 'customsearch_clu_il45';
clu.search.IL.EcBills = {};
clu.search.IL.EcBills.id = 'customsearch_clu_il14';
clu.search.IL.EcVendorCredits = {};
clu.search.IL.EcVendorCredits.id = 'customsearch_clu_il17';
clu.search.IL.ExtraEcBills = {};
clu.search.IL.ExtraEcBills.id = 'customsearch_clu_il15';
clu.search.IL.ExtraEcVendorCredits = {};
clu.search.IL.ExtraEcVendorCredits.id = 'customsearch_clu_il18';
clu.search.IL.DeliveryNotes = {};
clu.search.IL.DeliveryNotes.id = 'customsearch_clu_il19';
clu.search.IL.ShippingInvoices = {};
clu.search.IL.ShippingInvoices.id = 'customsearch_clu_il20';
clu.search.IL.BSAccountsAmount = {};
clu.search.IL.BSAccountsAmount.id = 'customsearch_clu_il21';
clu.search.IL.LocateDuplicatedAccount = {};
clu.search.IL.LocateDuplicatedAccount.id = 'customsearch_clu_il22';
clu.search.IL.LocateDuplicatedCodes  = {};
clu.search.IL.LocateDuplicatedCodes.id = 'customsearch_clu_il23';
clu.search.IL.LocateMultipleSources_NegativeItem  = {};
clu.search.IL.LocateMultipleSources_NegativeItem.id = 'customsearch_clu_il24';
clu.search.IL.LocateMultipleSources_PositiveItem  = {};
clu.search.IL.LocateMultipleSources_PositiveItem.id = 'customsearch_clu_il26';
clu.search.IL.LocateSourceItemsMultipleDestinations  = {};
clu.search.IL.LocateSourceItemsMultipleDestinations.id = 'customsearch_clu_il25';
clu.search.IL.LocateDuplicatedSourceItems = {};
clu.search.IL.LocateDuplicatedSourceItems.id = 'customsearch_clu_il27';
clu.search.IL.ListSchedTaskOutstandingDebt = {};
clu.search.IL.ListSchedTaskOutstandingDebt.id = 'customsearch_clu_il29';
clu.search.IL.ListPaymentCreateFromRiBaWizard = {};
clu.search.IL.ListPaymentCreateFromRiBaWizard.id = 'customsearch_clu_il30';
clu.search.IL.ListOutstandingDebtCreatedFromWizard = {};
clu.search.IL.ListOutstandingDebtCreatedFromWizard.id = 'customsearch_clu_il31';
clu.search.IL.TransactionMainLine = {};
clu.search.IL.TransactionMainLine.id = 'customsearch_clu_il33';
clu.search.IL.VatSettlementDetailsAmount = {};
clu.search.IL.VatSettlementDetailsAmount.id = 'customsearch_clu_il34';
clu.search.IL.VATSettlementCashAccountingTransactions = {};
clu.search.IL.VATSettlementCashAccountingTransactions.id = 'customsearch_clu_il47';
clu.search.IL.BlacklistEntity = {};
clu.search.IL.BlacklistEntity.id = 'customsearch_clu_il52';
clu.search.IL.BlacklistTransaction = {};
clu.search.IL.BlacklistTransaction.id = 'customsearch_clu_il53';
clu.search.IL.VATRegisterPeges = {};
clu.search.IL.VATRegisterPeges.id = 'customsearch_clu_il50';
clu.search.IL.VATRegister = {};
clu.search.IL.VATRegister.id = 'customsearch_clu_il80';
clu.search.IL.VATRegisterRegistersStructure = {};
clu.search.IL.VATRegisterRegistersStructure.id = 'customsearch_clu_il81';
clu.search.IL.VATRegisterPDFDocuments = {};
clu.search.IL.VATRegisterPDFDocuments.id = 'customsearch_clu_il51';
clu.search.IL.VATRegisterFindOrphansPDFDocuments = {};
clu.search.IL.VATRegisterFindOrphansPDFDocuments.id = 'customsearch_clu_il56';
clu.search.IL.VATRegisterPrintingProcess = {};
clu.search.IL.VATRegisterPrintingProcess.id = 'customsearch_clu_il58';
clu.search.IL.VATRegisterPDFLinks = {};
clu.search.IL.VATRegisterPDFLinks.id = 'customsearch_clu_il59';
clu.search.IL.GeneralLedgerPrintingProcess = {};
clu.search.IL.GeneralLedgerPrintingProcess.id = 'customsearch_clu_il64';
clu.search.IL.GeneralLedgerPDFLinks = {};
clu.search.IL.GeneralLedgerPDFLinks.id = 'customsearch_clu_il63';
clu.search.IL.GeneralLedgerPeges = {};
clu.search.IL.GeneralLedgerPeges.id = 'customsearch_clu_il60';
clu.search.IL.GeneralLedger = {};
clu.search.IL.GeneralLedger.id = 'customsearch_clu_il61';
clu.search.IL.GeneralLedgerStructure = {};
clu.search.IL.GeneralLedgerStructure.id = 'customsearch_clu_il62';
clu.search.IL.BlackListFiles = {};
clu.search.IL.BlackListFiles.id = 'customsearch_clu_il65';
clu.search.IL.WhtDeclarationEntity = {};
clu.search.IL.WhtDeclarationEntity.id = 'customsearch_clu_il68';
clu.search.IL.WhtDeclarationTransaction = {};
clu.search.IL.WhtDeclarationTransaction.id = 'customsearch_clu_il69';
clu.search.IL.WhtDeclarationFiles = {};
clu.search.IL.WhtDeclarationFiles.id = 'customsearch_clu_il70';
clu.search.IL.WhtDeclarationPrintingProcess = {};
clu.search.IL.WhtDeclarationPrintingProcess.id = 'customsearch_clu_il71';
clu.search.IL.TransactionConsolidatedExchangeRateNone = {};
clu.search.IL.TransactionConsolidatedExchangeRateNone.id = 'customsearch_clu_il72';
clu.search.IL.AnnualTranDeclTransaction = {};
clu.search.IL.AnnualTranDeclTransaction.id = 'customsearch_clu_il73';
clu.search.IL.AnnualTranDeclStatus = {};
clu.search.IL.AnnualTranDeclStatus.id = 'customsearch_clu_il74';
clu.search.IL.AnnualTranDeclFile = {};
clu.search.IL.AnnualTranDeclFile.id = 'customsearch_clu_il75';
clu.search.IL.ListSchedTaskBankFlow = {};
clu.search.IL.ListSchedTaskBankFlow.id = 'customsearch_clu_il76';
clu.search.IL.IntrastatTransaction = {};
clu.search.IL.IntrastatTransaction.id = 'customsearch_clu_il82';
clu.search.IL.IntrastatDeclarationStatus = {};
clu.search.IL.IntrastatDeclarationStatus.id = 'customsearch_clu_il83';
// ----------------------------------------------------------
// INSTALL SCRIPT
// ----------------------------------------------------------
clu.inst.IL.MainInstall = {};
clu.inst.IL.MainInstall.func = {};
clu.inst.IL.MainInstall.vars = {};
// ----------------------------------------------------------



/***
*@type {{id:string,fields:{id:{id:string},name:{id:string},Inactive:{id:string},AppName:{id:string},IndexPath:{id:string},UrlKeyID:{id:string},SuiteletDataProxyID:{id:string},SuiteletFileProxyID:{id:string},IsDebugMode:{id:string}},proxy:{}}}
*/
clu.tab.IL.ClientReport = {};
clu.tab.IL.ClientReport.id = 'customrecord_clu_il25';

// ------------------------
// Table fields
// ------------------------
clu.tab.IL.ClientReport.fields = {};
clu.tab.IL.ClientReport.fields.id = {};
clu.tab.IL.ClientReport.fields.id.id = 'internalid';
clu.tab.IL.ClientReport.fields.name = {};
clu.tab.IL.ClientReport.fields.name.id = 'name';
clu.tab.IL.ClientReport.fields.Inactive = {};
clu.tab.IL.ClientReport.fields.Inactive.id = 'isinactive';
clu.tab.IL.ClientReport.fields.AppName={};
clu.tab.IL.ClientReport.fields.AppName.id='custrecord_clu_il25_1';
clu.tab.IL.ClientReport.fields.IndexPath={};
clu.tab.IL.ClientReport.fields.IndexPath.id='custrecord_clu_il25_2';
clu.tab.IL.ClientReport.fields.UrlKeyID={};
clu.tab.IL.ClientReport.fields.UrlKeyID.id='custrecord_clu_il25_3';
clu.tab.IL.ClientReport.fields.SuiteletDataProxyID={};
clu.tab.IL.ClientReport.fields.SuiteletDataProxyID.id='custrecord_clu_il25_4';
clu.tab.IL.ClientReport.fields.SuiteletFileProxyID={};
clu.tab.IL.ClientReport.fields.SuiteletFileProxyID.id='custrecord_clu_il25_5';
clu.tab.IL.ClientReport.fields.IsDebugMode={};
clu.tab.IL.ClientReport.fields.IsDebugMode.id= 'custrecord_clu_il25_6';

// ------------------------
// Data Access Functions
// ------------------------
clu.tab.IL.ClientReport.proxy={};
/**
 * @param _P
 * @type {{saIdColonneEstrazione:[string],nIdRecord:number}}
 * @returns {nlobjSearchResult[]}
 */
clu.tab.IL.ClientReport.proxy.getRecord = function(_P) {
 	var _L = {};
  _L.oaParDescr = [{id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.IL.ClientReport.fields})},
                    {id: 'nIdRecord', defVal: null},
                    {id: 'sUrlKeyID', defVal: null}];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.IL.ClientReport.id,
                                           oMapFiltersColumns: {nIdRecord: clu.tab.IL.ClientReport.fields.id.id,
                                                                sUrlKeyID: clu.tab.IL.ClientReport.fields.UrlKeyID.id},
                                           oMapFiltersValues: _P,
                                           saIdColonneEstrazione: _P.saIdColonneEstrazione});
  }


clu.func.IL.ClientReportsCommons = {};

clu.func.IL.ClientReportsCommons._getRandomSixDigitsNumber = function()
{
  return Math.floor(Math.random() * 999999) + 100000
}



clu.func.IL.ReportsDebugger = {};

var _G = {};
_G.sIdRequest = clu.func.IL.ClientReportsCommons._getRandomSixDigitsNumber();

clu.func.IL.ReportsDebugger._log_Error = function(_P)
{
	var _L = {};
  _L.oaParDescr = new Array({id: 'sWhichMethod'},
                            {id: 'sLogMessage'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
	
	_L.sType = 'ERROR';
	_L.sWhichMethod = _P.sWhichMethod;
	_L.sLogMessage = _P.sLogMessage;
	
	clu.func.IL.ReportsDebugger._logExecution({sType: _L.sType, sWhichMethod: _L.sWhichMethod, sLogMessage: _L.sLogMessage})
}

clu.func.IL.ReportsDebugger._log_Audit = function(_P)
{
	var _L = {};
  _L.oaParDescr = new Array({id: 'sWhichMethod'},
                            {id: 'sLogMessage'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

	_L.sType = 'AUDIT';
	_L.sWhichMethod = _P.sWhichMethod;
	_L.sLogMessage = _P.sLogMessage;
	
	clu.func.IL.ReportsDebugger._logExecution({sType: _L.sType, sWhichMethod: _L.sWhichMethod, sLogMessage: _L.sLogMessage})
}

clu.func.IL.ReportsDebugger._log_Debug = function(_P)
{
	var _L = {};
  _L.oaParDescr = new Array({id: 'sWhichMethod'},
                            {id: 'sLogMessage'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
	
	_L.sType = 'DEBUG';
	_L.sWhichMethod = _P.sWhichMethod;
	_L.sLogMessage = _P.sLogMessage;
	
	clu.func.IL.ReportsDebugger._logExecution({sType: _L.sType, sWhichMethod: _L.sWhichMethod, sLogMessage: _L.sLogMessage})
}

clu.func.IL.ReportsDebugger._logExecution = function(_P)
{
	var _L = {};
	
	_L.sCurrentSessionId = clu.func.IL.ClientReports.getClientSessionId()
	
	_L.oDate1 = new Date (),
	_L.oDate = new Date (_L.oDate1);
	_L.oDate.setHours ( _L.oDate1.getHours() + 9 );
	
  _L.sMilliseconds = _L.oDate.getMilliseconds() + ''
  _L.sPaddedMilliseconds = clu.func.IL.ReportsDebugger._padRightString(_L.sMilliseconds,3,'0')
  
  _L.sUnitsUsage = nlapiGetContext().getRemainingUsage();
  _L.sPaddedRemainedUsage = clu.func.IL.ReportsDebugger._padLeftString('' + _L.sUnitsUsage,4,'0')
  
  _L.sIdApplication = clu.func.IL.ClientReports.getClientApplicationId();
  
	_L.sCurrentTime = _L.oDate.toTimeString().replace(/.*(\d{2}:\d{2}:\d{2}).*/, "$1") + ':' + _L.sPaddedMilliseconds;
	_L.sMsgPrefix = '[SID_'+ _L.sCurrentSessionId +'][AID_'+ _L.sIdApplication +'][RID_'+ _G.sIdRequest +']['+ _L.sCurrentTime +']['+ _L.sPaddedRemainedUsage +']:'
	
	_L.sRemainingDumpStr = _P.sLogMessage;
	
  _L.nMaxCHarsPerLog = 3950; // al netto di prefissi di log (48 chars: 10 per session ID, 10 per application ID, 10 per request ID, 4 per unit usage e 14 per timestamp)
  _L.nMaxNumberOfMexBeforeLogIntoFile = 6; 
  
	if (typeof(_L.sRemainingDumpStr) != 'undefined' && _L.sRemainingDumpStr != null)
	{
    _L.bOneLogWritten = false;
    _L.iCount = 0;
    while (_L.sRemainingDumpStr.length > 0 || !_L.bOneLogWritten)
    {
      _L.sLoggingPart = _L.sRemainingDumpStr.substr(0, _L.nMaxCHarsPerLog);
      _L.sRemainingDumpStr = _L.sRemainingDumpStr.substr(_L.nMaxCHarsPerLog);
  
      _L.iCount++;
      _L.bOneLogWritten = true;
      
      nlapiLogExecution(_P.sType,_P.sWhichMethod + '_' + _L.iCount, _L.sMsgPrefix + _L.sLoggingPart)
    }
	}
	
}

clu.func.IL.ReportsDebugger._logIntoFile = function(_P)
{
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sFileName'},
                            {id: 'sMsg'});
  
	_L.sFileUrl = null;
	// la log into file serve solo se ambiente di DEV (per loggare grandi strutture dati in fase di debug)
  if (nlapiGetContext().getCompany() == 'TSTDRV1191966')
  {
    _L.nIdFolder = 1689;
  
    _L.oFile = nlapiCreateFile(_P.sFileName,'PLAINTEXT',_P.sMsg);
    _L.oFile.setFolder(_L.nIdFolder);
    _L.nIdFile = nlapiSubmitFile(_L.oFile);
    
    _L.oCreatedFile = nlapiLoadFile(_L.nIdFile);
    _L.sFileUrl = _L.oCreatedFile.getURL()
    
    
  }
  return _L.sFileUrl
}

clu.func.IL.ReportsDebugger._padRightString = function (string, wantedlength, whichcharadd) 
{
    var string = string + '';
    var newString = string;

    for (var i = string.length; i < parseInt(wantedlength); i++)
    {
      newString = newString + whichcharadd;
    }
    return newString
}

clu.func.IL.ReportsDebugger._padLeftString = function (string, wantedlength, whichcharadd) 
{
    var string = string + '';
    var newString = string;

    for (var i = string.length; i < parseInt(wantedlength); i++)
    {
      newString = whichcharadd + newString;
    }
    return newString
}




// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.Subsidiary = {};
clu.tab.FW.Subsidiary.id = 'subsidiary';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.Subsidiary.fields = {};
clu.tab.FW.Subsidiary.fields.id = {};
clu.tab.FW.Subsidiary.fields.id.id = 'internalid';
clu.tab.FW.Subsidiary.fields.name = {};
clu.tab.FW.Subsidiary.fields.name.id = 'name';
clu.tab.FW.Subsidiary.fields.NameNoHierarchy = {};
clu.tab.FW.Subsidiary.fields.NameNoHierarchy.id = 'namenohierarchy';
clu.tab.FW.Subsidiary.fields.PartitaIva = {};
clu.tab.FW.Subsidiary.fields.PartitaIva.id = 'federalidnumber'; // Da usare per recuperare la Partita Iva da un oggetto nlObjRecord
clu.tab.FW.Subsidiary.fields.PartitaIva_Search = {};
clu.tab.FW.Subsidiary.fields.PartitaIva_Search.id = 'taxidnum'; // Da usare per recuperare la Partita Iva da un oggetto nlobjSearchResult
clu.tab.FW.Subsidiary.fields.Address1 = {};
clu.tab.FW.Subsidiary.fields.Address1.id = 'addr1';              // Da usare per recuperare l'indirizzo1 da un oggetto nlObjRecord
clu.tab.FW.Subsidiary.fields.Address1_Search = {};
clu.tab.FW.Subsidiary.fields.Address1_Search.id = 'address1';    // Da usare per recuperare l'indirizzo1 da un oggetto nlobjSearchResult
clu.tab.FW.Subsidiary.fields.Address2 = {};
clu.tab.FW.Subsidiary.fields.Address2.id = 'addr2';              // Da usare per recuperare l'indirizzo1 da un oggetto nlObjRecord
clu.tab.FW.Subsidiary.fields.Address3 = {};
clu.tab.FW.Subsidiary.fields.Address3.id = 'addr3';              // Da usare per recuperare l'indirizzo1 da un oggetto nlObjRecord
clu.tab.FW.Subsidiary.fields.City = {};
clu.tab.FW.Subsidiary.fields.City.id = 'city';
clu.tab.FW.Subsidiary.fields.Country = {};
clu.tab.FW.Subsidiary.fields.Country.id = 'country';
clu.tab.FW.Subsidiary.fields.State = {};
clu.tab.FW.Subsidiary.fields.State.id = 'state';
clu.tab.FW.Subsidiary.fields.Zip = {};
clu.tab.FW.Subsidiary.fields.Zip.id = 'zip';
clu.tab.FW.Subsidiary.fields.Currency = {};
clu.tab.FW.Subsidiary.fields.Currency.id = 'currency';
clu.tab.FW.Subsidiary.fields.FiscalCalendar = {};
clu.tab.FW.Subsidiary.fields.FiscalCalendar.id = 'fiscalcalendar';
clu.tab.FW.Subsidiary.fields.Legalname = {};
clu.tab.FW.Subsidiary.fields.Legalname.id = 'legalname';
clu.tab.FW.Subsidiary.fields.Inactive = {};
clu.tab.FW.Subsidiary.fields.Inactive.id = 'isinactive';
clu.tab.FW.Subsidiary.fields.Fax = {};
clu.tab.FW.Subsidiary.fields.Fax.id = 'fax';
clu.tab.FW.Subsidiary.fields.Email = {};
clu.tab.FW.Subsidiary.fields.Email.id = 'email';

// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.Subsidiary.proxy = {};
// estrae tutti i record con i parametri specificati
clu.tab.FW.Subsidiary.proxy.getRecord = function(_P) {
  var _L = {};
  _L.oaParDescr = [{id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.Subsidiary.fields})},
                   {id: 'nIdRecord', defVal: null}];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.saIdColonneEstrazione = _P.saIdColonneEstrazione;
  
  // tolgo le colonne non supportate dall'oggetto nlobjSearchResult
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Subsidiary.fields.PartitaIva.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Subsidiary.fields.Address1.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Subsidiary.fields.Address2.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Subsidiary.fields.Address3.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Subsidiary.fields.FiscalCalendar.id});
  
  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.FW.Subsidiary.id,
                                           oMapFiltersColumns: {nIdRecord: clu.tab.FW.Subsidiary.fields.id.id},
                                           oMapFiltersValues: _P,
                                           saIdColonneEstrazione: _L.saIdColonneEstrazione});
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.AccountingPeriod = {};
clu.tab.FW.AccountingPeriod.id = 'accountingperiod';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.AccountingPeriod.fields = {};
clu.tab.FW.AccountingPeriod.fields.id = {};
clu.tab.FW.AccountingPeriod.fields.id.id = 'internalid';
clu.tab.FW.AccountingPeriod.fields.PeriodName = {};
clu.tab.FW.AccountingPeriod.fields.PeriodName.id = 'periodname';
clu.tab.FW.AccountingPeriod.fields.StartDate = {};
clu.tab.FW.AccountingPeriod.fields.StartDate.id = 'startdate';
clu.tab.FW.AccountingPeriod.fields.EndDate = {};
clu.tab.FW.AccountingPeriod.fields.EndDate.id = 'enddate';
clu.tab.FW.AccountingPeriod.fields.IsQuarter = {};
clu.tab.FW.AccountingPeriod.fields.IsQuarter.id = 'isquarter';
clu.tab.FW.AccountingPeriod.fields.FiscalCalendar = {};
clu.tab.FW.AccountingPeriod.fields.FiscalCalendar.id = 'fiscalcalendar';
clu.tab.FW.AccountingPeriod.fields.Inactive = {};
clu.tab.FW.AccountingPeriod.fields.Inactive.id = 'isinactive';
clu.tab.FW.AccountingPeriod.fields.Isyear = {};
clu.tab.FW.AccountingPeriod.fields.Isyear.id = 'isyear';

// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.AccountingPeriod.proxy = {};

// estrae tutti i record con i parametri specificati
clu.tab.FW.AccountingPeriod.proxy.getRecord = function(_P) {
  var _L = {};
  _L.oaParDescr = [{id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.AccountingPeriod.fields})},
                   {id: 'oaAdditionalFilters', defVal: []}, // vedi definizione in clu.func.FW.record.prepareAdditionalFilters
                   {id: 'oMapIdColonneOrderBy', defVal: []},
                   {id: 'nIdRecord', defVal: null},
                   {id: 'sStartDate_MinUgualeA', defVal: null},
                   {id: 'sStartDate_MaggUgualeA', defVal: null},
                   {id: 'sEndDate_MinUgualeA', defVal: null},
                   {id: 'sEndDate_MaggUgualeA', defVal: null},
                   {id: 'saStartDateWithin', defVal: null},
                   {id: 'saEndDateWithin', defVal: null},
                   {id: 'sIsYear', defVal: null},
                   {id: 'sIsQuarter', defVal: null},
                   {id: 'nIdFiscalCalendar', defVal: null},
                   {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG} // UID chiamante, relativo alla FW_Func_VerboseDebug
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.saIdColonneEstrazione = _P.saIdColonneEstrazione;
  
  // tolgo le colonne non supportate dall'oggetto nlobjSearchResult
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.AccountingPeriod.fields.FiscalCalendar.id});
  
  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.FW.AccountingPeriod.id,
                                           oMapFiltersColumns: {nIdRecord: clu.tab.FW.AccountingPeriod.fields.id.id,
                                                                sStartDate_MinUgualeA: clu.tab.FW.AccountingPeriod.fields.StartDate.id,
                                                                sStartDate_MaggUgualeA: clu.tab.FW.AccountingPeriod.fields.StartDate.id,
                                                                sEndDate_MinUgualeA: clu.tab.FW.AccountingPeriod.fields.EndDate.id,
                                                                sEndDate_MaggUgualeA: clu.tab.FW.AccountingPeriod.fields.EndDate.id,
                                                                saStartDateWithin: clu.tab.FW.AccountingPeriod.fields.StartDate.id,
                                                                saEndDateWithin: clu.tab.FW.AccountingPeriod.fields.EndDate.id,
                                                                sIsYear: clu.tab.FW.AccountingPeriod.fields.Isyear.id,
                                                                sIsQuarter: clu.tab.FW.AccountingPeriod.fields.IsQuarter.id,
                                                                nIdFiscalCalendar: clu.tab.FW.AccountingPeriod.fields.FiscalCalendar.id
                                                               },
                                           oMapFiltersValues: _P,
                                           oMapFiltersOperators: {sStartDate_MinUgualeA: 'onorbefore',
                                                                  sStartDate_MaggUgualeA: 'onorafter',
                                                                  sEndDate_MinUgualeA: 'onorbefore',
                                                                  sEndDate_MaggUgualeA: 'onorafter',
                                                                  saStartDateWithin: 'within',
                                                                  saEndDateWithin: 'within'},
                                           saIdColonneEstrazione: _L.saIdColonneEstrazione,
                                           oMapIdColonneOrderBy: _P.oMapIdColonneOrderBy,
                                           oaAdditionalFilters: _P.oaAdditionalFilters,
                                           sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.Item = new Object();
clu.tab.FW.Item.id = 'item';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.Item.fields = new Object();
clu.tab.FW.Item.fields.id = new Object();
clu.tab.FW.Item.fields.id.id = 'internalid';
clu.tab.FW.Item.fields.Inactive = new Object();
clu.tab.FW.Item.fields.Inactive.id = 'isinactive';
clu.tab.FW.Item.fields.Name_ID = new Object();
clu.tab.FW.Item.fields.Name_ID.id = 'itemid';
clu.tab.FW.Item.fields.DisplayName = new Object();
clu.tab.FW.Item.fields.DisplayName.id = 'displayname';
clu.tab.FW.Item.fields.Type = new Object();
clu.tab.FW.Item.fields.Type.id = 'type';
clu.tab.FW.Item.fields.SubitemOf = new Object();
clu.tab.FW.Item.fields.SubitemOf.id = 'parent';
clu.tab.FW.Item.fields.Price = new Object();
clu.tab.FW.Item.fields.Price.id = 'price';
clu.tab.FW.Item.fields.Thumbnail = new Object();
clu.tab.FW.Item.fields.Thumbnail.id = 'storedisplaythumbnail';
clu.tab.FW.Item.fields.Storedisplayname = new Object();
clu.tab.FW.Item.fields.Storedisplayname.id = 'storedisplayname';
clu.tab.FW.Item.fields.Vendor = new Object();
clu.tab.FW.Item.fields.Vendor.id = 'vendor';
clu.tab.FW.Item.fields.QuantityAvailable = {};
clu.tab.FW.Item.fields.QuantityAvailable.id = 'quantityavailable';
clu.tab.FW.Item.fields.LocationQuantityOnHand = {};
clu.tab.FW.Item.fields.LocationQuantityOnHand.id = 'locationquantityonhand';
clu.tab.FW.Item.fields.LocationQuantityOnOrder = {};
clu.tab.FW.Item.fields.LocationQuantityOnOrder.id = 'locationquantityonorder';
clu.tab.FW.Item.fields.InventoryLocation = {};
clu.tab.FW.Item.fields.InventoryLocation.id = 'inventorylocation';
clu.tab.FW.Item.fields.Weight = {};
clu.tab.FW.Item.fields.Weight.id = 'weight';
clu.tab.FW.Item.fields.WeightUnit = {};
clu.tab.FW.Item.fields.WeightUnit.id = 'weightunit';

// ------------------------
// VALORI POSSIBILI PER I CAMPI
// ------------------------
clu.tab.FW.Item.fields.Type.values = new Object();
clu.tab.FW.Item.fields.Type.values.Markup = 'Markup';
clu.tab.FW.Item.fields.Type.values.InventoryItem = 'InvtPart';
clu.tab.FW.Item.fields.Type.values.NonInventoryItem = 'NonInvtPart';
clu.tab.FW.Item.fields.Type.values.Discount = 'Discount';
clu.tab.FW.Item.fields.Type.values.TaxItem = 'TaxItem';
clu.tab.FW.Item.fields.Type.values.Subtotal = 'Subtotal';
clu.tab.FW.Item.fields.Type.values.GiftCertificate = 'GiftCert';
clu.tab.FW.Item.fields.Type.values.Description = 'Description';
clu.tab.FW.Item.fields.Type.values.ItemGroup = 'Group';
clu.tab.FW.Item.fields.Type.values.EndOfItemGroup = 'EndGroup';

// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.Item.proxy = new Object();

// estrae tutti i record con i parametri specificati
clu.tab.FW.Item.proxy.getRecord = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.Item.fields})},
                            {id: 'oaAdditionalFilters', defVal: new Array()}, // vedi definizione in clu.func.FW.record.prepareAdditionalFilters
                            {id: 'sSavedSearchId', defVal: null},
                            {id: 'nIdRecord', defVal: null},
                            {id: 'bEstraiAncheInactive', defVal: false});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.FW.Item.id,
                                           oMapFiltersColumns: {nIdRecord: clu.tab.FW.Item.fields.id.id},
                                           oMapFiltersValues: _P,
                                           saIdColonneEstrazione: _P.saIdColonneEstrazione,
                                           bEstraiAncheInactive: _P.bEstraiAncheInactive,
                                           sSavedSearchId: _P.sSavedSearchId,
                                           oaAdditionalFilters: _P.oaAdditionalFilters});
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.Transaction = {};
clu.tab.FW.Transaction.id = 'transaction';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.Transaction.fields = {};
clu.tab.FW.Transaction.fields.id = {};
clu.tab.FW.Transaction.fields.id.id = 'internalid';
clu.tab.FW.Transaction.fields.Type = {};
clu.tab.FW.Transaction.fields.Type.id = 'type';
clu.tab.FW.Transaction.fields.CustomForm = {};
clu.tab.FW.Transaction.fields.CustomForm.id = 'customform';
clu.tab.FW.Transaction.fields.Entity = {};
clu.tab.FW.Transaction.fields.Entity.id = 'entity';
clu.tab.FW.Transaction.fields.Date = {};
clu.tab.FW.Transaction.fields.Date.id = 'trandate';
clu.tab.FW.Transaction.fields.ShipDate = {};
clu.tab.FW.Transaction.fields.ShipDate.id = 'shipdate';
clu.tab.FW.Transaction.fields.DueDate = {};
clu.tab.FW.Transaction.fields.DueDate.id = 'duedate';
clu.tab.FW.Transaction.fields.Terms = {};
clu.tab.FW.Transaction.fields.Terms.id = 'terms';
clu.tab.FW.Transaction.fields.Total = {};
clu.tab.FW.Transaction.fields.Total.id = 'total';
clu.tab.FW.Transaction.fields.PIVA = {};
clu.tab.FW.Transaction.fields.PIVA.id = 'vatregnum';
clu.tab.FW.Transaction.fields.TranID = {};
clu.tab.FW.Transaction.fields.TranID.id = 'tranid';
clu.tab.FW.Transaction.fields.Subsidiary = {};
clu.tab.FW.Transaction.fields.Subsidiary.id = 'subsidiary';
clu.tab.FW.Transaction.fields.CreatedFrom = {};
clu.tab.FW.Transaction.fields.CreatedFrom.id = 'createdfrom';
clu.tab.FW.Transaction.fields.Item = {};
clu.tab.FW.Transaction.fields.Item.id = 'item';
clu.tab.FW.Transaction.fields.MainLine = {};
clu.tab.FW.Transaction.fields.MainLine.id = 'mainline';
clu.tab.FW.Transaction.fields.Status = {};
clu.tab.FW.Transaction.fields.Status.id = 'status';
clu.tab.FW.Transaction.fields.ShipAddress = {};
clu.tab.FW.Transaction.fields.ShipAddress.id = 'shipaddress';
clu.tab.FW.Transaction.fields.ShipCarrier = {};
clu.tab.FW.Transaction.fields.ShipCarrier.id = 'shipcarrier';
clu.tab.FW.Transaction.fields.PO_CheckNumber = {};
clu.tab.FW.Transaction.fields.PO_CheckNumber.id = 'otherrefnum';
clu.tab.FW.Transaction.fields.BillAddressee = {};
clu.tab.FW.Transaction.fields.BillAddressee.id = 'billaddressee';
clu.tab.FW.Transaction.fields.BillAttention = {};
clu.tab.FW.Transaction.fields.BillAttention.id = 'billattention';
clu.tab.FW.Transaction.fields.BillAddress = {};
clu.tab.FW.Transaction.fields.BillAddress.id = 'billaddress';
clu.tab.FW.Transaction.fields.BillAddress1_Search = {};
clu.tab.FW.Transaction.fields.BillAddress1_Search.id = 'billaddress1';
clu.tab.FW.Transaction.fields.BillCity = {};
clu.tab.FW.Transaction.fields.BillCity.id = 'billcity';
clu.tab.FW.Transaction.fields.BillCountry = {};
clu.tab.FW.Transaction.fields.BillCountry.id = 'billcountry';
clu.tab.FW.Transaction.fields.BillState = {};
clu.tab.FW.Transaction.fields.BillState.id = 'billstate';
clu.tab.FW.Transaction.fields.BillZip = {};
clu.tab.FW.Transaction.fields.BillZip.id = 'billzip';
clu.tab.FW.Transaction.fields.BillPhone = {};
clu.tab.FW.Transaction.fields.BillPhone.id = 'billphone';
clu.tab.FW.Transaction.fields.Account = {};
clu.tab.FW.Transaction.fields.Account.id = 'account';
clu.tab.FW.Transaction.fields.Amount = {};
clu.tab.FW.Transaction.fields.Amount.id = 'amount';
clu.tab.FW.Transaction.fields.Amount_Debit = {};
clu.tab.FW.Transaction.fields.Amount_Debit.id = 'debitamount';
clu.tab.FW.Transaction.fields.Amount_Credit = {};
clu.tab.FW.Transaction.fields.Amount_Credit.id = 'creditamount';
clu.tab.FW.Transaction.fields.PostingPeriod = {};
clu.tab.FW.Transaction.fields.PostingPeriod.id = 'postingperiod';
clu.tab.FW.Transaction.fields.TaxPeriod = {};
clu.tab.FW.Transaction.fields.TaxPeriod.id = 'taxperiod';
clu.tab.FW.Transaction.fields.Currency = {};
clu.tab.FW.Transaction.fields.Currency.id = 'currency';
clu.tab.FW.Transaction.fields.ExchangeRate = {};
clu.tab.FW.Transaction.fields.ExchangeRate.id = 'exchangerate';
clu.tab.FW.Transaction.fields.TaxLine = {};
clu.tab.FW.Transaction.fields.TaxLine.id = 'taxline';
clu.tab.FW.Transaction.fields.PaymentMethod = {};
clu.tab.FW.Transaction.fields.PaymentMethod.id = 'paymentmethod';
clu.tab.FW.Transaction.fields.ShipAddressee = {};
clu.tab.FW.Transaction.fields.ShipAddressee.id = 'shipaddressee';
clu.tab.FW.Transaction.fields.ShipAttention = {};
clu.tab.FW.Transaction.fields.ShipAttention.id = 'shipattention';
clu.tab.FW.Transaction.fields.ShipAddress1 = {};
clu.tab.FW.Transaction.fields.ShipAddress1.id = 'shipaddress1';
clu.tab.FW.Transaction.fields.ShipCity = {};
clu.tab.FW.Transaction.fields.ShipCity.id = 'shipcity';
clu.tab.FW.Transaction.fields.ShipState = {};
clu.tab.FW.Transaction.fields.ShipState.id = 'shipstate';
clu.tab.FW.Transaction.fields.ShipZip = {};
clu.tab.FW.Transaction.fields.ShipZip.id = 'shipzip';
clu.tab.FW.Transaction.fields.ShipCountry = {};
clu.tab.FW.Transaction.fields.ShipCountry.id = 'shipcountry';
clu.tab.FW.Transaction.fields.ShipPhone = {};
clu.tab.FW.Transaction.fields.ShipPhone.id = 'shipphone';
clu.tab.FW.Transaction.fields.NetAmountNotax = {};
clu.tab.FW.Transaction.fields.NetAmountNotax.id = 'netamountnotax';
clu.tab.FW.Transaction.fields.Posting = {};
clu.tab.FW.Transaction.fields.Posting.id = 'posting';
clu.tab.FW.Transaction.fields.Name = {};
clu.tab.FW.Transaction.fields.Name.id = 'name';
clu.tab.FW.Transaction.fields.Location = {};
clu.tab.FW.Transaction.fields.Location.id = 'location';
clu.tab.FW.Transaction.fields.Department = {};
clu.tab.FW.Transaction.fields.Department.id = 'department';
clu.tab.FW.Transaction.fields.Class = {};
clu.tab.FW.Transaction.fields.Class.id = 'class';
clu.tab.FW.Transaction.fields.PaidTransaction = {};
clu.tab.FW.Transaction.fields.PaidTransaction.id = 'paidtransaction';
clu.tab.FW.Transaction.fields.ApplyingTransaction = {};
clu.tab.FW.Transaction.fields.ApplyingTransaction.id = 'applyingtransaction';
clu.tab.FW.Transaction.fields.MainName = {};
clu.tab.FW.Transaction.fields.MainName.id = 'mainname';
clu.tab.FW.Transaction.fields.BillAddress2_Search = {};
clu.tab.FW.Transaction.fields.BillAddress2_Search.id = 'billaddress2';
clu.tab.FW.Transaction.fields.BillAddress3_Search = {};
clu.tab.FW.Transaction.fields.BillAddress3_Search.id = 'billaddress3';
clu.tab.FW.Transaction.fields.ShipAddress2 = {};
clu.tab.FW.Transaction.fields.ShipAddress2.id = 'shipaddress2';
clu.tab.FW.Transaction.fields.ShipAddress3 = {};
clu.tab.FW.Transaction.fields.ShipAddress3.id = 'shipaddress3';
clu.tab.FW.Transaction.fields.LineID = {};
clu.tab.FW.Transaction.fields.LineID.id = 'line';
clu.tab.FW.Transaction.fields.AccountType = {};
clu.tab.FW.Transaction.fields.AccountType.id = 'accounttype';
clu.tab.FW.Transaction.fields.TaxItem = {};
clu.tab.FW.Transaction.fields.TaxItem.id = 'taxitem';
clu.tab.FW.Transaction.fields.COGSLine = {};
clu.tab.FW.Transaction.fields.COGSLine.id = 'cogs';
clu.tab.FW.Transaction.fields.ShippingLine = {};
clu.tab.FW.Transaction.fields.ShippingLine.id = 'shipping';
clu.tab.FW.Transaction.fields.QuantityInTransactionUnits = {};
clu.tab.FW.Transaction.fields.QuantityInTransactionUnits.id = 'quantityuom';
clu.tab.FW.Transaction.fields.TaxTotal = {};
clu.tab.FW.Transaction.fields.TaxTotal.id = 'taxtotal';
clu.tab.FW.Transaction.fields.BillCountryCode = {};
clu.tab.FW.Transaction.fields.BillCountryCode.id = 'billcountrycode';
clu.tab.FW.Transaction.fields.OtherRefNum = {};
clu.tab.FW.Transaction.fields.OtherRefNum.id = 'otherrefnum';
clu.tab.FW.Transaction.fields.ShipComplete = {};
clu.tab.FW.Transaction.fields.ShipComplete.id = 'shipcomplete';
clu.tab.FW.Transaction.fields.ShipMethod = {};
clu.tab.FW.Transaction.fields.ShipMethod.id = 'shipmethod';
clu.tab.FW.Transaction.fields.ShipAddressList = {};
clu.tab.FW.Transaction.fields.ShipAddressList.id = 'shipaddresslist';
clu.tab.FW.Transaction.fields.BillAddressList = {};
clu.tab.FW.Transaction.fields.BillAddressList.id = 'billaddresslist';
clu.tab.FW.Transaction.fields.Closed = {};
clu.tab.FW.Transaction.fields.Closed.id = 'closed';
clu.tab.FW.Transaction.fields.LineSequenceNumber = {};
clu.tab.FW.Transaction.fields.LineSequenceNumber.id = 'linesequencenumber';
clu.tab.FW.Transaction.fields.Amount_Shipping = {};
clu.tab.FW.Transaction.fields.Amount_Shipping.id = 'shippingamount';
clu.tab.FW.Transaction.fields.Amount_ForeignCurrency = {};
clu.tab.FW.Transaction.fields.Amount_ForeignCurrency.id = 'fxamount';
clu.tab.FW.Transaction.fields.ShipCountryCode = {};
clu.tab.FW.Transaction.fields.ShipCountryCode.id = 'shipcountrycode';
clu.tab.FW.Transaction.fields.Intercompany = {};
clu.tab.FW.Transaction.fields.Intercompany.id = 'multisubsidiary';
clu.tab.FW.Transaction.fields.ApprovalStatus = {};
clu.tab.FW.Transaction.fields.ApprovalStatus.id = 'approvalstatus';
clu.tab.FW.Transaction.fields.CustomGL = {};
clu.tab.FW.Transaction.fields.CustomGL.id = 'customgl';
clu.tab.FW.Transaction.fields.CustomScript = {};
clu.tab.FW.Transaction.fields.CustomScript.id = 'customscript';
clu.tab.FW.Transaction.fields.Memo = {};
clu.tab.FW.Transaction.fields.Memo.id = 'memo';

// ------------------------
// VALORI POSSIBILI PER I CAMPI
// ------------------------
// ------------ Type
clu.tab.FW.Transaction.fields.Type.values = {};
clu.tab.FW.Transaction.fields.Type.values.Estimate = 'Estimate';
clu.tab.FW.Transaction.fields.Type.values.Invoice = 'CustInvc';
clu.tab.FW.Transaction.fields.Type.values.CreditMemo = 'CustCred';
clu.tab.FW.Transaction.fields.Type.values.VendorBill = 'VendBill';
clu.tab.FW.Transaction.fields.Type.values.ItemFulfillment = 'ItemShip';
clu.tab.FW.Transaction.fields.Type.values.JournalEntry = 'Journal';
clu.tab.FW.Transaction.fields.Type.values.SalesOrder = 'SalesOrd';
clu.tab.FW.Transaction.fields.Type.values.CashSale = 'CashSale';
clu.tab.FW.Transaction.fields.Type.values.CashRefund = 'CashRfnd';
clu.tab.FW.Transaction.fields.Type.values.CustomerPayment = 'CustPymt';
clu.tab.FW.Transaction.fields.Type.values.PurchaseOrder = 'PurchOrd';
clu.tab.FW.Transaction.fields.Type.values.CustomerRefund = 'CustRfnd';
clu.tab.FW.Transaction.fields.Type.values.BillPayment = 'VendPymt';
clu.tab.FW.Transaction.fields.Type.values.VendorCredit = 'VendCred';
clu.tab.FW.Transaction.fields.Type.values.CustomerDeposit = 'CustDep';
clu.tab.FW.Transaction.fields.Type.values.Deposit = 'Deposit';
clu.tab.FW.Transaction.fields.Type.values.DepositApplication = 'DepAppl';
clu.tab.FW.Transaction.fields.Type.values.AssemblyBuild = 'Build';
clu.tab.FW.Transaction.fields.Type.values.AssemblyUnbuild = 'Unbuild';
clu.tab.FW.Transaction.fields.Type.values.BillCreditCard = 'VendCard';
clu.tab.FW.Transaction.fields.Type.values.BinPutawayWorksheet = 'BinWksht';
clu.tab.FW.Transaction.fields.Type.values.BinTransfer = 'BinTrnfr';
clu.tab.FW.Transaction.fields.Type.values.CreditCardRefund = 'CardRfnd'
clu.tab.FW.Transaction.fields.Type.values.Check = 'Check';
clu.tab.FW.Transaction.fields.Type.values.Commission = 'Commissn';
clu.tab.FW.Transaction.fields.Type.values.CreditCard = 'CardChrg';
clu.tab.FW.Transaction.fields.Type.values.CurrencyRevaluation = 'FxReval';
clu.tab.FW.Transaction.fields.Type.values.ExpenseReport = 'ExpRept';
clu.tab.FW.Transaction.fields.Type.values.InventoryAdjustment = 'InvAdjst';
clu.tab.FW.Transaction.fields.Type.values.InventoryDistribution = 'InvDistr';
clu.tab.FW.Transaction.fields.Type.values.InventoryTransfer = 'InvTrnfr';
clu.tab.FW.Transaction.fields.Type.values.InventoryWorksheet = 'InvWksht';
clu.tab.FW.Transaction.fields.Type.values.ItemReceipt = 'ItemRcpt';
clu.tab.FW.Transaction.fields.Type.values.LiabilityAdjustment = 'LiaAdjst';
clu.tab.FW.Transaction.fields.Type.values.Opportunity = 'Opprtnty';
clu.tab.FW.Transaction.fields.Type.values.Paycheck = 'Paycheck';
clu.tab.FW.Transaction.fields.Type.values.PayrollAdjustment = 'YtdAdjst';
clu.tab.FW.Transaction.fields.Type.values.PayrollLiabilityCheck = 'LiabPymt';
clu.tab.FW.Transaction.fields.Type.values.ReturnAuthorization = 'RtnAuth';
clu.tab.FW.Transaction.fields.Type.values.SalesTaxPayment = 'TaxPymt';
clu.tab.FW.Transaction.fields.Type.values.StatementCharge = 'CustChrg';
clu.tab.FW.Transaction.fields.Type.values.TaxLiabilityCheque = 'TaxLiab';
clu.tab.FW.Transaction.fields.Type.values.Transfer = 'Transfer';
clu.tab.FW.Transaction.fields.Type.values.VendorReturnAuthorization = 'VendAuth';
clu.tab.FW.Transaction.fields.Type.values.WorkOrder = 'WorkOrd';
clu.tab.FW.Transaction.fields.Type.values.WorkOrderIssue = 'WOIssue';
clu.tab.FW.Transaction.fields.Type.values.WorkOrderClose = 'WOClose';
clu.tab.FW.Transaction.fields.Type.values.WorkOrderComplete = 'WOCompl';
// ------------ Status
clu.tab.FW.Transaction.fields.Status.values = {};
clu.tab.FW.Transaction.fields.Status.values.SalesOrd_Cancelled = 'SalesOrd:C';
clu.tab.FW.Transaction.fields.Status.values.SalesOrd_PendingApproval = 'SalesOrd:A';
clu.tab.FW.Transaction.fields.Status.values.SalesOrd_PendingFulFillment = 'SalesOrd:B';
// ------------ ApprovalStatus
clu.tab.FW.Transaction.fields.ApprovalStatus.values = {};
clu.tab.FW.Transaction.fields.ApprovalStatus.values.PendingApproval = 1;
clu.tab.FW.Transaction.fields.ApprovalStatus.values.Approved = 2;
clu.tab.FW.Transaction.fields.ApprovalStatus.values.Rejected = 3;

// ------------------------
// SUBLIST
// ------------------------
clu.tab.FW.Transaction.list = {};
// ------------------------
// CAMPI COMUNI ALLE SUBLIST
clu.tab.FW.Transaction.list._Shared = {};
clu.tab.FW.Transaction.list._Shared.id = '_Shared_fields';
clu.tab.FW.Transaction.list._Shared.fields = {};
clu.tab.FW.Transaction.list._Shared.fields.Item = {};
clu.tab.FW.Transaction.list._Shared.fields.Item.id = 'item';
clu.tab.FW.Transaction.list._Shared.fields.TaxCode = {};
clu.tab.FW.Transaction.list._Shared.fields.TaxCode.id = 'taxcode';
clu.tab.FW.Transaction.list._Shared.fields.Quantity = {};
clu.tab.FW.Transaction.list._Shared.fields.Quantity.id = 'quantity';
clu.tab.FW.Transaction.list._Shared.fields.Rate = {};
clu.tab.FW.Transaction.list._Shared.fields.Rate.id = 'rate';
clu.tab.FW.Transaction.list._Shared.fields.Amount = {};
clu.tab.FW.Transaction.list._Shared.fields.Amount.id = 'amount';
clu.tab.FW.Transaction.list._Shared.fields.TaxRate = {};
clu.tab.FW.Transaction.list._Shared.fields.TaxRate.id = 'taxrate1';
clu.tab.FW.Transaction.list._Shared.fields.TaxAmount = {};
clu.tab.FW.Transaction.list._Shared.fields.TaxAmount.id = 'taxamount';
clu.tab.FW.Transaction.list._Shared.fields.AmountTransactionTotal = {};
clu.tab.FW.Transaction.list._Shared.fields.AmountTransactionTotal.id = 'total';
clu.tab.FW.Transaction.list._Shared.fields.ApplyingLinkAmount = {};
clu.tab.FW.Transaction.list._Shared.fields.ApplyingLinkAmount.id = 'applyinglinkamount';
clu.tab.FW.Transaction.list._Shared.fields.PaidAmount = {};
clu.tab.FW.Transaction.list._Shared.fields.PaidAmount.id = 'paidamount';
clu.tab.FW.Transaction.list._Shared.fields.GrossAmount = {};
clu.tab.FW.Transaction.list._Shared.fields.GrossAmount.id = 'grossamount';
clu.tab.FW.Transaction.list._Shared.fields.DebitAmount = {};
clu.tab.FW.Transaction.list._Shared.fields.DebitAmount.id = 'debitamount';
clu.tab.FW.Transaction.list._Shared.fields.CreditAmount = {};
clu.tab.FW.Transaction.list._Shared.fields.CreditAmount.id = 'creditamount';
clu.tab.FW.Transaction.list._Shared.fields.DiscountAmount = {};
clu.tab.FW.Transaction.list._Shared.fields.DiscountAmount.id = 'discountamount';
// ------------------------
clu.tab.FW.Transaction.list.Expenses = {};
clu.tab.FW.Transaction.list.Expenses.id = 'expense';
// ------------------------
clu.tab.FW.Transaction.list.BillableExpenses = {};
clu.tab.FW.Transaction.list.BillableExpenses.id = 'expcost';
// ------------------------
clu.tab.FW.Transaction.list.Items = {};
clu.tab.FW.Transaction.list.Items.id = 'item';
// CAMPI SUBLIST TABELLA
clu.tab.FW.Transaction.list.Items.fields = {};
clu.tab.FW.Transaction.list.Items.fields.Description = {};
clu.tab.FW.Transaction.list.Items.fields.Description.id = 'description';
// ------------------------
clu.tab.FW.Transaction.list.BillableItems = {};
clu.tab.FW.Transaction.list.BillableItems.id = 'itemcost';
// ------------------------
clu.tab.FW.Transaction.list.BillableTime = {};
clu.tab.FW.Transaction.list.BillableTime.id = 'time';
// ------------------------
clu.tab.FW.Transaction.list.Lines = {};
clu.tab.FW.Transaction.list.Lines.id = 'line';
// ------------------------


// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.Transaction.proxy = {};

// estrae tutti i record con i parametri specificati
clu.tab.FW.Transaction.proxy.getRecord = function(_P) {
  var _L = {};
  _L.oaParDescr = [{id: 'bEstraiSubsidiary', defVal: false},
                   {id: 'bEstraiCurrency', defVal: false},
                   {id: 'bEstraiPaidTransaction', defVal: false},
                   {id: 'bEstraiApplyingTransaction', defVal: false},
                   {id: 'bEstraiIntercompany', defVal: false},
                   {id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.Transaction.fields})},
                   {id: 'oMapIdColonneOrderBy', defVal: []},
                   {id: 'oMapIdColonneJoin', defVal: []},
                   {id: 'oaAdditionalFilters', defVal: []}, // vedi definizione in clu.func.FW.record.prepareAdditionalFilters
                   {id: 'oMapIdColonneAggregate', defVal: []},
                   {id: 'sSavedSearchId', defVal: null},
                   {id: 'bSavedSearch_ResetFilters', defVal: false},
                   {id: 'bSavedSearch_ResetColumns', defVal: false},
                   {id: 'nIdRecord', defVal: null},
                   {id: 'nIdAccount', defVal: null},
                   {id: 'nIdSubsidiary', defVal: null},
                   {id: 'nIdPostingPeriod', defVal: null},
                   {id: 'sType', defVal: null},
                   {id: 'nIdEntity', defVal: null},
                   {id: 'naIdItem', defVal: null},
                   {id: 'saDateWithin', defVal: null}, // il valore deve essere un array di 2 elementi, ognuno dei quali indicante una data in forma di stringa
                   {id: 'sMainLine', defVal: null},
                   {id: 'sTaxLine', defVal: null},
                   {id: 'saStatusDiversiDa', defVal: null},
                   {id: 'sPostingPeriod_EndDateMinoreUgualeA', defVal: null},
                   {id: 'sPostingPeriod_StartDateMaggioreUgualeA', defVal: null},
                   {id: 'saTypeDiversiDa', defVal: null},
                   {id: 'nIdBillCountry', defVal: null}, // DEPRECATED: to remove if not used in any branch
                   {id: 'nIdShipCountry', defVal: null}, // DEPRECATED: to remove if not used in any branch
                   {id: 'sBillCountryCode', defVal: null},
                   {id: 'sShipCountryCode', defVal: null},
                   {id: 'saItemTypeDiversiDa', defVal: null},
                   {id: 'nIdTaxPeriod', defVal: null},
                   {id: 'nIdRecordNoneOf', defVal: null},
                   {id: 'nIdEntityNoneOf', defVal: null},
                   {id: 'sPosting', defVal: null},
                   {id: 'sCustomGL', defVal: null},
                   {id: 'nIdTaxItemNoneOf', defVal: null},
                   {id: 'sCOGSLine', defVal: null},
                   {id: 'sShippingLine', defVal: null},
                   {id: 'nIdAccountTypeNoneOf', defVal: null},
                   {id: 'nAmountNotEqualTo', defVal: null},
                   {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG}
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.saIdColonneEstrazione = _P.saIdColonneEstrazione;
  
  // tolgo le colonne non comuni a tutte le transaction
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Transaction.fields.PIVA.id});

  // tolgo le colonne che non sono search column
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.Transaction.fields.CustomForm.id});

  if (!_P.bEstraiSubsidiary)
  {
    _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                  oElement: clu.tab.FW.Transaction.fields.Subsidiary.id});
  }
  
  if (!_P.bEstraiCurrency)
  {
    _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                  oElement: clu.tab.FW.Transaction.fields.Currency.id});
    _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                  oElement: clu.tab.FW.Transaction.fields.ExchangeRate.id});
  }
  
  if (!_P.bEstraiPaidTransaction)
  {
    _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                  oElement: clu.tab.FW.Transaction.fields.PaidTransaction.id});
  }
  
  if (!_P.bEstraiApplyingTransaction)
  {
    _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                  oElement: clu.tab.FW.Transaction.fields.ApplyingTransaction.id});
  }
  
  if (!_P.bEstraiIntercompany)
  {
    _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                  oElement: clu.tab.FW.Transaction.fields.Intercompany.id});
  }
  
  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.FW.Transaction.id,
                                           oMapFiltersColumns: {sType: clu.tab.FW.Transaction.fields.Type.id,
                                                                nIdEntity: clu.tab.FW.Transaction.fields.Entity.id,
                                                                naIdItem: clu.tab.FW.Transaction.fields.Item.id,
                                                                saDateWithin: clu.tab.FW.Transaction.fields.Date.id,
                                                                sMainLine: clu.tab.FW.Transaction.fields.MainLine.id,
                                                                sTaxLine: clu.tab.FW.Transaction.fields.TaxLine.id,
                                                                nIdRecord: clu.tab.FW.Transaction.fields.id.id,
                                                                nIdAccount: clu.tab.FW.Transaction.fields.Account.id,
                                                                nIdSubsidiary: clu.tab.FW.Transaction.fields.Subsidiary.id,
                                                                nIdPostingPeriod: clu.tab.FW.Transaction.fields.PostingPeriod.id,
                                                                saStatusDiversiDa: clu.tab.FW.Transaction.fields.Status.id,
                                                                sPostingPeriod_EndDateMinoreUgualeA: clu.tab.FW.AccountingPeriod.fields.EndDate.id,
                                                                sPostingPeriod_StartDateMaggioreUgualeA: clu.tab.FW.AccountingPeriod.fields.StartDate.id,
                                                                saTypeDiversiDa: clu.tab.FW.Transaction.fields.Type.id,
                                                                saItemTypeDiversiDa: clu.tab.FW.Item.fields.Type.id,
                                                                nIdTaxPeriod: clu.tab.FW.Transaction.fields.TaxPeriod.id,
                                                                nIdBillCountry: clu.tab.FW.Transaction.fields.BillCountry.id,
                                                                nIdShipCountry: clu.tab.FW.Transaction.fields.ShipCountry.id,
                                                                sBillCountryCode: clu.tab.FW.Transaction.fields.BillCountry.id,
                                                                sShipCountryCode: clu.tab.FW.Transaction.fields.ShipCountry.id,
                                                                nIdRecordNoneOf: clu.tab.FW.Transaction.fields.id.id,
                                                                nIdEntityNoneOf: clu.tab.FW.Transaction.fields.Entity.id,
                                                                sPosting: clu.tab.FW.Transaction.fields.Posting.id,
                                                                sCustomGL: clu.tab.FW.Transaction.fields.CustomGL.id,
                                                                nIdTaxItemNoneOf: clu.tab.FW.Transaction.fields.TaxItem.id,
                                                                sCOGSLine: clu.tab.FW.Transaction.fields.COGSLine.id,
                                                                sShippingLine: clu.tab.FW.Transaction.fields.ShippingLine.id,
                                                                nIdAccountTypeNoneOf: clu.tab.FW.Transaction.fields.AccountType.id,
                                                                nAmountNotEqualTo: clu.tab.FW.Transaction.fields.Amount.id},
                                           oMapFiltersValues: _P,
                                           oMapFiltersOperators: {saDateWithin: 'within',
                                                                  saStatusDiversiDa: 'noneof',
                                                                  sPostingPeriod_EndDateMinoreUgualeA: 'onorbefore',
                                                                  sPostingPeriod_StartDateMaggioreUgualeA: 'onorafter',
                                                                  saTypeDiversiDa: 'noneof',
                                                                  saItemTypeDiversiDa: 'noneof',
                                                                  nIdRecordNoneOf: 'noneof',
                                                                  nIdEntityNoneOf: 'noneof',
                                                                  nIdTaxItemNoneOf: 'noneof',
                                                                  nIdAccountTypeNoneOf: 'noneof',
                                                                  nAmountNotEqualTo: 'notequalto'},
                                           oMapFiltersJoins: {sPostingPeriod_EndDateMinoreUgualeA: clu.tab.FW.AccountingPeriod.id,
                                                              sPostingPeriod_StartDateMaggioreUgualeA: clu.tab.FW.AccountingPeriod.id,
                                                              saItemTypeDiversiDa: clu.tab.FW.Item.id},
                                           saIdColonneEstrazione: _L.saIdColonneEstrazione,
                                           oMapIdColonneOrderBy: _P.oMapIdColonneOrderBy,
                                           oMapIdColonneJoin: _P.oMapIdColonneJoin,
                                           oMapIdColonneAggregate: _P.oMapIdColonneAggregate,
                                           sSavedSearchId: _P.sSavedSearchId,
                                           bSavedSearch_ResetFilters: _P.bSavedSearch_ResetFilters,
                                           bSavedSearch_ResetColumns: _P.bSavedSearch_ResetColumns,
                                           oaAdditionalFilters: _P.oaAdditionalFilters,
                                           sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.TaxPeriod = new Object();
clu.tab.FW.TaxPeriod.id = 'taxperiod';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.TaxPeriod.fields = new Object();
clu.tab.FW.TaxPeriod.fields.id = new Object();
clu.tab.FW.TaxPeriod.fields.id.id = 'internalid';
clu.tab.FW.TaxPeriod.fields.Inactive = {};
clu.tab.FW.TaxPeriod.fields.Inactive.id = 'isinactive';
clu.tab.FW.TaxPeriod.fields.PeriodName = new Object();
clu.tab.FW.TaxPeriod.fields.PeriodName.id = 'periodname';
clu.tab.FW.TaxPeriod.fields.StartDate = new Object();
clu.tab.FW.TaxPeriod.fields.StartDate.id = 'startdate';
clu.tab.FW.TaxPeriod.fields.EndDate = new Object();
clu.tab.FW.TaxPeriod.fields.EndDate.id = 'enddate';
clu.tab.FW.TaxPeriod.fields.AllClosed = new Object();
clu.tab.FW.TaxPeriod.fields.AllClosed.id = 'allclosed';
clu.tab.FW.TaxPeriod.fields.IsYear = new Object();
clu.tab.FW.TaxPeriod.fields.IsYear.id = 'isyear';
clu.tab.FW.TaxPeriod.fields.IsQuarter = new Object();
clu.tab.FW.TaxPeriod.fields.IsQuarter.id = 'isquarter';

// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.TaxPeriod.proxy = new Object();

// estrae tutti i record con i parametri specificati
clu.tab.FW.TaxPeriod.proxy.getRecord = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oaAdditionalFilters', defVal: new Array()}, // vedi definizione in clu.func.FW.record.prepareAdditionalFilters
                            {id: 'oMapIdColonneOrderBy', defVal: {}},
                            {id: 'nIdRecord', defVal: null},
                            {id: 'sStartDate_MinUgualeA', defVal: null},
                            {id: 'sStartDate_MaggUgualeA', defVal: null},
                            {id: 'sEndDate_MinUgualeA', defVal: null},
                            {id: 'sEndDate_MaggUgualeA', defVal: null},
                            {id: 'saStartDateWithin', defVal: null},
                            {id: 'saEndDateWithin', defVal: null},
                            {id: 'sIsYear', defVal: null},
                            {id: 'sIsQuarter', defVal: null},
                            {id: 'sIsAllClosed', defVal: null},
                            {id: 'nIdFiscalCalendar', defVal: null},
                            {id: 'sStartDate_GreaterThan', defVal: null});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.FW.TaxPeriod.id,
                                           oMapFiltersColumns: {nIdRecord: clu.tab.FW.TaxPeriod.fields.id.id,
                                                                nIdFiscalCalendar: 'fiscalcalendar',
                                                                sStartDate_MinUgualeA: clu.tab.FW.TaxPeriod.fields.StartDate.id,
                                                                sStartDate_MaggUgualeA: clu.tab.FW.TaxPeriod.fields.StartDate.id,
                                                                sEndDate_MinUgualeA: clu.tab.FW.TaxPeriod.fields.EndDate.id,
                                                                sEndDate_MaggUgualeA: clu.tab.FW.TaxPeriod.fields.EndDate.id,
                                                                saStartDateWithin: clu.tab.FW.TaxPeriod.fields.StartDate.id,
                                                                saEndDateWithin: clu.tab.FW.TaxPeriod.fields.EndDate.id,
                                                                sIsYear: clu.tab.FW.TaxPeriod.fields.IsYear.id,
                                                                sIsQuarter: clu.tab.FW.TaxPeriod.fields.IsQuarter.id,
                                                                sIsAllClosed: clu.tab.FW.TaxPeriod.fields.AllClosed.id,
                                                                sStartDate_GreaterThan: clu.tab.FW.TaxPeriod.fields.StartDate.id
                                                                },
                                           oMapFiltersValues: _P,
                                           oMapFiltersOperators: {sStartDate_MinUgualeA: 'onorbefore',
                                                                  sStartDate_MaggUgualeA: 'onorafter',
                                                                  sEndDate_MinUgualeA: 'onorbefore',
                                                                  sEndDate_MaggUgualeA: 'onorafter',
                                                                  saStartDateWithin: 'within',
                                                                  saEndDateWithin: 'within',
                                                                  sStartDate_GreaterThan: 'after'},
                                           saIdColonneEstrazione: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.TaxPeriod.fields}),
                                           oMapIdColonneOrderBy: _P.oMapIdColonneOrderBy,
                                           oaAdditionalFilters: _P.oaAdditionalFilters});
}


// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.TemplateXML = new Object();
clu.tab.FW.TemplateXML.id = 'customrecord_clu_fw7';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.TemplateXML.fields = new Object();
clu.tab.FW.TemplateXML.fields.id = new Object();
clu.tab.FW.TemplateXML.fields.id.id = 'internalid';
clu.tab.FW.TemplateXML.fields.name = new Object();
clu.tab.FW.TemplateXML.fields.name.id = 'name';
clu.tab.FW.TemplateXML.fields.FileTemplate = new Object();
clu.tab.FW.TemplateXML.fields.FileTemplate.id = 'custrecord_clu_fw7_1';
clu.tab.FW.TemplateXML.fields.NomeFileDiOutput = new Object();
clu.tab.FW.TemplateXML.fields.NomeFileDiOutput.id = 'custrecord_clu_fw7_2';

// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.TemplateXML.proxy = new Object();

// estrae tutti i record con i parametri specificati
clu.tab.FW.TemplateXML.proxy.getRecord = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'nIdRecord', defVal: null});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.FW.TemplateXML.id,
                                           oMapFiltersColumns: {nIdRecord: clu.tab.FW.TemplateXML.fields.id.id},
                                           oMapFiltersValues: _P,
                                           saIdColonneEstrazione: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.TemplateXML.fields})});
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.ScheduledTask = new Object();
clu.tab.FW.ScheduledTask.id = 'customrecord_clu_fw8';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.ScheduledTask.fields = new Object();
clu.tab.FW.ScheduledTask.fields.id = new Object();
clu.tab.FW.ScheduledTask.fields.id.id = 'internalid';
clu.tab.FW.ScheduledTask.fields.DateCreated = new Object();
clu.tab.FW.ScheduledTask.fields.DateCreated.id = 'created';
clu.tab.FW.ScheduledTask.fields.Type = new Object();
clu.tab.FW.ScheduledTask.fields.Type.id = 'custrecord_clu_fw8_1';
clu.tab.FW.ScheduledTask.fields.Status = new Object();
clu.tab.FW.ScheduledTask.fields.Status.id = 'custrecord_clu_fw8_2';
clu.tab.FW.ScheduledTask.fields.LogMessage = new Object();
clu.tab.FW.ScheduledTask.fields.LogMessage.id = 'custrecord_clu_fw8_3';
clu.tab.FW.ScheduledTask.fields.UpdateToScheduledIsManagedByClient = new Object();
clu.tab.FW.ScheduledTask.fields.UpdateToScheduledIsManagedByClient.id = 'custrecord_clu_fw8_6';
clu.tab.FW.ScheduledTask.fields.CreatedDateTime_UTC_ISO8601 = new Object();
clu.tab.FW.ScheduledTask.fields.CreatedDateTime_UTC_ISO8601.id = 'custrecord_clu_fw8_12';
clu.tab.FW.ScheduledTask.fields.ScheduledDateTime_UTC_ISO8601 = new Object();
clu.tab.FW.ScheduledTask.fields.ScheduledDateTime_UTC_ISO8601.id = 'custrecord_clu_fw8_4';
clu.tab.FW.ScheduledTask.fields.StartedDateTime_UTC_ISO8601 = new Object();
clu.tab.FW.ScheduledTask.fields.StartedDateTime_UTC_ISO8601.id = 'custrecord_clu_fw8_5';
clu.tab.FW.ScheduledTask.fields.Params_1 = new Object();
clu.tab.FW.ScheduledTask.fields.Params_1.id = 'custrecord_clu_fw8_7';
clu.tab.FW.ScheduledTask.fields.Params_2 = new Object();
clu.tab.FW.ScheduledTask.fields.Params_2.id = 'custrecord_clu_fw8_8';
clu.tab.FW.ScheduledTask.fields.Params_3 = new Object();
clu.tab.FW.ScheduledTask.fields.Params_3.id = 'custrecord_clu_fw8_9';
clu.tab.FW.ScheduledTask.fields.Params_4 = new Object();
clu.tab.FW.ScheduledTask.fields.Params_4.id = 'custrecord_clu_fw8_10';
clu.tab.FW.ScheduledTask.fields.Params_5 = new Object();
clu.tab.FW.ScheduledTask.fields.Params_5.id = 'custrecord_clu_fw8_11';
clu.tab.FW.ScheduledTask.fields.TypeUID = {};
clu.tab.FW.ScheduledTask.fields.TypeUID.id = 'custrecord_clu_fw8_13';

// ------------------------
// VALORI POSSIBILI PER I CAMPI
// ------------------------
clu.tab.FW.ScheduledTask.fields.Status.values = new Object();
clu.tab.FW.ScheduledTask.fields.Status.values.Waiting = 'W'; // primo stato in cui viene inserito un record [FW] Sch Task
clu.tab.FW.ScheduledTask.fields.Status.values.Scheduled = 'S'; // stato in cui passa il record quando viene schedulato dalla FW_Proc_SchTasks
clu.tab.FW.ScheduledTask.fields.Status.values.Running = 'R'; // stato in cui deve essere impostato il record quando lo script client inizia
                                                             // l'esecuzione
clu.tab.FW.ScheduledTask.fields.Status.values.OK = 'O'; // stato in cui deve essere impostato il record quando lo script client termina
                                                        // l'esecuzione correttamente
clu.tab.FW.ScheduledTask.fields.Status.values.Error = 'E'; // stato in cui deve essere impostato il record quando lo script client termina
                                                           // l'esecuzione con un errore
clu.tab.FW.ScheduledTask.fields.Status.values.Deleted = 'D'; // task deleted
clu.tab.FW.ScheduledTask.fields.Status.values.Warning = 'A'; // task not in error, but with warning message


// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.ScheduledTask.proxy = new Object();

// ======================================================================
// estrae tutti i record con i parametri specificati
// ======================================================================
clu.tab.FW.ScheduledTask.proxy.getRecord = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.ScheduledTask.fields})},
                            {id: 'oMapIdColonneOrderBy', defVal: new Array()},
                            {id: 'sSavedSearchId', defVal: null},
                            {id: 'nMaxResults', defVal: null},
                            {id: 'nIdRecord', defVal: null},
                            {id: 'nIdTaskType', defVal: null},
                            {id: 'sStatus', defVal: null},
                            {id: 'sStatus_IsNot', defVal: null},
                            {id: 'sStatus_IsNot2', defVal: null}, // uguale a _P.sStatus_IsNot, per specificare un filtro aggiuntivo in AND
                            {id: 'sUpdateToScheduledIsManagedByClient', defVal: null},
                            {id: 'sParams1_Contains', defVal: null},
                            {id: 'sParams1_Contains2', defVal: null}, // uguale a _P.sParams1_Contains, per specificare un filtro aggiuntivo in AND
                            {id: 'sParams1_Contains3', defVal: null} // uguale a _P.sParams1_Contains, per specificare un filtro aggiuntivo in AND
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.FW.ScheduledTask.id,
                                           oMapFiltersColumns: {nIdRecord: clu.tab.FW.ScheduledTask.fields.id.id,
                                                                nIdTaskType: clu.tab.FW.ScheduledTask.fields.Type.id,
                                                                sStatus: clu.tab.FW.ScheduledTask.fields.Status.id,
                                                                sStatus_IsNot: clu.tab.FW.ScheduledTask.fields.Status.id,
                                                                sStatus_IsNot2: clu.tab.FW.ScheduledTask.fields.Status.id,
                                                                sUpdateToScheduledIsManagedByClient: clu.tab.FW.ScheduledTask.fields.UpdateToScheduledIsManagedByClient.id,
                                                                sParams1_Contains: clu.tab.FW.ScheduledTask.fields.Params_1.id,
                                                                sParams1_Contains2: clu.tab.FW.ScheduledTask.fields.Params_1.id,
                                                                sParams1_Contains3: clu.tab.FW.ScheduledTask.fields.Params_1.id},
                                           oMapFiltersValues: _P,
                                           oMapFiltersOperators: {sStatus_IsNot: 'isnot',
                                                                  sStatus_IsNot2: 'isnot',
                                                                  sParams1_Contains: 'contains',
                                                                  sParams1_Contains2: 'contains',
                                                                  sParams1_Contains3: 'contains'},
                                           saIdColonneEstrazione: _P.saIdColonneEstrazione,
                                           sSavedSearchId: _P.sSavedSearchId,
                                           nMaxResults: _P.nMaxResults,
                                           oMapIdColonneOrderBy: _P.oMapIdColonneOrderBy});
}

// ======================================================================
// crea un nuovo record con i parametri specificati
// restituisce l'id del record creato
// ======================================================================
clu.tab.FW.ScheduledTask.proxy.newRecord = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'nIdType', defVal: null},
                            {id: 'sStatus', defVal: null},
                            {id: 'sUpdateToScheduledIsManagedByClient', defVal: null},
                            {id: 'sCreatedDateTime_UTC_ISO8601', defVal: null},
                            {id: 'sScheduledDateTime_UTC_ISO8601', defVal: null},
                            {id: 'sStartedDateTime_UTC_ISO8601', defVal: null},
                            {id: 'sParams_1', defVal: null},
                            {id: 'sParams_2', defVal: null},
                            {id: 'sParams_3', defVal: null},
                            {id: 'sParams_4', defVal: null},
                            {id: 'sParams_5', defVal: null}
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  return clu.func.FW.record.newRecord({sIdTabella: clu.tab.FW.ScheduledTask.id,
                                       oMapParamsColumns: {nIdType: clu.tab.FW.ScheduledTask.fields.Type.id,
                                                           sStatus: clu.tab.FW.ScheduledTask.fields.Status.id,
                                                           sUpdateToScheduledIsManagedByClient: clu.tab.FW.ScheduledTask.fields.UpdateToScheduledIsManagedByClient.id,
                                                           sCreatedDateTime_UTC_ISO8601: clu.tab.FW.ScheduledTask.fields.CreatedDateTime_UTC_ISO8601.id,
                                                           sScheduledDateTime_UTC_ISO8601: clu.tab.FW.ScheduledTask.fields.ScheduledDateTime_UTC_ISO8601.id,
                                                           sStartedDateTime_UTC_ISO8601: clu.tab.FW.ScheduledTask.fields.StartedDateTime_UTC_ISO8601.id,
                                                           sParams_1: clu.tab.FW.ScheduledTask.fields.Params_1.id,
                                                           sParams_2: clu.tab.FW.ScheduledTask.fields.Params_2.id,
                                                           sParams_3: clu.tab.FW.ScheduledTask.fields.Params_3.id,
                                                           sParams_4: clu.tab.FW.ScheduledTask.fields.Params_4.id,
                                                           sParams_5: clu.tab.FW.ScheduledTask.fields.Params_5.id},
                                       oMapParamsValues: _P});
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.Invoice = {};
clu.tab.FW.Invoice.id = 'invoice';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.Invoice.fields = {};
clu.tab.FW.Invoice.fields.id = {};
clu.tab.FW.Invoice.fields.id.id = 'internalid';
clu.tab.FW.Invoice.fields.Entity = {};
clu.tab.FW.Invoice.fields.Entity.id = 'entity';
clu.tab.FW.Invoice.fields.Date = {};
clu.tab.FW.Invoice.fields.Date.id = 'trandate';
clu.tab.FW.Invoice.fields.Terms = {};
clu.tab.FW.Invoice.fields.Terms.id = 'terms';
clu.tab.FW.Invoice.fields.TranID = {};
clu.tab.FW.Invoice.fields.TranID.id = 'tranid';
clu.tab.FW.Invoice.fields.PostingPeriod = {};
clu.tab.FW.Invoice.fields.PostingPeriod.id = 'postingperiod';
clu.tab.FW.Invoice.fields.Currency = {};
clu.tab.FW.Invoice.fields.Currency.id = 'currency';
clu.tab.FW.Invoice.fields.ExchangeRate = {};
clu.tab.FW.Invoice.fields.ExchangeRate.id = 'exchangerate';
clu.tab.FW.Invoice.fields.Subtotal = {};
clu.tab.FW.Invoice.fields.Subtotal.id = 'subtotal';
clu.tab.FW.Invoice.fields.Location = {};
clu.tab.FW.Invoice.fields.Location.id = 'location';
clu.tab.FW.Invoice.fields.Department = {};
clu.tab.FW.Invoice.fields.Department.id = 'department';
clu.tab.FW.Invoice.fields.Class = {};
clu.tab.FW.Invoice.fields.Class.id = 'class';
clu.tab.FW.Invoice.fields.DiscountRate = {};
clu.tab.FW.Invoice.fields.DiscountRate.id = 'discountrate';
clu.tab.FW.Invoice.fields.ShippingCost = {};
clu.tab.FW.Invoice.fields.ShippingCost.id = 'shippingcost';
clu.tab.FW.Invoice.fields.ShippingTaxCode = {};
clu.tab.FW.Invoice.fields.ShippingTaxCode.id = 'shippingtaxcode';
clu.tab.FW.Invoice.fields.ShippingTaxRate = {};
clu.tab.FW.Invoice.fields.ShippingTaxRate.id = 'shippingtax1rate';
clu.tab.FW.Invoice.fields.HandlingCost = {};
clu.tab.FW.Invoice.fields.HandlingCost.id = 'handlingcost';
clu.tab.FW.Invoice.fields.HandlingTaxCode = {};
clu.tab.FW.Invoice.fields.HandlingTaxCode.id = 'handlingtaxcode';
clu.tab.FW.Invoice.fields.HandlingTaxRate = {};
clu.tab.FW.Invoice.fields.HandlingTaxRate.id = 'handlingtax1rate';
clu.tab.FW.Invoice.fields.Account = {};
clu.tab.FW.Invoice.fields.Account.id = 'account';
clu.tab.FW.Invoice.fields.ShipMethod = {};
clu.tab.FW.Invoice.fields.ShipMethod.id = 'shipmethod';
clu.tab.FW.Invoice.fields.ApprovalStatus = {};
clu.tab.FW.Invoice.fields.ApprovalStatus.id = 'approvalstatus';

// ------------------------
// SUBLIST
// ------------------------
clu.tab.FW.Invoice.list = {};
// ------------------------
clu.tab.FW.Invoice.list.Items = {};
clu.tab.FW.Invoice.list.Items.id = 'item';
// CAMPI SUBLIST TABELLA
clu.tab.FW.Invoice.list.Items.fields = {};
clu.tab.FW.Invoice.list.Items.fields.Item = {};
clu.tab.FW.Invoice.list.Items.fields.Item.id = 'item';
clu.tab.FW.Invoice.list.Items.fields.TaxCode = {};
clu.tab.FW.Invoice.list.Items.fields.TaxCode.id = 'taxcode';
clu.tab.FW.Invoice.list.Items.fields.Quantity = {};
clu.tab.FW.Invoice.list.Items.fields.Quantity.id = 'quantity';
clu.tab.FW.Invoice.list.Items.fields.Amount = {};
clu.tab.FW.Invoice.list.Items.fields.Amount.id = 'amount';
clu.tab.FW.Invoice.list.Items.fields.Description = {};
clu.tab.FW.Invoice.list.Items.fields.Description.id = 'description';
clu.tab.FW.Invoice.list.Items.fields.TaxAmount = {};
clu.tab.FW.Invoice.list.Items.fields.TaxAmount.id = 'tax1amt';
clu.tab.FW.Invoice.list.Items.fields.Location = {};
clu.tab.FW.Invoice.list.Items.fields.Location.id = 'location';
clu.tab.FW.Invoice.list.Items.fields.Department = {};
clu.tab.FW.Invoice.list.Items.fields.Department.id = 'department';
clu.tab.FW.Invoice.list.Items.fields.Class = {};
clu.tab.FW.Invoice.list.Items.fields.Class.id = 'class';


// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.Invoice.proxy = {};

// crea un nuovo record con i parametri specificati
// restituisce l'id del record creato
clu.tab.FW.Invoice.proxy.newRecord = function(_P) {
  var _L = {};
  _L.oaParDescr = [{id: 'oaAdditionalValues', defVal: []},
                   {id: 'nIdCustomer', defVal: null},
                   {id: 'sDate', defVal: null},
                   {id: 'nIdPostingPeriod', defVal: null},
                   {id: 'nIdLocation', defVal: null},
                   {id: 'nIdDepartment', defVal: null},
                   {id: 'nIdClass', defVal: null},
                   {id: 'nIdCurrency', defVal: null},
                   {id: 'nExchangeRate', defVal: null},
                   {id: 'nIdShipMethod', defVal: null},
                   {id: 'nIdApprovalStatus', defVal: null},
                   {id: 'oaSublist_Items', defVal: []}, // array di oggetti in cui ogni elemento individua una linea della sublist, ed e' un object in cui:
                                                        // .oMapValues = hashtable con i valori da inserire, in cui:
                                                        //               - chiave = id della colonna nella sublist
                                                        //               - valore = valore da inserire nella colonna
                   {id: 'bIgnoreMandatoryFields', defVal: false}
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oMapSublists = {};
  _L.oMapSublists[clu.tab.FW.Invoice.list.Items.id] = _P.oaSublist_Items;
  
  return clu.func.FW.record.newRecord({sIdTabella: clu.tab.FW.Invoice.id,
                                       oMapParamsColumns: {nIdCustomer: clu.tab.FW.Invoice.fields.Entity.id,
                                                           sDate: clu.tab.FW.Invoice.fields.Date.id,
                                                           nIdPostingPeriod: clu.tab.FW.Invoice.fields.PostingPeriod.id,
                                                           nIdLocation: clu.tab.FW.Invoice.fields.Location.id,
                                                           nIdDepartment: clu.tab.FW.Invoice.fields.Department.id,
                                                           nIdClass: clu.tab.FW.Invoice.fields.Class.id,
                                                           nIdCurrency: clu.tab.FW.Invoice.fields.Currency.id,
                                                           nExchangeRate: clu.tab.FW.Invoice.fields.ExchangeRate.id,
                                                           nIdShipMethod: clu.tab.FW.Invoice.fields.ShipMethod.id,
                                                           nIdApprovalStatus: clu.tab.FW.Invoice.fields.ApprovalStatus.id},
                                       oMapParamsValues: _P,
                                       oaAdditionalValues: _P.oaAdditionalValues,
                                       oMapSublists: _L.oMapSublists,
                                       bIgnoreMandatoryFields: _P.bIgnoreMandatoryFields});
}

// aggiorna il record con i parametri specificati
// restituisce l'id del record aggiornato
clu.tab.FW.Invoice.proxy.updateRecord = function(_P) {
  var _L = {};
  _L.oaParDescr = [{id: 'nIdRecord'},
                   {id: 'oaAdditionalValues', defVal: []},
                   {id: 'nIdCustomer', defVal: null},
                   {id: 'sDate', defVal: null},
                   {id: 'nIdPostingPeriod', defVal: null},
                   {id: 'nIdLocation', defVal: null},
                   {id: 'nIdDepartment', defVal: null},
                   {id: 'nIdClass', defVal: null},
                   {id: 'nIdCurrency', defVal: null},
                   {id: 'nExchangeRate', defVal: null},
                   {id: 'nIdShipMethod', defVal: null},
                   {id: 'nIdApprovalStatus', defVal: null},
                   {id: 'oaSublist_Items', defVal: []}, // array di oggetti in cui ogni elemento individua una linea della sublist, ed e' un Object cosi' composto:
                                                        // .oMapFilters = hashtable con i valori necessari a capire se la linea e' da inserire o da aggiornare, cosi' composta:
                                                        //                - chiave = id della colonna da usare come filtro
                                                        //                - valore = valore da confrontare come filtro
                                                        //                NOTA: se oMapFilters e' vuota o non definita, oppure nessuna linea nella sublist rispetta i filtri indicati,
                                                        //                      la linea viene inserita; se invece esiste una linea che abbia i valori associati alle
                                                        //                      colonne specificate, tale linea viene aggiornata
                                                        // .oMapValues = hashtable con i valori da inserire / aggiornare, in cui:
                                                        //               - chiave = id della colonna nella sublist
                                                        //               - valore = valore da inserire nella colonna
                   {id: 'bSublist_Items_Override', defVal: false},
                   {id: 'bIgnoreMandatoryFields', defVal: false}
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oMapSublists = {};
  _L.oMapSublists[clu.tab.FW.Invoice.list.Items.id] = _P.oaSublist_Items;
  
  _L.oMapSublists_Override = {};
  _L.oMapSublists_Override[clu.tab.FW.Invoice.list.Items.id] = _P.bSublist_Items_Override;
  
  return clu.func.FW.record.updateRecord({sIdTabella: clu.tab.FW.Invoice.id,
                                          nIdRecord: _P.nIdRecord,
                                          oMapParamsColumns: {nIdCustomer: clu.tab.FW.Invoice.fields.Entity.id,
                                                              sDate: clu.tab.FW.Invoice.fields.Date.id,
                                                              nIdPostingPeriod: clu.tab.FW.Invoice.fields.PostingPeriod.id,
                                                              nIdLocation: clu.tab.FW.Invoice.fields.Location.id,
                                                              nIdDepartment: clu.tab.FW.Invoice.fields.Department.id,
                                                              nIdClass: clu.tab.FW.Invoice.fields.Class.id,
                                                              nIdCurrency: clu.tab.FW.Invoice.fields.Currency.id,
                                                              nExchangeRate: clu.tab.FW.Invoice.fields.ExchangeRate.id,
                                                              nIdShipMethod: clu.tab.FW.Invoice.fields.ShipMethod.id,
                                                              nIdApprovalStatus: clu.tab.FW.Invoice.fields.ApprovalStatus.id},
                                          oMapParamsValues: _P,
                                          oaAdditionalValues: _P.oaAdditionalValues,
                                          oMapSublists: _L.oMapSublists,
                                          oMapSublists_Override: _L.oMapSublists_Override,
                                          bIgnoreMandatoryFields: _P.bIgnoreMandatoryFields});
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.Estimate = new Object();
clu.tab.FW.Estimate.id = 'estimate';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.Estimate.fields = new Object();
clu.tab.FW.Estimate.fields.id = new Object();
clu.tab.FW.Estimate.fields.id.id = 'internalid';


// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.Estimate.proxy = new Object();



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.VendorBill = {};
clu.tab.FW.VendorBill.id = 'vendorbill';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.VendorBill.fields = {};
clu.tab.FW.VendorBill.fields.id = {};
clu.tab.FW.VendorBill.fields.id.id = 'internalid';
clu.tab.FW.VendorBill.fields.Date = {};
clu.tab.FW.VendorBill.fields.Date.id = 'trandate';
clu.tab.FW.VendorBill.fields.ReferenceNo = {};
clu.tab.FW.VendorBill.fields.ReferenceNo.id = 'tranid';
clu.tab.FW.VendorBill.fields.Entity = {};
clu.tab.FW.VendorBill.fields.Entity.id = 'entity';
clu.tab.FW.VendorBill.fields.Account = {};
clu.tab.FW.VendorBill.fields.Account.id = 'account';
clu.tab.FW.VendorBill.fields.PostingPeriod = {};
clu.tab.FW.VendorBill.fields.PostingPeriod.id = 'postingperiod';
clu.tab.FW.VendorBill.fields.Currency = {};
clu.tab.FW.VendorBill.fields.Currency.id = 'currency';
clu.tab.FW.VendorBill.fields.ExchangeRate = {};
clu.tab.FW.VendorBill.fields.ExchangeRate.id = 'exchangerate';
clu.tab.FW.VendorBill.fields.Subsidiary = {};
clu.tab.FW.VendorBill.fields.Subsidiary.id = 'subsidiary';
clu.tab.FW.VendorBill.fields.ShipMethod = {};
clu.tab.FW.VendorBill.fields.ShipMethod.id = 'shipmethod';

// ------------------------
// SUBLIST
// ------------------------
clu.tab.FW.VendorBill.list = {};
// ------------------------
// CAMPI COMUNI ALLE SUBLIST
clu.tab.FW.VendorBill.list._Shared = {};
clu.tab.FW.VendorBill.list._Shared.id = '_Shared_fields';
clu.tab.FW.VendorBill.list._Shared.fields = {};
clu.tab.FW.VendorBill.list._Shared.fields.GrossAmount = {};
clu.tab.FW.VendorBill.list._Shared.fields.GrossAmount.id = 'grossamt';
clu.tab.FW.VendorBill.list._Shared.fields.TaxCode = {};
clu.tab.FW.VendorBill.list._Shared.fields.TaxCode.id = 'taxcode';
clu.tab.FW.VendorBill.list._Shared.fields.TaxAmount = {};
clu.tab.FW.VendorBill.list._Shared.fields.TaxAmount.id = 'tax1amt';
clu.tab.FW.VendorBill.list._Shared.fields.Amount = {};
clu.tab.FW.VendorBill.list._Shared.fields.Amount.id = 'amount';
// ------------------------
clu.tab.FW.VendorBill.list.Items = {};
clu.tab.FW.VendorBill.list.Items.id = 'item';
// CAMPI SUBLIST TABELLA
clu.tab.FW.VendorBill.list.Items.fields = {};
clu.tab.FW.VendorBill.list.Items.fields.Item = {};
clu.tab.FW.VendorBill.list.Items.fields.Item.id = 'item';
clu.tab.FW.VendorBill.list.Items.fields.ItemType = {};
clu.tab.FW.VendorBill.list.Items.fields.ItemType.id = 'itemtype';
clu.tab.FW.VendorBill.list.Items.fields.Quantity = {};
clu.tab.FW.VendorBill.list.Items.fields.Quantity.id = 'quantity';
clu.tab.FW.VendorBill.list.Items.fields.Description = {};
clu.tab.FW.VendorBill.list.Items.fields.Description.id = 'description';
// ------------------------
clu.tab.FW.VendorBill.list.Expenses = {};
clu.tab.FW.VendorBill.list.Expenses.id = 'expense';


// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.VendorBill.proxy = {};



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.SalesOrder = {};
clu.tab.FW.SalesOrder.id = 'salesorder';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.SalesOrder.fields = {};
clu.tab.FW.SalesOrder.fields.id = {};
clu.tab.FW.SalesOrder.fields.id.id = 'internalid';
clu.tab.FW.SalesOrder.fields.Customer = {};
clu.tab.FW.SalesOrder.fields.Customer.id = 'entity';
clu.tab.FW.SalesOrder.fields.OrderNumber = {};
clu.tab.FW.SalesOrder.fields.OrderNumber.id = 'tranid';
clu.tab.FW.SalesOrder.fields.ConfirmationNumber = {};
clu.tab.FW.SalesOrder.fields.ConfirmationNumber.id = 'confirmationnumber';
clu.tab.FW.SalesOrder.fields.Date = {};
clu.tab.FW.SalesOrder.fields.Date.id = 'trandate';
clu.tab.FW.SalesOrder.fields.OrderStatus = {};
clu.tab.FW.SalesOrder.fields.OrderStatus.id = 'orderstatus';
clu.tab.FW.SalesOrder.fields.BillAddress = {};
clu.tab.FW.SalesOrder.fields.BillAddress.id = 'billaddress';
clu.tab.FW.SalesOrder.fields.BillAddress1 = {};
clu.tab.FW.SalesOrder.fields.BillAddress1.id = 'billaddr1';
clu.tab.FW.SalesOrder.fields.ShipDate = {};
clu.tab.FW.SalesOrder.fields.ShipDate.id = 'shipdate';
clu.tab.FW.SalesOrder.fields.ShipAddress = {};
clu.tab.FW.SalesOrder.fields.ShipAddress.id = 'shipaddress';
clu.tab.FW.SalesOrder.fields.ShipAddress1 = {};
clu.tab.FW.SalesOrder.fields.ShipAddress1.id = 'shipaddr1';
clu.tab.FW.SalesOrder.fields.PurchaseOrderNum = {};
clu.tab.FW.SalesOrder.fields.PurchaseOrderNum.id = 'otherrefnum';
clu.tab.FW.SalesOrder.fields.ShipCarrier = {};
clu.tab.FW.SalesOrder.fields.ShipCarrier.id = 'shipcarrier';
clu.tab.FW.SalesOrder.fields.ShipMethod = {};
clu.tab.FW.SalesOrder.fields.ShipMethod.id = 'shipmethod';
clu.tab.FW.SalesOrder.fields.Terms = {};
clu.tab.FW.SalesOrder.fields.Terms.id = 'terms';
clu.tab.FW.SalesOrder.fields.Total = {};
clu.tab.FW.SalesOrder.fields.Total.id = 'total';
clu.tab.FW.SalesOrder.fields.MainLine = {};
clu.tab.FW.SalesOrder.fields.MainLine.id = 'mainline';
clu.tab.FW.SalesOrder.fields.PaymentMethod = {};
clu.tab.FW.SalesOrder.fields.PaymentMethod.id = 'paymentmethod';
clu.tab.FW.SalesOrder.fields.Currency = {};
clu.tab.FW.SalesOrder.fields.Currency.id = 'currency';
clu.tab.FW.SalesOrder.fields.TaxItem = {};
clu.tab.FW.SalesOrder.fields.TaxItem.id = 'taxitem';
clu.tab.FW.SalesOrder.fields.Item = {};
clu.tab.FW.SalesOrder.fields.Item.id = 'item';
clu.tab.FW.SalesOrder.fields.Subtotal = {};
clu.tab.FW.SalesOrder.fields.Subtotal.id = 'subtotal';
clu.tab.FW.SalesOrder.fields.TaxTotal = {};
clu.tab.FW.SalesOrder.fields.TaxTotal.id = 'taxtotal';
clu.tab.FW.SalesOrder.fields.CurrencyName = {};
clu.tab.FW.SalesOrder.fields.CurrencyName.id = 'currencyname';
clu.tab.FW.SalesOrder.fields.LastModifiedDate = {};
clu.tab.FW.SalesOrder.fields.LastModifiedDate.id = 'lastmodifieddate';
clu.tab.FW.SalesOrder.fields.Nexus = {};
clu.tab.FW.SalesOrder.fields.Nexus.id = 'nexus';
clu.tab.FW.SalesOrder.fields.TaxLine = {};
clu.tab.FW.SalesOrder.fields.TaxLine.id = 'taxline';
clu.tab.FW.SalesOrder.fields.Account = {};
clu.tab.FW.SalesOrder.fields.Account.id = 'account';
clu.tab.FW.SalesOrder.fields.Location = {};
clu.tab.FW.SalesOrder.fields.Location.id = 'location';
clu.tab.FW.SalesOrder.fields.LineID = {};
clu.tab.FW.SalesOrder.fields.LineID.id = 'line';
clu.tab.FW.SalesOrder.fields.Rate = {};
clu.tab.FW.SalesOrder.fields.Rate.id = 'rate';
clu.tab.FW.SalesOrder.fields.Amount = {};
clu.tab.FW.SalesOrder.fields.Amount.id = 'amount';
clu.tab.FW.SalesOrder.fields.TaxCode = {};
clu.tab.FW.SalesOrder.fields.TaxCode.id = 'taxcode';
clu.tab.FW.SalesOrder.fields.DebitAmount = {};
clu.tab.FW.SalesOrder.fields.DebitAmount.id = 'debitamount';
clu.tab.FW.SalesOrder.fields.CreditAmount = {};
clu.tab.FW.SalesOrder.fields.CreditAmount.id = 'creditamount';
clu.tab.FW.SalesOrder.fields.TaxAmount = {};
clu.tab.FW.SalesOrder.fields.TaxAmount.id = 'taxamount';
clu.tab.FW.SalesOrder.fields.DiscountAmount = {};
clu.tab.FW.SalesOrder.fields.DiscountAmount.id = 'discountamount';
clu.tab.FW.SalesOrder.fields.QuantityInTransactionUnits = {};
clu.tab.FW.SalesOrder.fields.QuantityInTransactionUnits.id = 'quantityuom';
clu.tab.FW.SalesOrder.fields.ShipAddress2 = {};
clu.tab.FW.SalesOrder.fields.ShipAddress2.id = 'shipaddr2';
clu.tab.FW.SalesOrder.fields.ShipAddress3 = {};
clu.tab.FW.SalesOrder.fields.ShipAddress3.id = 'shipaddr3';
clu.tab.FW.SalesOrder.fields.BillAddress2 = {};
clu.tab.FW.SalesOrder.fields.BillAddress2.id = 'billaddr2';
clu.tab.FW.SalesOrder.fields.BillAddress3 = {};
clu.tab.FW.SalesOrder.fields.BillAddress3.id = 'billaddr3';

// ------------------------
// SUBLIST
// ------------------------
clu.tab.FW.SalesOrder.list = {};
// ------------------------
clu.tab.FW.SalesOrder.list.Items = {};
clu.tab.FW.SalesOrder.list.Items.id = 'item';
clu.tab.FW.SalesOrder.list.Items.fields = {};
clu.tab.FW.SalesOrder.list.Items.fields.Item = {};
clu.tab.FW.SalesOrder.list.Items.fields.Item.id = 'item';
clu.tab.FW.SalesOrder.list.Items.fields.Quantity = {};
clu.tab.FW.SalesOrder.list.Items.fields.Quantity.id = 'quantity';
clu.tab.FW.SalesOrder.list.Items.fields.Amount = {};
clu.tab.FW.SalesOrder.list.Items.fields.Amount.id = 'amount';
clu.tab.FW.SalesOrder.list.Items.fields.TaxCode = {};
clu.tab.FW.SalesOrder.list.Items.fields.TaxCode.id = 'taxcode';
clu.tab.FW.SalesOrder.list.Items.fields.TaxAmount = {};
clu.tab.FW.SalesOrder.list.Items.fields.TaxAmount.id = 'tax1amt';
clu.tab.FW.SalesOrder.list.Items.fields.GrossAmount = {};
clu.tab.FW.SalesOrder.list.Items.fields.GrossAmount.id = 'grossamt';
clu.tab.FW.SalesOrder.list.Items.fields.ItemDisplay = {};
clu.tab.FW.SalesOrder.list.Items.fields.ItemDisplay.id = 'item_display';
clu.tab.FW.SalesOrder.list.Items.fields.LineID = {};
clu.tab.FW.SalesOrder.list.Items.fields.LineID.id = 'line';
clu.tab.FW.SalesOrder.list.Items.fields.Rate = {};
clu.tab.FW.SalesOrder.list.Items.fields.Rate.id = 'rate';
clu.tab.FW.SalesOrder.list.Items.fields.IsClosed = {};
clu.tab.FW.SalesOrder.list.Items.fields.IsClosed.id = 'isclosed';
// ------------------------

// ------------------------
// VALORI POSSIBILI PER I CAMPI
// ------------------------
clu.tab.FW.SalesOrder.fields.OrderStatus.values = {};
clu.tab.FW.SalesOrder.fields.OrderStatus.values.PendingApproval = 'A';
clu.tab.FW.SalesOrder.fields.OrderStatus.values.PendingFulFillment = 'B';
clu.tab.FW.SalesOrder.fields.OrderStatus.values.Billed = 'G';
// ------------------------


// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.SalesOrder.proxy = {};

// estrae tutti i record con i parametri specificati
clu.tab.FW.SalesOrder.proxy.getRecord = function(_P) {
  var _L = {
    sFunctionName: 'clu.tab.FW.SalesOrder.proxy.getRecord',
    oaParDescr: [{id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.SalesOrder.fields})},
                 {id: 'oMapIdColonneJoin', defVal: []},
                 {id: 'oaAdditionalFilters', defVal: []}, // vedi definizione in clu.func.FW.record.prepareAdditionalFilters
                 {id: 'sSavedSearchId', defVal: null},
                 {id: 'nIdRecord', defVal: null},
                 {id: 'sOrderNumber', defVal: null},
                 {id: 'sConfirmationNumber', defVal: null},
                 {id: 'sMainLine', defVal: null},
                 {id: 'sTaxLine', defVal: null},
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.saIdColonneEstrazione = _P.saIdColonneEstrazione;
  
  // tolgo le colonne che non sono search column
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.SalesOrder.fields.ShipAddress1.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.SalesOrder.fields.ShipAddress2.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.SalesOrder.fields.ShipAddress3.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.SalesOrder.fields.BillAddress1.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.SalesOrder.fields.BillAddress2.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.SalesOrder.fields.BillAddress3.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.SalesOrder.fields.OrderStatus.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.SalesOrder.fields.Subtotal.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.SalesOrder.fields.CurrencyName.id});
  _L.saIdColonneEstrazione = clu.func.FW.array.removeByElement({oaArray: _L.saIdColonneEstrazione,
                                                                oElement: clu.tab.FW.SalesOrder.fields.Nexus.id});
  
  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.FW.SalesOrder.id,
                                           oMapFiltersColumns: {nIdRecord: clu.tab.FW.SalesOrder.fields.id.id,
                                                                sOrderNumber: clu.tab.FW.SalesOrder.fields.OrderNumber.id,
                                                                sConfirmationNumber: clu.tab.FW.SalesOrder.fields.ConfirmationNumber.id,
                                                                sMainLine: clu.tab.FW.SalesOrder.fields.MainLine.id,
                                                                sTaxLine: clu.tab.FW.SalesOrder.fields.TaxLine.id},
                                           oMapFiltersValues: _P,
                                           saIdColonneEstrazione: _L.saIdColonneEstrazione,
                                           oMapIdColonneJoin: _P.oMapIdColonneJoin,
                                           sSavedSearchId: _P.sSavedSearchId,
                                           oaAdditionalFilters: _P.oaAdditionalFilters,
                                           sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
}

// crea un nuovo record con i parametri specificati
// restituisce l'id del record creato
clu.tab.FW.SalesOrder.proxy.newRecord = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oaAdditionalValues', defVal: new Array()},
                            {id: 'nIdCustomer', defVal: null},
                            {id: 'sTranDate', defVal: null}, // data in formato stringa
                            {id: 'sOrderStatus', defVal: null},
                            {id: 'oaSublist_Items', defVal: new Array()} // array di oggetti in cui ogni elemento individua una linea della sublist, ed e' un object in cui:
                                                                         // .oMapValues = hashtable con i valori da inserire, in cui:
                                                                         //               - chiave = id della colonna nella sublist
                                                                         //               - valore = valore da inserire nella colonna
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _L.oMapSublists = new Array();
  _L.oMapSublists[clu.tab.FW.SalesOrder.list.Items.id] = _P.oaSublist_Items;
  
  return clu.func.FW.record.newRecord({sIdTabella: clu.tab.FW.SalesOrder.id,
                                       oMapParamsColumns: {nIdCustomer: clu.tab.FW.SalesOrder.fields.Customer.id,
                                                           sTranDate: clu.tab.FW.SalesOrder.fields.Date.id,
                                                           sOrderStatus: clu.tab.FW.SalesOrder.fields.OrderStatus.id},
                                       oMapParamsValues: _P,
                                       oaAdditionalValues: _P.oaAdditionalValues,
                                       oMapSublists: _L.oMapSublists});
}

// aggiorna il record con i parametri specificati
// restituisce l'id del record aggiornato
clu.tab.FW.SalesOrder.proxy.updateRecord = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'nIdRecord'},
                            {id: 'oaAdditionalValues', defVal: new Array()},
                            {id: 'bIgnoreMandatoryFields', defVal: false}
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  return clu.func.FW.record.updateRecord({sIdTabella: clu.tab.FW.SalesOrder.id,
                                          nIdRecord: _P.nIdRecord,
                                          oMapParamsColumns: {},
                                          oMapParamsValues: _P,
                                          oaAdditionalValues: _P.oaAdditionalValues,
                                          bIgnoreMandatoryFields: _P.bIgnoreMandatoryFields});
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.CreditMemo = {};
clu.tab.FW.CreditMemo.id = 'creditmemo';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.CreditMemo.fields = {};
clu.tab.FW.CreditMemo.fields.id = {};
clu.tab.FW.CreditMemo.fields.id.id = 'internalid';
clu.tab.FW.CreditMemo.fields.Entity = {};
clu.tab.FW.CreditMemo.fields.Entity.id = 'entity';
clu.tab.FW.CreditMemo.fields.Date = {};
clu.tab.FW.CreditMemo.fields.Date.id = 'trandate';
clu.tab.FW.CreditMemo.fields.PostingPeriod = {};
clu.tab.FW.CreditMemo.fields.PostingPeriod.id = 'postingperiod';
clu.tab.FW.CreditMemo.fields.Currency = {};
clu.tab.FW.CreditMemo.fields.Currency.id = 'currency';
clu.tab.FW.CreditMemo.fields.ExchangeRate = {};
clu.tab.FW.CreditMemo.fields.ExchangeRate.id = 'exchangerate';
clu.tab.FW.CreditMemo.fields.Location = {};
clu.tab.FW.CreditMemo.fields.Location.id = 'location';
clu.tab.FW.CreditMemo.fields.Department = {};
clu.tab.FW.CreditMemo.fields.Department.id = 'department';
clu.tab.FW.CreditMemo.fields.Class = {};
clu.tab.FW.CreditMemo.fields.Class.id = 'class';
clu.tab.FW.CreditMemo.fields.Account = {};
clu.tab.FW.CreditMemo.fields.Account.id = 'account';
clu.tab.FW.CreditMemo.fields.ShipMethod = {};
clu.tab.FW.CreditMemo.fields.ShipMethod.id = 'shipmethod';
clu.tab.FW.CreditMemo.fields.AutoApply = {};
clu.tab.FW.CreditMemo.fields.AutoApply.id = 'autoapply';

// ------------------------
// SUBLIST
// ------------------------
clu.tab.FW.CreditMemo.list = {};
// ------------------------
clu.tab.FW.CreditMemo.list.Items = {};
clu.tab.FW.CreditMemo.list.Items.id = 'item';
// CAMPI SUBLIST TABELLA
clu.tab.FW.CreditMemo.list.Items.fields = {};
clu.tab.FW.CreditMemo.list.Items.fields.Item = {};
clu.tab.FW.CreditMemo.list.Items.fields.Item.id = 'item';
clu.tab.FW.CreditMemo.list.Items.fields.TaxCode = {};
clu.tab.FW.CreditMemo.list.Items.fields.TaxCode.id = 'taxcode';
clu.tab.FW.CreditMemo.list.Items.fields.Quantity = {};
clu.tab.FW.CreditMemo.list.Items.fields.Quantity.id = 'quantity';
clu.tab.FW.CreditMemo.list.Items.fields.Amount = {};
clu.tab.FW.CreditMemo.list.Items.fields.Amount.id = 'amount';
clu.tab.FW.CreditMemo.list.Items.fields.Description = {};
clu.tab.FW.CreditMemo.list.Items.fields.Description.id = 'description';
clu.tab.FW.CreditMemo.list.Items.fields.TaxAmount = {};
clu.tab.FW.CreditMemo.list.Items.fields.TaxAmount.id = 'tax1amt';
clu.tab.FW.CreditMemo.list.Items.fields.Location = {};
clu.tab.FW.CreditMemo.list.Items.fields.Location.id = 'location';
clu.tab.FW.CreditMemo.list.Items.fields.Department = {};
clu.tab.FW.CreditMemo.list.Items.fields.Department.id = 'department';
clu.tab.FW.CreditMemo.list.Items.fields.Class = {};
clu.tab.FW.CreditMemo.list.Items.fields.Class.id = 'class';


// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.CreditMemo.proxy = {};

// crea un nuovo record con i parametri specificati
// restituisce l'id del record creato
clu.tab.FW.CreditMemo.proxy.newRecord = function(_P) {
  var _L = {};
  _L.oaParDescr = [{id: 'oaAdditionalValues', defVal: []},
                   {id: 'nIdCustomer', defVal: null},
                   {id: 'sDate', defVal: null},
                   {id: 'nIdPostingPeriod', defVal: null},
                   {id: 'nIdLocation', defVal: null},
                   {id: 'nIdDepartment', defVal: null},
                   {id: 'nIdClass', defVal: null},
                   {id: 'nIdCurrency', defVal: null},
                   {id: 'nExchangeRate', defVal: null},
                   {id: 'nIdShipMethod', defVal: null},
                   {id: 'sAutoApply', defVal: null},
                   {id: 'oaSublist_Items', defVal: []}, // array di oggetti in cui ogni elemento individua una linea della sublist, ed e' un object in cui:
                                                        // .oMapValues = hashtable con i valori da inserire, in cui:
                                                        //               - chiave = id della colonna nella sublist
                                                        //               - valore = valore da inserire nella colonna
                   {id: 'bIgnoreMandatoryFields', defVal: false}
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oMapSublists = {};
  _L.oMapSublists[clu.tab.FW.CreditMemo.list.Items.id] = _P.oaSublist_Items;

  return clu.func.FW.record.newRecord({sIdTabella: clu.tab.FW.CreditMemo.id,
                                       oMapParamsColumns: {nIdCustomer: clu.tab.FW.CreditMemo.fields.Entity.id,
                                                           sDate: clu.tab.FW.CreditMemo.fields.Date.id,
                                                           nIdPostingPeriod: clu.tab.FW.CreditMemo.fields.PostingPeriod.id,
                                                           nIdLocation: clu.tab.FW.CreditMemo.fields.Location.id,
                                                           nIdDepartment: clu.tab.FW.CreditMemo.fields.Department.id,
                                                           nIdClass: clu.tab.FW.CreditMemo.fields.Class.id,
                                                           nIdCurrency: clu.tab.FW.CreditMemo.fields.Currency.id,
                                                           nExchangeRate: clu.tab.FW.CreditMemo.fields.ExchangeRate.id,
                                                           nIdShipMethod: clu.tab.FW.CreditMemo.fields.ShipMethod.id,
                                                           sAutoApply: clu.tab.FW.CreditMemo.fields.AutoApply.id},
                                       oMapParamsValues: _P,
                                       oaAdditionalValues: _P.oaAdditionalValues,
                                       oMapSublists: _L.oMapSublists,
                                       bIgnoreMandatoryFields: _P.bIgnoreMandatoryFields});
}

// aggiorna il record con i parametri specificati
// restituisce l'id del record aggiornato
clu.tab.FW.CreditMemo.proxy.updateRecord = function(_P) {
  var _L = {};
  _L.oaParDescr = [{id: 'nIdRecord'},
                   {id: 'oaAdditionalValues', defVal: []},
                   {id: 'nIdCustomer', defVal: null},
                   {id: 'sDate', defVal: null},
                   {id: 'nIdPostingPeriod', defVal: null},
                   {id: 'nIdLocation', defVal: null},
                   {id: 'nIdDepartment', defVal: null},
                   {id: 'nIdClass', defVal: null},
                   {id: 'nIdCurrency', defVal: null},
                   {id: 'nExchangeRate', defVal: null},
                   {id: 'nIdShipMethod', defVal: null},
                   {id: 'sAutoApply', defVal: null},
                   {id: 'oaSublist_Items', defVal: []}, // array di oggetti in cui ogni elemento individua una linea della sublist, ed e' un Object cosi' composto:
                                                        // .oMapFilters = hashtable con i valori necessari a capire se la linea e' da inserire o da aggiornare, cosi' composta:
                                                        //                - chiave = id della colonna da usare come filtro
                                                        //                - valore = valore da confrontare come filtro
                                                        //                NOTA: se oMapFilters e' vuota o non definita, oppure nessuna linea nella sublist rispetta i filtri indicati,
                                                        //                      la linea viene inserita; se invece esiste una linea che abbia i valori associati alle
                                                        //                      colonne specificate, tale linea viene aggiornata
                                                        // .oMapValues = hashtable con i valori da inserire / aggiornare, in cui:
                                                        //               - chiave = id della colonna nella sublist
                                                        //               - valore = valore da inserire nella colonna
                   {id: 'bSublist_Items_Override', defVal: false},
                   {id: 'bIgnoreMandatoryFields', defVal: false},
                    {id: 'bDisapplyAndReApply', defVal: false}
                  ];
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.oMapSublists = {};
  _L.oMapSublists[clu.tab.FW.CreditMemo.list.Items.id] = _P.oaSublist_Items;

  _L.oMapSublists_Override = {};
  _L.oMapSublists_Override[clu.tab.FW.CreditMemo.list.Items.id] = _P.bSublist_Items_Override;

  return clu.func.FW.record.updateRecord({sIdTabella: clu.tab.FW.CreditMemo.id,
                                          nIdRecord: _P.nIdRecord,
                                          oMapParamsColumns: {nIdCustomer: clu.tab.FW.CreditMemo.fields.Entity.id,
                                                              sDate: clu.tab.FW.CreditMemo.fields.Date.id,
                                                              nIdPostingPeriod: clu.tab.FW.CreditMemo.fields.PostingPeriod.id,
                                                              nIdLocation: clu.tab.FW.CreditMemo.fields.Location.id,
                                                              nIdDepartment: clu.tab.FW.CreditMemo.fields.Department.id,
                                                              nIdClass: clu.tab.FW.CreditMemo.fields.Class.id,
                                                              nIdCurrency: clu.tab.FW.CreditMemo.fields.Currency.id,
                                                              nExchangeRate: clu.tab.FW.CreditMemo.fields.ExchangeRate.id,
                                                              nIdShipMethod: clu.tab.FW.CreditMemo.fields.ShipMethod.id,
                                                              sAutoApply: clu.tab.FW.CreditMemo.fields.AutoApply.id},
                                          oMapParamsValues: _P,
                                          oaAdditionalValues: _P.oaAdditionalValues,
                                          oMapSublists: _L.oMapSublists,
                                          oMapSublists_Override: _L.oMapSublists_Override,
                                          bIgnoreMandatoryFields: _P.bIgnoreMandatoryFields,
                                          bDisapplyAndReApply: _P.bDisapplyAndReApply});
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.PurchaseOrder = {};
clu.tab.FW.PurchaseOrder.id = 'purchaseorder';



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.VendorCredit = new Object();
clu.tab.FW.VendorCredit.id = 'vendorcredit';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.VendorCredit.fields = new Object();
clu.tab.FW.VendorCredit.fields.id = new Object();
clu.tab.FW.VendorCredit.fields.id.id = 'internalid';
clu.tab.FW.VendorCredit.fields.Date = {};
clu.tab.FW.VendorCredit.fields.Date.id = 'trandate';
clu.tab.FW.VendorCredit.fields.Entity = {};
clu.tab.FW.VendorCredit.fields.Entity.id = 'entity';
clu.tab.FW.VendorCredit.fields.Account = {};
clu.tab.FW.VendorCredit.fields.Account.id = 'account';
clu.tab.FW.VendorCredit.fields.PostingPeriod = {};
clu.tab.FW.VendorCredit.fields.PostingPeriod.id = 'postingperiod';
clu.tab.FW.VendorCredit.fields.Currency = {};
clu.tab.FW.VendorCredit.fields.Currency.id = 'currency';
clu.tab.FW.VendorCredit.fields.ExchangeRate = {};
clu.tab.FW.VendorCredit.fields.ExchangeRate.id = 'exchangerate';
clu.tab.FW.VendorCredit.fields.Subsidiary = {};
clu.tab.FW.VendorCredit.fields.Subsidiary.id = 'subsidiary';
clu.tab.FW.VendorCredit.fields.ShipMethod = {};
clu.tab.FW.VendorCredit.fields.ShipMethod.id = 'shipmethod';

// ------------------------
// SUBLIST
// ------------------------
clu.tab.FW.VendorCredit.list = new Object();
// ------------------------
// CAMPI COMUNI ALLE SUBLIST
clu.tab.FW.VendorCredit.list._Shared = new Object();
clu.tab.FW.VendorCredit.list._Shared.id = '_Shared_fields';
clu.tab.FW.VendorCredit.list._Shared.fields = new Object();
clu.tab.FW.VendorCredit.list._Shared.fields.GrossAmount = new Object();
clu.tab.FW.VendorCredit.list._Shared.fields.GrossAmount.id = 'grossamt';
clu.tab.FW.VendorCredit.list._Shared.fields.TaxCode = new Object();
clu.tab.FW.VendorCredit.list._Shared.fields.TaxCode.id = 'taxcode';
clu.tab.FW.VendorCredit.list._Shared.fields.TaxAmount = new Object();
clu.tab.FW.VendorCredit.list._Shared.fields.TaxAmount.id = 'tax1amt';
clu.tab.FW.VendorCredit.list._Shared.fields.Amount = new Object();
clu.tab.FW.VendorCredit.list._Shared.fields.Amount.id = 'amount';
// ------------------------
clu.tab.FW.VendorCredit.list.Items = new Object();
clu.tab.FW.VendorCredit.list.Items.id = 'item';
// CAMPI SUBLIST TABELLA
clu.tab.FW.VendorCredit.list.Items.fields = new Object();
clu.tab.FW.VendorCredit.list.Items.fields.Item = {};
clu.tab.FW.VendorCredit.list.Items.fields.Item.id = 'item';
clu.tab.FW.VendorCredit.list.Items.fields.ItemType = new Object();
clu.tab.FW.VendorCredit.list.Items.fields.ItemType.id = 'itemtype';
clu.tab.FW.VendorCredit.list.Items.fields.Quantity = {};
clu.tab.FW.VendorCredit.list.Items.fields.Quantity.id = 'quantity';
clu.tab.FW.VendorCredit.list.Items.fields.Description = {};
clu.tab.FW.VendorCredit.list.Items.fields.Description.id = 'description';
// ------------------------
clu.tab.FW.VendorCredit.list.Expenses = {};
clu.tab.FW.VendorCredit.list.Expenses.id = 'expense';


// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.VendorCredit.proxy = new Object();



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.FW.CashSale = new Object();
clu.tab.FW.CashSale.id = 'cashsale';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.FW.CashSale.fields = new Object();
clu.tab.FW.CashSale.fields.id = new Object();
clu.tab.FW.CashSale.fields.id.id = 'internalid';
clu.tab.FW.CashSale.fields.Date = new Object();
clu.tab.FW.CashSale.fields.Date.id = 'trandate';
clu.tab.FW.CashSale.fields.TranID = new Object();
clu.tab.FW.CashSale.fields.TranID.id = 'tranid';

// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.FW.CashSale.proxy = new Object();


clu.func.FW.transaction = {};
clu.func.FW.transaction.func = {};
clu.func.FW.transaction.cnst = {}

// -------------------------------------------------------------------------------------------------------------------
// CODICI DI ERRORE
// -------------------------------------------------------------------------------------------------------------------
clu.func.FW.transaction.cnst.EXC_CODE__IMPOSSIBLE_NORMALIZE_MAINLINE_LINES = 'IMPOSSIBLE_NORMALIZE_MAINLINE_LINES';
clu.func.FW.transaction.cnst.EXC_CODE__IMPOSSIBLE_NORMALIZE_TAXLINE_LINES = 'IMPOSSIBLE_NORMALIZE_TAXLINE_LINES';
clu.func.FW.transaction.cnst.EXC_CODE__IMPOSSIBLE_NORMALIZE_DEBIT_CREDIT_EACH_NOT_VALUED = 'IMPOSSIBLE_NORMALIZE_DEBIT_CREDIT_EACH_NOT_VALUED';
clu.func.FW.transaction.cnst.EXC_CODE__IMPOSSIBLE_NORMALIZE_DEBIT_CREDIT_EACH_VALUED = 'IMPOSSIBLE_NORMALIZE_DEBIT_CREDIT_EACH_VALUED';
clu.func.FW.transaction.cnst.EXC_CODE__IMPOSSIBLE_NORMALIZE_SUBTOTAL_LINES = 'IMPOSSIBLE_NORMALIZE_SUBTOTAL_LINES';

// -------------------------------------------------------------------------------------------------------------------
// restituisce il record type di una transaction (sales order, estimate, ecc.)
// -------------------------------------------------------------------------------------------------------------------
clu.func.FW.transaction.getRecordType = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'nIdTransaction'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sTransType = nlapiLookupField(clu.tab.FW.Transaction.id,
                                   _P.nIdTransaction,
                                   clu.tab.FW.Transaction.fields.Type.id).toLowerCase();
  return clu.func.FW.transaction.getRecTypeFromTransType({sTransType: _L.sTransType});
}

// restituisce il record type dato il transaction type
clu.func.FW.transaction.getRecTypeFromTransType = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sTransType'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  switch(_P.sTransType.toLowerCase())
  {
    case clu.tab.FW.Transaction.fields.Type.values.Estimate.toLowerCase():
      return clu.tab.FW.Estimate.id;

    case clu.tab.FW.Transaction.fields.Type.values.SalesOrder.toLowerCase():
      return clu.tab.FW.SalesOrder.id;

    case clu.tab.FW.Transaction.fields.Type.values.Invoice.toLowerCase():
      return clu.tab.FW.Invoice.id;

    case clu.tab.FW.Transaction.fields.Type.values.CreditMemo.toLowerCase():
      return clu.tab.FW.CreditMemo.id;

    case clu.tab.FW.Transaction.fields.Type.values.PurchaseOrder.toLowerCase():
      return clu.tab.FW.PurchaseOrder.id;

    case clu.tab.FW.Transaction.fields.Type.values.VendorBill.toLowerCase():
      return clu.tab.FW.VendorBill.id;

    case clu.tab.FW.Transaction.fields.Type.values.VendorCredit.toLowerCase():
      return clu.tab.FW.VendorCredit.id;

    case clu.tab.FW.Transaction.fields.Type.values.CashSale.toLowerCase():
      return clu.tab.FW.CashSale.id;

    case clu.tab.FW.Transaction.fields.Type.values.CashRefund.toLowerCase():
      return 'cashrefund';

    default:
      clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('Tipo transaction non riconosciuto') + ': ' + _P.sTransType);
  }
}

// -------------------------------------------------------------------------------------------------------------------
// Wrappa la funzione clu.tab.FW.Transaction.proxy.getRecord mantenendone tutti i parametri
// e aggiungendo alcuni filtri obbligatori per attuare la normalizzazione di
// NetAmount (al netto di sconti, markup, modulo ratei e risconti)
// PARAMETRI: vedi definizione in clu.tab.FW.Transaction.proxy.getRecord
// RETURN: i dati normalizzati dalla funzione clu.func.FW.transaction.getAndNormalizeAmount
// -------------------------------------------------------------------------------------------------------------------
clu.func.FW.transaction.searchAndNormalizeAmount = function (_P) {
  var _L = {};
  _L.oaParDescr = new Array({id: 'bEstraiSubsidiary', defVal: false},
                            {id: 'bEstraiCurrency', defVal: false},
                            {id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.FW.Transaction.fields})},
                            {id: 'oaAdditionalFilters', defVal: new Array()}, // vedi definizione in clu.func.FW.record.prepareAdditionalFilters
                            {id: 'sSavedSearchId', defVal: null},
                            {id: 'nIdRecord', defVal: null},
                            {id: 'nIdAccount', defVal: null},
                            {id: 'nIdSubsidiary', defVal: null},
                            {id: 'nIdPostingPeriod', defVal: null},
                            {id: 'sType', defVal: null},
                            {id: 'nIdEntity', defVal: null},
                            {id: 'naIdItem', defVal: null},
                            {id: 'saDateWithin', defVal: null}, // il valore deve essere un array di 2 elementi, ognuno dei quali indicante una data in forma di stringa
                            {id: 'saStatusDiversiDa', defVal: null},
                            {id: 'sPostingPeriod_EndDateMinoreUgualeA', defVal: null},
                            {id: 'sPostingPeriod_StartDateMaggioreUgualeA', defVal: null},
                            {id: 'saTypeDiversiDa', defVal: null},
                            {id: 'sBillCountryCode', defVal: null},
                            {id: 'sShipCountryCode', defVal: null},
                            {id: 'saItemTypeDiversiDa', defVal: [clu.tab.FW.Item.fields.Type.values.Subtotal]},
                            {id: 'nIdTaxPeriod', defVal: null},
                            {id: 'nIdRecordNoneOf', defVal: null},
                            {id: 'nIdEntityNoneOf', defVal: null},
                            {id: 'sPosting', defVal: null},
                            {id: 'sCustomGL', defVal: null},
                            {id: 'bExceptionOnUnhandledLines', defVal: true},
                            {id: 'bReturnUnhandledLines', defVal: false}
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  // estrazione recordset
  _L.oaRst_TransactionsLines = clu.tab.FW.Transaction.proxy.getRecord({bEstraiSubsidiary: _P.bEstraiSubsidiary,
                                                                       bEstraiCurrency: _P.bEstraiCurrency,
                                                                       saIdColonneEstrazione: _P.saIdColonneEstrazione,
                                                                       oaAdditionalFilters: _P.oaAdditionalFilters,
                                                                       sSavedSearchId: _P.sSavedSearchId,
                                                                       nIdRecord: _P.nIdRecord,
                                                                       nIdAccount: _P.nIdAccount,
                                                                       nIdSubsidiary: _P.nIdSubsidiary,
                                                                       nIdPostingPeriod: _P.nIdPostingPeriod,
                                                                       sType: _P.sType,
                                                                       nIdEntity: _P.nIdEntity,
                                                                       naIdItem: _P.naIdItem,
                                                                       saDateWithin: _P.saDateWithin,
                                                                       saStatusDiversiDa: _P.saStatusDiversiDa,
                                                                       sPostingPeriod_EndDateMinoreUgualeA: _P.sPostingPeriod_EndDateMinoreUgualeA,
                                                                       sPostingPeriod_StartDateMaggioreUgualeA: _P.sPostingPeriod_StartDateMaggioreUgualeA,
                                                                       saTypeDiversiDa: _P.saTypeDiversiDa,
                                                                       sBillCountryCode: _P.sBillCountryCode,
                                                                       sShipCountryCode: _P.sShipCountryCode,
                                                                       nIdTaxPeriod: _P.nIdTaxPeriod,
                                                                       nIdRecordNoneOf: _P.nIdRecordNoneOf,
                                                                       nIdEntityNoneOf: _P.nIdEntityNoneOf,
                                                                       sPosting: _P.sPosting,
                                                                       sCustomGL: _P.sCustomGL,
                                                                       saItemTypeDiversiDa: _P.saItemTypeDiversiDa,
                                                                       // ---------------------------------------------------
                                                                       // AGGIUNGO I FILTRI OBBLIGATORI PER L'ESTRAZIONE
                                                                       // ---------------------------------------------------
                                                                       sTaxLine: clu.cnst.checkbox.unchecked,
                                                                       sMainLine: clu.cnst.checkbox.unchecked});


  // normalizzazione dei risultati
  return clu.func.FW.transaction.getAndNormalizeAmount({oaRst_TransactionsLines: _L.oaRst_TransactionsLines,
                                                        bExceptionOnUnhandledLines: _P.bExceptionOnUnhandledLines,
                                                        bReturnUnhandledLines: _P.bReturnUnhandledLines});
}

// -------------------------------------------------------------------------------------------------------------------
// Normalizza i dati estratti dalla tabella 'transactions' e restituisce
// un array di oggetti; ogni oggetto rappresenta una line normalizzata
//  Per farlo, viene eseguita la seguente sequenza di operazioni:
//  - Controllo delle colonne estratte obbligatorie
//      - NESSUNA JOIN -> clu.tab.FW.Transaction.list._Shared.fields.DebitAmount.id
//      - NESSUNA JOIN -> clu.tab.FW.Transaction.list._Shared.fields.CreditAmount.id
//      - NESSUNA JOIN -> clu.tab.FW.Transaction.list._Shared.fields.TaxAmount.id
//      - NESSUNA JOIN -> clu.tab.FW.Transaction.list._Shared.fields.DiscountAmount.id
//      - NESSUNA JOIN -> clu.tab.FW.Transaction.fields.MainLine.id
//      - NESSUNA JOIN -> clu.tab.FW.Transaction.fields.TaxLine.id
//      - JOIN SU clu.tab.FW.Item.id -> clu.tab.FW.Item.fields.Type.id
//  - line per line vengono controllate queste condizioni; se una di queste
//    condizioni si verifica viene lanciata eccezione, oppure la line viene esclusa
//    dai risultati restituiti se il parametro _P.bExceptionOnUnhandledLines viene
//    impostato a false:
//      - line di tipo 'mainline'
//      - line di tipo 'taxline'
//      - line con debito e credito non valorizzate
//      - line contenente un item di tipo 'subtotal'
//  - se in una line esiste una delle seguenti condizioni, viene lanciata eccezione:
//      - line con debito e credito valorizzate
//  - viene calcolato l'imponibile netto 'signed' in questo modo:
//      - se la line movimenta del credito, allora imponibile netto 'signed' = credito - sconto
//      - se la line movimenta del debito, allora imponibile netto 'signed' = debito*-1 - sconto
//  PARAMETRI oaRst_TransactionsLines: un array di nlobjSearchResult
//  RETURN object composto da:
//    .oaNormalizedLines: un array di object ognuno dei quali contenente i seguenti membri:
//                          .nAmountNet: valore imponibile netto signed (scontato (discounts)/ricaricato (markups),
//                          .nAmountTax: valore tasse signed,
//                          .sItemType: tipo di item,
//                          .nIdTaxCode: id tax code,
//                          .oSearchRes_ORIGINAL: il singolo nlobjSearchResult originale
//    .oaExceptions: un array di object ognuno dei quali contenente i seguenti membri:
//                          .nIdTransazione: id della transazione in errore
//                          .sExceptionMsg: messaggio dell'eccezione
//                          .sExceptionCode: codice dell'eccezione
//                          .sLineId: ID della linea all'interno della transazione
//                          .sTranType: tipo della transazione
//                          .nAmountNet: calcolato allo stesso modo di .oaNormalizedLines.nAmountNet
//                          .nAmountTax: calcolato allo stesso modo di .oaNormalizedLines.nAmountTax
//                          .sItemType: calcolato allo stesso modo di .oaNormalizedLines.sItemType
//                          .nIdTaxCode: calcolato allo stesso modo di .oaNormalizedLines.nIdTaxCode
//                          .oSearchRes_ORIGINAL: oggetto nlobjSearchResult originale a cui corrisponde
//                                                la linea con l'errore
// -------------------------------------------------------------------------------------------------------------------
clu.func.FW.transaction.getAndNormalizeAmount = function (_P) {
  var _L = {
    sFunctionName: 'clu.func.FW.transaction.getAndNormalizeAmount',
    oaParDescr: [{id: 'oaRst_TransactionsLines'},
                 {id: 'bExceptionOnUnhandledLines', defVal: true}, // se vale true, se vengono trovati nel
                                                                    // recordset alcuni tipi di linee non gestite
                                                                    // per la normalizzazione (es: main line,
                                                                    // subtotal, ecc.), viene lanciata eccezione;
                                                                    // se vale false, le linee normalizzate vengono
                                                                    // comunque restituite,
                 {id: 'bReturnUnhandledLines', defVal: false}, // se vale true, nell'array delle linee normalizzate
                                                                // vengono restituite anche le righe con eccezione;
                                                                // il parametro non viene considerato se
                                                                // _P.bExceptionOnUnhandledLines vale true
                {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'begin'
                                    + '; _P.oaRst_TransactionsLines.length = ' + _P.oaRst_TransactionsLines.length
                                    + '; _P.bExceptionOnUnhandledLines = ' + (_P.bExceptionOnUnhandledLines?'true':'false')
                                    + '; _P.bReturnUnhandledLines = ' + (_P.bReturnUnhandledLines?'true':'false')});

  // CONTROLLO CHE LE COLONNE DI ESTRAZIONE OBBLIGATORIE SIANO STATE ESTRATTE
  clu.func.FW.transaction.func.checkRstMandatoryColums_ForNormalizeAmount({oaRstTransactions: _P.oaRst_TransactionsLines});

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'going to loop on input recordset'});

  _L.oaNormalizedLines = [];
  _L.oaExceptions = [];

  for (_L.iCountTransactionsLines = 0; _L.iCountTransactionsLines < _P.oaRst_TransactionsLines.length; _L.iCountTransactionsLines++)
  {
    _L.nCreditAmount = clu.func.FW.number.safeParseFloat(_P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.list._Shared.fields.CreditAmount.id));
    _L.nDebitAmount = clu.func.FW.number.safeParseFloat(_P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.list._Shared.fields.DebitAmount.id));
    _L.nTaxAmount = clu.func.FW.number.safeParseFloat(_P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.list._Shared.fields.TaxAmount.id));
    _L.nDiscountAmount = clu.func.FW.number.safeParseFloat(_P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.list._Shared.fields.DiscountAmount.id));
    _L.sMainLine = _P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.fields.MainLine.id);
    _L.sTaxLine = _P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.fields.TaxLine.id);
    _L.sItemType = _P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Item.fields.Type.id,clu.tab.FW.Item.id);
    _L.nIdTaxItem = clu.func.FW.number.safeParseInt(_P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.list._Shared.fields.TaxCode.id));
    _L.nIdTransaction = clu.func.FW.number.safeParseInt(_P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getId());

    // N.B._AR: Dato che questo field serve solo per restituire eventualmente l'ID della riga in errore (ma ad oggi solo io non lancio eccezione
    // ma visualizzo le linee in errore (nel registro IVA)) e' inutile rendere la colonna obbligatoria per tutti,
    // chi ne ha bisogno la estrae (mettendola nella SS) ma se non presente nessuna exc
    _L.sLineId = _P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.fields.LineID.id);
    if (_L.sLineId == null)
    {
      _L.sLineId = 'LineID.id Not Extracted'
    }

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName,
                                  sMsg: 'processing result #' + _L.iCountTransactionsLines
                                      + '; _L.nIdTransaction = ' + _L.nIdTransaction
                                      + '; _L.sLineId = ' + _L.sLineId
                                      + '; _L.sMainLine = ' + _L.sMainLine});

    _L.sTranType = _P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.fields.Type.id);

    // Amount normalization
    _L.nNotDiscountedAndMarkuppedAmountNet = 0;
    if (_L.nDebitAmount > 0)
    {
      _L.nNotDiscountedAndMarkuppedAmountNet = _L.nDebitAmount * -1;
    }
    if (_L.nCreditAmount > 0)
    {
      _L.nNotDiscountedAndMarkuppedAmountNet = _L.nCreditAmount;
    }
    _L.nAmountNet = _L.nNotDiscountedAndMarkuppedAmountNet - _L.nDiscountAmount;

    // N.B._AR: sExceptionCode e' una chiave utilizzata dal modulo registro IVA (e in futuro liquidazione IVA) per mostrare errore ad utente su APP client

    // scarto tute le main lines
    if (_L.sMainLine == '*')
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'current line is main line, checking what to do with it'});
      _L.sExcMessage = clu.func.FW.common.getLbl({sLbl: 'Impossibile normalizzare le linee di tipo "__X__. Dettagli dell\'eccezione: __Y__"',
                                                   sReplace_X: 'Main Line',
                                                   sReplace_Y: 'ID = ' + _L.nIdTransaction + ', debit = ' + _L.nDebitAmount + ', credit = ' + _L.nCreditAmount});
      _L.sExcCode = clu.func.FW.transaction.cnst.EXC_CODE__IMPOSSIBLE_NORMALIZE_MAINLINE_LINES;
      if (_P.bExceptionOnUnhandledLines)
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: 'current line is main line, throwing exception with message = ' + _L.sExcMessage});
        clu.func.FW.common.throwExc(_L.sExcMessage, _L.sExcCode);
      }
      else
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: 'current line is main line, adding error line with message = ' + _L.sExcMessage});
        _L.oaExceptions.push({
                                nIdTransazione: _L.nIdTransaction,
                                sExceptionMsg: _L.sExcMessage,
                                sExceptionCode: _L.sExcCode,
                                sLineId: _L.sLineId,
                                sTranType: _L.sTranType,
                                nAmountNet: _L.nAmountNet,
                                nAmountTax: _L.nTaxAmount,
                                sItemType: _L.sItemType,
                                nIdTaxCode: _L.nIdTaxItem,
                                oSearchRes_ORIGINAL: _P.oaRst_TransactionsLines[_L.iCountTransactionsLines]
                              });
      }

      if (!_P.bReturnUnhandledLines)
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: 'current line is main line, skipping it'});
        continue;
      }
    }
    //TODO 2) dont exlude taxLines
    // scarto tutte le tax lines
    if (_L.sTaxLine == clu.cnst.checkbox.checked)
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'current line is tax line, checking what to do with it'});
      _L.sExcMessage = clu.func.FW.common.getLbl({sLbl: 'Impossibile normalizzare le linee di tipo "__X__. Dettagli dell\'eccezione: __Y__"',
                                                   sReplace_X: 'Tax Line',
                                                   sReplace_Y: 'ID = ' + _L.nIdTransaction + ', debit = ' + _L.nDebitAmount + ', credit = ' + _L.nCreditAmount});
      _L.sExcCode = clu.func.FW.transaction.cnst.EXC_CODE__IMPOSSIBLE_NORMALIZE_TAXLINE_LINES;
      if (_P.bExceptionOnUnhandledLines)
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: 'current line is tax line, throwing exception with message = ' + _L.sExcMessage});
        clu.func.FW.common.throwExc(_L.sExcMessage, _L.sExcCode);
      }
      else
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: 'current line is tax line, adding error line with message = ' + _L.sExcMessage});
        _L.oaExceptions.push({
                                nIdTransazione: _L.nIdTransaction,
                                sExceptionMsg: _L.sExcMessage,
                                sExceptionCode: _L.sExcCode,
                                sLineId: _L.sLineId,
                                sTranType: _L.sTranType,
                                nAmountNet: _L.nAmountNet,
                                nAmountTax: _L.nTaxAmount,
                                sItemType: _L.sItemType,
                                nIdTaxCode: _L.nIdTaxItem,
                                oSearchRes_ORIGINAL: _P.oaRst_TransactionsLines[_L.iCountTransactionsLines]
                              });
      }

      if (!_P.bReturnUnhandledLines)
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: 'current line is main line, skipping it'});
        continue;
      }
    }

// CONTROLLO RIMOSSO PERCHE' NETSUITE CONSENTE DI REGISTRARE RIGHE CON AMOUNT ZERO (QUINDI AMOUNT CREDIT E DEBIT A ZERO) E TAX AMOUNT DIVERSO DA ZERO
    // scarto tutte le lines che non hanno mosso il valore del conto a credito o debito
//    if (_L.nDebitAmount == 0 && _L.nCreditAmount == 0)
//    {
//      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
//                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
//                                    sTitle: _L.sFunctionName,
//                                    sMsg: 'current line has both debit and credit = 0, checking what to do with it'});
//      _L.sExcMessage = clu.func.FW.common.getLbl({sLbl: 'Impossibile normalizzare le linee con debito e credito non valorizzati. Dettagli dell\'eccezione: __X__',
//                                                   sReplace_X: 'ID = ' + _L.nIdTransaction + ', debit = ' + _L.nDebitAmount + ', credit = ' + _L.nCreditAmount});
//      _L.sExcCode = clu.func.FW.transaction.cnst.EXC_CODE__IMPOSSIBLE_NORMALIZE_DEBIT_CREDIT_EACH_NOT_VALUED;
//      if (_P.bExceptionOnUnhandledLines)
//      {
//        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
//                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
//                                      sTitle: _L.sFunctionName,
//                                      sMsg: 'current line has both debit and credit = 0, throwing exception with message = ' + _L.sExcMessage});
//        clu.func.FW.common.throwExc(_L.sExcMessage, _L.sExcCode);
//      }
//      else
//      {
//        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
//                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
//                                      sTitle: _L.sFunctionName,
//                                      sMsg: 'current line has both debit and credit = 0, adding error line with message = ' + _L.sExcMessage});
//        _L.oaExceptions.push({
//                                nIdTransazione: _L.nIdTransaction,
//                                sExceptionMsg: _L.sExcMessage,
//                                sExceptionCode: _L.sExcCode,
//                                sLineId: _L.sLineId,
//                                sTranType: _L.sTranType,
//                                nAmountNet: _L.nAmountNet,
//                                nAmountTax: _L.nTaxAmount,
//                                sItemType: _L.sItemType,
//                                nIdTaxCode: _L.nIdTaxItem,
//                                oSearchRes_ORIGINAL: _P.oaRst_TransactionsLines[_L.iCountTransactionsLines]
//                              });
//      }
//
//      if (!_P.bReturnUnhandledLines)
//      {
//        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
//                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
//                                      sTitle: _L.sFunctionName,
//                                      sMsg: 'current line has both debit and credit = 0, skipping it'});
//        continue;
//      }
//    }

    if (_L.sItemType == clu.tab.FW.Item.fields.Type.values.Subtotal)
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'current line is subtotal line, checking what to do with it'});
      _L.sExcMessage = clu.func.FW.common.getLbl({sLbl: 'Impossibile normalizzare le linee di tipo "__X__. Dettagli dell\'eccezione: __Y__"',
                                                   sReplace_X: 'Subtotal',
                                                   sReplace_Y: 'ID = ' + _L.nIdTransaction + ', debit = ' + _L.nDebitAmount + ', credit = ' + _L.nCreditAmount});
      _L.sExcCode = clu.func.FW.transaction.cnst.EXC_CODE__IMPOSSIBLE_NORMALIZE_SUBTOTAL_LINES;
      if (_P.bExceptionOnUnhandledLines)
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: 'current line is subtotal line, throwing exception with message = ' + _L.sExcMessage});
        clu.func.FW.common.throwExc(_L.sExcMessage, _L.sExcCode);
      }
      else
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: 'current line is subtotal line, adding error line with message = ' + _L.sExcMessage});
        _L.oaExceptions.push({
                                nIdTransazione: _L.nIdTransaction,
                                sExceptionMsg: _L.sExcMessage,
                                sExceptionCode: _L.sExcCode,
                                sLineId: _L.sLineId,
                                sTranType: _L.sTranType,
                                nAmountNet: _L.nAmountNet,
                                nAmountTax: _L.nTaxAmount,
                                sItemType: _L.sItemType,
                                nIdTaxCode: _L.nIdTaxItem,
                                oSearchRes_ORIGINAL: _P.oaRst_TransactionsLines[_L.iCountTransactionsLines]
                              });
      }

      if (!_P.bReturnUnhandledLines)
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: 'current line is subtotal line, skipping it'});
        continue;
      }
    }

    // una line che movimenta sia debito che credito, ad oggi non e' contemplata
    // proprio per questo motivo lancio eccezione se ne trovo 1
    if ((_L.nDebitAmount != 0 && _L.nCreditAmount != 0))
    {
      clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                    sTitle: _L.sFunctionName,
                                    sMsg: 'current line has both debit and credit != 0, checking what to do with it'});
      _L.sExcMessage = clu.func.FW.common.getLbl({sLbl: 'Una transazione ha sia debito che credito valorizzati. Dettagli dell\'eccezione: __X__',
                                                   sReplace_X: 'ID = ' + _L.nIdTransaction + ', debit = ' + _L.nDebitAmount + ', credit = ' + _L.nCreditAmount});
      _L.sExcCode = clu.func.FW.transaction.cnst.EXC_CODE__IMPOSSIBLE_NORMALIZE_DEBIT_CREDIT_EACH_VALUED;
      if (_P.bExceptionOnUnhandledLines)
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: 'current line has both debit and credit != 0, throwing exception with message = ' + _L.sExcMessage});
        clu.func.FW.common.throwExc(_L.sExcMessage, _L.sExcCode);
      }
      else
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: 'current line has both debit and credit != 0, adding error line with message = ' + _L.sExcMessage});
        _L.oaExceptions.push({
                                nIdTransazione: _L.nIdTransaction,
                                sExceptionMsg: _L.sExcMessage,
                                sExceptionCode: _L.sExcCode,
                                sLineId: _L.sLineId,
                                sTranType: _L.sTranType,
                                nAmountNet: _L.nAmountNet,
                                nAmountTax: _L.nTaxAmount,
                                sItemType: _L.sItemType,
                                nIdTaxCode: _L.nIdTaxItem,
                                oSearchRes_ORIGINAL: _P.oaRst_TransactionsLines[_L.iCountTransactionsLines]
                              });
      }

      if (!_P.bReturnUnhandledLines)
      {
        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                      sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                      sTitle: _L.sFunctionName,
                                      sMsg: 'current line has both debit and credit != 0, skipping it'});
        continue;
      }
    }

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                  sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                  sTitle: _L.sFunctionName,
                                  sMsg: 'adding current line to normalized lines'});
    _L.oaNormalizedLines.push({
                                nAmountNet: _L.nAmountNet,
                                nAmountTax: _L.nTaxAmount,
                                sItemType: _L.sItemType,
                                nIdTaxCode: _L.nIdTaxItem,
                                oSearchRes_ORIGINAL: _P.oaRst_TransactionsLines[_L.iCountTransactionsLines]
                              });

  }

  _L.oRetObj = {oaNormalizedLines: _L.oaNormalizedLines, oaExceptions: _L.oaExceptions};

  clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                                sTitle: _L.sFunctionName,
                                sMsg: 'end'
                                    + '; _L.oRetObj.oaNormalizedLines.length = ' + _L.oRetObj.oaNormalizedLines.length
                                    + '; _L.oRetObj.oaExceptions.length = ' + _L.oRetObj.oaExceptions.length});

  return _L.oRetObj;

}

var shouldIRoundTransactionTaxCodeVat = function(EvaluatedAmount,TaxLineAmount,TaxLineAmount_Undeductible){

  var roundingResult = {};
  roundingResult.errorRounding = true;
  roundingResult.haveIRounded = false;
  roundingResult.RoundedAmount = EvaluatedAmount;

  var originalTaxLineAmount = TaxLineAmount;

  if (isNaN(EvaluatedAmount)){
    return roundingResult;
  }

  if (isNaN(TaxLineAmount)){
    return roundingResult;
  }

  if (typeof TaxLineAmount_Undeductible != 'undefined'){
    if (TaxLineAmount_Undeductible){
      if (isNaN(TaxLineAmount_Undeductible)){
        return roundingResult;
      }
      TaxLineAmount = TaxLineAmount - TaxLineAmount_Undeductible;
    }
  }

  var StartingAmountIsNegative = false;
  if (EvaluatedAmount < 0) {
    StartingAmountIsNegative = true;
  }

  if (StartingAmountIsNegative){
    if (TaxLineAmount > 0){
      TaxLineAmount = TaxLineAmount *-1;
      nlapiLogExecution("DEBUG","VatLines ROUNDINGS ","Resigned TaxLineAmount, it was positive but starting value was negative");
    }
  } else {
    if (TaxLineAmount < 0){
      TaxLineAmount = TaxLineAmount *-1;
      nlapiLogExecution("DEBUG","VatLines ROUNDINGS ","Resigned TaxLineAmount, it was negative but starting value was positive");
    }
  }

  var TwoDecimalTaxLineAmount = Math.round(TaxLineAmount * 100) / 100;
  var TwoDecimalEvaluatedAmount = Math.round(EvaluatedAmount * 100) / 100;

  nlapiLogExecution("DEBUG","VatLines ROUNDINGS ","TwoDecimalTaxLineAmount: " + TwoDecimalTaxLineAmount + " - TwoDecimalEvaluatedAmount: " + TwoDecimalEvaluatedAmount);

  var ValuesDifference = Math.round((TwoDecimalTaxLineAmount-TwoDecimalEvaluatedAmount)*100)/100;

  if ((ValuesDifference < 0.05 && ValuesDifference > 0) || (ValuesDifference > -0.05 && ValuesDifference < 0)){

    roundingResult.errorRounding = true;
    roundingResult.haveIRounded = true;
    roundingResult.RoundedAmount = TaxLineAmount;
    roundingResult.ValuesDifference = ValuesDifference;

    nlapiLogExecution("DEBUG","VatLines ROUNDINGS ","ROUNDED EvaluatedAmount: " + EvaluatedAmount + " - TaxLineAmount_Undeductible: " + TaxLineAmount_Undeductible + " - ValuesDifference: " + ValuesDifference + " - TaxLineAmount: " + TaxLineAmount + " - originalTaxLineAmount: " + originalTaxLineAmount);

  } else {
    roundingResult.errorRounding = false;
    roundingResult.haveIRounded = false;
    roundingResult.RoundedAmount = EvaluatedAmount;

    nlapiLogExecution("DEBUG","VatLines ROUNDINGS","NOT ROUNDED EvaluatedAmount: " + EvaluatedAmount + " - TaxLineAmount_Undeductible: " + TaxLineAmount_Undeductible + " - ValuesDifference: " + ValuesDifference + " - TaxLineAmount: " + TaxLineAmount + " - originalTaxLineAmount: " + originalTaxLineAmount);

  }

  return roundingResult;

};


//#############################################################################################################################################################################################

// -------------------------------------------------------------------------------------------------------------------
// Normalizza i dati estratti dalla tabella 'transactions' e restituisce
// un array di oggetti; ogni oggetto rappresenta una line normalizzata
//  Per farlo, viene eseguita la seguente sequenza di operazioni:
//  - Controllo delle colonne estratte obbligatorie
//      - NESSUNA JOIN -> clu.tab.FW.Transaction.list._Shared.fields.DebitAmount.id
//      - NESSUNA JOIN -> clu.tab.FW.Transaction.list._Shared.fields.CreditAmount.id
//      - NESSUNA JOIN -> clu.tab.FW.Transaction.list._Shared.fields.TaxAmount.id
//      - NESSUNA JOIN -> clu.tab.FW.Transaction.list._Shared.fields.DiscountAmount.id
//      - NESSUNA JOIN -> clu.tab.FW.Transaction.fields.MainLine.id
//      - NESSUNA JOIN -> clu.tab.FW.Transaction.fields.TaxLine.id
//      - JOIN SU clu.tab.FW.Item.id -> clu.tab.FW.Item.fields.Type.id
//  - line per line vengono controllate queste condizioni; se una di queste
//    condizioni si verifica viene lanciata eccezione, oppure la line viene esclusa
//    dai risultati restituiti se il parametro _P.bExceptionOnUnhandledLines viene
//    impostato a false:
//      - line di tipo 'mainline'
//      - line di tipo 'taxline'
//      - line con debito e credito non valorizzate
//      - line contenente un item di tipo 'subtotal'
//  - se in una line esiste una delle seguenti condizioni, viene lanciata eccezione:
//      - line con debito e credito valorizzate
//  - viene calcolato l'imponibile netto 'signed' in questo modo:
//      - se la line movimenta del credito, allora imponibile netto 'signed' = credito - sconto
//      - se la line movimenta del debito, allora imponibile netto 'signed' = debito*-1 - sconto
//  PARAMETRI oaRst_TransactionsLines: un array di nlobjSearchResult
//  RETURN object composto da:
//    .oaNormalizedLines: un array di object ognuno dei quali contenente i seguenti membri:
//                          .nAmountNet: valore imponibile netto signed (scontato (discounts)/ricaricato (markups),
//                          .nAmountTax: valore tasse signed,
//                          .sItemType: tipo di item,
//                          .nIdTaxCode: id tax code,
//                          .oSearchRes_ORIGINAL: il singolo nlobjSearchResult originale
//    .oaExceptions: un array di object ognuno dei quali contenente i seguenti membri:
//                          .nIdTransazione: id della transazione in errore
//                          .sExceptionMsg: messaggio dell'eccezione
//                          .sExceptionCode: codice dell'eccezione
//                          .sLineId: ID della linea all'interno della transazione
//                          .sTranType: tipo della transazione
//                          .nAmountNet: calcolato allo stesso modo di .oaNormalizedLines.nAmountNet
//                          .nAmountTax: calcolato allo stesso modo di .oaNormalizedLines.nAmountTax
//                          .sItemType: calcolato allo stesso modo di .oaNormalizedLines.sItemType
//                          .nIdTaxCode: calcolato allo stesso modo di .oaNormalizedLines.nIdTaxCode
//                          .oSearchRes_ORIGINAL: oggetto nlobjSearchResult originale a cui corrisponde
//                                                la linea con l'errore
// -------------------------------------------------------------------------------------------------------------------
clu.func.FW.transaction.getAndNormalizeAmountforVatRegister = function (_P) {
    var _L = {
        sFunctionName: 'clu.func.FW.transaction.getAndNormalizeAmountforVatRegister',
        oaParDescr: [{id: 'oaRst_TransactionsLines'},
            {id: 'bExceptionOnUnhandledLines', defVal: true}, // se vale true, se vengono trovati nel
            // recordset alcuni tipi di linee non gestite
            // per la normalizzazione (es: main line,
            // subtotal, ecc.), viene lanciata eccezione;
            // se vale false, le linee normalizzate vengono
            // comunque restituite,
            {id: 'bReturnUnhandledLines', defVal: false}, // se vale true, nell'array delle linee normalizzate
            // vengono restituite anche le righe con eccezione;
            // il parametro non viene considerato se
            // _P.bExceptionOnUnhandledLines vale true
            {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG}
        ]
    };
    _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
        sTitle: _L.sFunctionName,
        sMsg: 'begin'
        + '; _P.oaRst_TransactionsLines.length = ' + _P.oaRst_TransactionsLines.length
        + '; _P.bExceptionOnUnhandledLines = ' + (_P.bExceptionOnUnhandledLines?'true':'false')
        + '; _P.bReturnUnhandledLines = ' + (_P.bReturnUnhandledLines?'true':'false')});

    // CONTROLLO CHE LE COLONNE DI ESTRAZIONE OBBLIGATORIE SIANO STATE ESTRATTE
    clu.func.FW.transaction.func.checkRstMandatoryColums_ForNormalizeAmount({oaRstTransactions: _P.oaRst_TransactionsLines});

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
        sTitle: _L.sFunctionName,
        sMsg: 'going to loop on input recordset'});

    _L.oaNormalizedLines = [];
    _L.oaExceptions = [];

    for (_L.iCountTransactionsLines = 0; _L.iCountTransactionsLines < _P.oaRst_TransactionsLines.length; _L.iCountTransactionsLines++) {
        _L.nCreditAmount = clu.func.FW.number.safeParseFloat(_P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.list._Shared.fields.CreditAmount.id));
        _L.nDebitAmount = clu.func.FW.number.safeParseFloat(_P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.list._Shared.fields.DebitAmount.id));
        _L.nTaxAmount = clu.func.FW.number.safeParseFloat(_P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.list._Shared.fields.TaxAmount.id));
        _L.nDiscountAmount = clu.func.FW.number.safeParseFloat(_P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.list._Shared.fields.DiscountAmount.id));
        _L.sMainLine = _P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.fields.MainLine.id);
        _L.sTaxLine = _P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.fields.TaxLine.id);
        _L.sItemType = _P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Item.fields.Type.id, clu.tab.FW.Item.id);
        _L.nIdTaxItem = clu.func.FW.number.safeParseInt(_P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.list._Shared.fields.TaxCode.id));
        _L.nIdTransaction = clu.func.FW.number.safeParseInt(_P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getId());

        // N.B._AR: Dato che questo field serve solo per restituire eventualmente l'ID della riga in errore (ma ad oggi solo io non lancio eccezione
        // ma visualizzo le linee in errore (nel registro IVA)) e' inutile rendere la colonna obbligatoria per tutti,
        // chi ne ha bisogno la estrae (mettendola nella SS) ma se non presente nessuna exc
        _L.sLineId = _P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.fields.LineID.id);
        if (_L.sLineId == null) {
            _L.sLineId = 'LineID.id Not Extracted'
        }

        clu.func.FW.verbosedebug.log({
            sUIDCaller: _P.sVerboseDebug_UIDCaller,
            sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
            sTitle: _L.sFunctionName,
            sMsg: 'processing result #' + _L.iCountTransactionsLines
            + '; _L.nIdTransaction = ' + _L.nIdTransaction
            + '; _L.sLineId = ' + _L.sLineId
            + '; _L.sMainLine = ' + _L.sMainLine
        });

        _L.sTranType = _P.oaRst_TransactionsLines[_L.iCountTransactionsLines].getValue(clu.tab.FW.Transaction.fields.Type.id);

        // Amount normalization
        _L.nNotDiscountedAndMarkuppedAmountNet = 0;
        if (_L.nDebitAmount > 0) {
            _L.nNotDiscountedAndMarkuppedAmountNet = _L.nDebitAmount * -1;
        }
        if (_L.nCreditAmount > 0) {
            _L.nNotDiscountedAndMarkuppedAmountNet = _L.nCreditAmount;
        }
        _L.nAmountNet = _L.nNotDiscountedAndMarkuppedAmountNet - _L.nDiscountAmount;


        if (_L.sItemType == clu.tab.FW.Item.fields.Type.values.Subtotal)
        {
            clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                sTitle: _L.sFunctionName,
                sMsg: 'current line is subtotal line, checking what to do with it'});
            _L.sExcMessage = clu.func.FW.common.getLbl({sLbl: 'Impossibile normalizzare le linee di tipo "__X__. Dettagli dell\'eccezione: __Y__"',
                sReplace_X: 'Subtotal',
                sReplace_Y: 'ID = ' + _L.nIdTransaction + ', debit = ' + _L.nDebitAmount + ', credit = ' + _L.nCreditAmount});
            _L.sExcCode = clu.func.FW.transaction.cnst.EXC_CODE__IMPOSSIBLE_NORMALIZE_SUBTOTAL_LINES;
            if (_P.bExceptionOnUnhandledLines)
            {
                clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                    sTitle: _L.sFunctionName,
                    sMsg: 'current line is subtotal line, throwing exception with message = ' + _L.sExcMessage});
                clu.func.FW.common.throwExc(_L.sExcMessage, _L.sExcCode);
            }
            else
            {
                clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                    sTitle: _L.sFunctionName,
                    sMsg: 'current line is subtotal line, adding error line with message = ' + _L.sExcMessage});

                _L.oaExceptions.push({
                    nIdTransazione: _L.nIdTransaction,
                    sExceptionMsg: _L.sExcMessage,
                    sExceptionCode: _L.sExcCode,
                    sLineId: _L.sLineId,
                    sTranType: _L.sTranType,
                    nAmountNet: _L.nAmountNet,
                    nAmountTax: _L.nTaxAmount,
                    sItemType: _L.sItemType,
                    nIdTaxCode: _L.nIdTaxItem,
                    oSearchRes_ORIGINAL: _P.oaRst_TransactionsLines[_L.iCountTransactionsLines]
                });
            }

            if (!_P.bReturnUnhandledLines)
            {
                clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                    sTitle: _L.sFunctionName,
                    sMsg: 'current line is subtotal line, skipping it'});
                continue;
            }
        }

        // una line che movimenta sia debito che credito, ad oggi non e' contemplata
        // proprio per questo motivo lancio eccezione se ne trovo 1
        if ((_L.nDebitAmount != 0 && _L.nCreditAmount != 0))
        {
            clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                sTitle: _L.sFunctionName,
                sMsg: 'current line has both debit and credit != 0, checking what to do with it'});
            _L.sExcMessage = clu.func.FW.common.getLbl({sLbl: 'Una transazione ha sia debito che credito valorizzati. Dettagli dell\'eccezione: __X__',
                sReplace_X: 'ID = ' + _L.nIdTransaction + ', debit = ' + _L.nDebitAmount + ', credit = ' + _L.nCreditAmount});
            _L.sExcCode = clu.func.FW.transaction.cnst.EXC_CODE__IMPOSSIBLE_NORMALIZE_DEBIT_CREDIT_EACH_VALUED;
            if (_P.bExceptionOnUnhandledLines)
            {
                clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                    sTitle: _L.sFunctionName,
                    sMsg: 'current line has both debit and credit != 0, throwing exception with message = ' + _L.sExcMessage});
                clu.func.FW.common.throwExc(_L.sExcMessage, _L.sExcCode);
            }
            else
            {
                clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                    sTitle: _L.sFunctionName,
                    sMsg: 'current line has both debit and credit != 0, adding error line with message = ' + _L.sExcMessage});

                _L.oaExceptions.push({
                    nIdTransazione: _L.nIdTransaction,
                    sExceptionMsg: _L.sExcMessage,
                    sExceptionCode: _L.sExcCode,
                    sLineId: _L.sLineId,
                    sTranType: _L.sTranType,
                    nAmountNet: _L.nAmountNet,
                    nAmountTax: _L.nTaxAmount,
                    sItemType: _L.sItemType,
                    nIdTaxCode: _L.nIdTaxItem,
                    oSearchRes_ORIGINAL: _P.oaRst_TransactionsLines[_L.iCountTransactionsLines]
                });
            }

            if (!_P.bReturnUnhandledLines)
            {
                clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
                    sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
                    sTitle: _L.sFunctionName,
                    sMsg: 'current line has both debit and credit != 0, skipping it'});
                continue;
            }
        }

        clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
            sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
            sTitle: _L.sFunctionName,
            sMsg: 'adding current line to normalized lines'});

        _L.oaNormalizedLines.push({
            nAmountNet: _L.nAmountNet,
            nAmountTax: _L.nTaxAmount,
            sItemType: _L.sItemType,
            nIdTaxCode: _L.nIdTaxItem,
            isMainline: (_L.sMainLine == '*'),
            isVatLine: (_L.sTaxLine == clu.cnst.checkbox.checked),
            oSearchRes_ORIGINAL: _P.oaRst_TransactionsLines[_L.iCountTransactionsLines]
        });

    }

    _L.oRetObj = {oaNormalizedLines: _L.oaNormalizedLines, oaExceptions: _L.oaExceptions};

    clu.func.FW.verbosedebug.log({sUIDCaller: _P.sVerboseDebug_UIDCaller,
        sVerboseDebugLevel: clu.func.FW.verbosedebug.cnst.DEBUG_LEVEL__VERY_VERBOSE_DEBUG,
        sTitle: _L.sFunctionName,
        sMsg: 'end'
        + '; _L.oRetObj.oaNormalizedLines.length = ' + _L.oRetObj.oaNormalizedLines.length
        + '; _L.oRetObj.oaExceptions.length = ' + _L.oRetObj.oaExceptions.length});

    return _L.oRetObj;

}

addVATLinesDetailsFromNormalizedData = function(oaNormalizedLines){

  var _L = {};

  if (oaNormalizedLines){

    nlapiLogExecution("AUDIT","getVATLinesDetailsFromNormalizedData VatLines","oaNormalizedLines.length: " + oaNormalizedLines.length);

    if (oaNormalizedLines.length > 0){

      for (_L.iCount = 0; _L.iCount < oaNormalizedLines.length; _L.iCount++)
      {
        _L.oCurrentNormalizedLine = oaNormalizedLines[_L.iCount];

        var bIsETransaction = (_L.oCurrentNormalizedLine.oSearchRes_ORIGINAL.getValue(clu.tranbodyfld.IL.IsETransaction.id) == clu.cnst.checkbox.checked);
        var bIsVatMossTransaction = (_L.oCurrentNormalizedLine.oSearchRes_ORIGINAL.getValue(clu.tranbodyfld.IL.IsVatMossTransaction.id) == clu.cnst.checkbox.checked);
        var sCustomScript = _L.oCurrentNormalizedLine.oSearchRes_ORIGINAL.getValue(clu.tab.FW.Transaction.fields.CustomScript.id);
        sCustomScript = ((sCustomScript != null) ? sCustomScript.toLowerCase() : '');
        var bIsCustomGL = (_L.oCurrentNormalizedLine.oSearchRes_ORIGINAL.getValue(clu.tab.FW.Transaction.fields.CustomGL.id) == clu.cnst.checkbox.checked);
        var bIsSupplementaryTaxCalculationLine = ((bIsCustomGL) && (sCustomScript == 'supplementary tax calculation'));
        var sMemo = _L.oCurrentNormalizedLine.oSearchRes_ORIGINAL.getValue(clu.tab.FW.Transaction.fields.Memo.id);
        sMemo = ((sMemo != null) ? sMemo.toLowerCase() : '');

        var isVatLine = _L.oCurrentNormalizedLine.isVatLine;

        var idtransazione = _L.oCurrentNormalizedLine.oSearchRes_ORIGINAL.getValue(clu.tab.FW.Transaction.fields.id.id);
        var idtaxcode = _L.oCurrentNormalizedLine.nIdTaxCode;
        var undeductibleidtaxcode = 0;

        nlapiLogExecution("AUDIT","getVATLinesDetailsFromNormalizedData VatLines","sCustomScript: " + sCustomScript + " - sMemo: " + sMemo + " - undeductibleidtaxcode: " + undeductibleidtaxcode + " - bIsCustomGL: " + bIsCustomGL + " - bIsSupplementaryTaxCalculationLine: " + bIsSupplementaryTaxCalculationLine + " - idtransazione: " + idtransazione + " - idtaxcode: " + idtaxcode + " - isVatLine: " + isVatLine);

        if (isVatLine){
          //se la mappa tax code non contiene ID transazione corrente, lo crei
          if (typeof MapOfTranId_TaxCodes_VatValues[idtransazione] == 'undefined'){
            MapOfTranId_TaxCodes_VatValues[idtransazione] = {};
          }

          //se la mappa tax code transazione corrente non contiene ID tax code corrent, lo crei
          if (typeof MapOfTranId_TaxCodes_VatValues[idtransazione][idtaxcode] == 'undefined'){
            MapOfTranId_TaxCodes_VatValues[idtransazione][idtaxcode] = {};
            MapOfTranId_TaxCodes_VatValues[idtransazione][idtaxcode].totalVat = 0;
            MapOfTranId_TaxCodes_VatValues[idtransazione][idtaxcode].vatlines = [];
          }

          var VatLineObj = {};

          var UnsignedVatAmount = _L.oCurrentNormalizedLine.nAmountNet;

          if (UnsignedVatAmount < 0){
            UnsignedVatAmount = UnsignedVatAmount * -1;
          }

          VatLineObj.nAmountNet = UnsignedVatAmount;
          VatLineObj.LineSequenceNumber = _L.oCurrentNormalizedLine.oSearchRes_ORIGINAL.getValue(clu.tab.FW.Transaction.fields.LineSequenceNumber.id)

          MapOfTranId_TaxCodes_VatValues[idtransazione][idtaxcode].vatlines.push(VatLineObj);
          MapOfTranId_TaxCodes_VatValues[idtransazione][idtaxcode].totalVat += UnsignedVatAmount;
        }

        if (bIsSupplementaryTaxCalculationLine){

          var undeductibleidtaxcode = parseInt(sMemo.replace('non-deductible tax|tax code:', ''),10);

          //se la mappa tax code non contiene ID transazione corrente, lo crei
          if (typeof MapOfTranId_UndeductTaxCodes_VatValues[idtransazione] == 'undefined'){
            MapOfTranId_UndeductTaxCodes_VatValues[idtransazione] = {};
          }

          //se la mappa tax code transazione corrente non contiene ID tax code corrent, lo crei
          if (typeof MapOfTranId_UndeductTaxCodes_VatValues[idtransazione][undeductibleidtaxcode] == 'undefined'){
            MapOfTranId_UndeductTaxCodes_VatValues[idtransazione][undeductibleidtaxcode] = {};
            MapOfTranId_UndeductTaxCodes_VatValues[idtransazione][undeductibleidtaxcode].totalVat = 0;
            MapOfTranId_UndeductTaxCodes_VatValues[idtransazione][undeductibleidtaxcode].vatlines = [];
          }

          var VatLineObj = {};
          var UnsignedVatAmount = _L.oCurrentNormalizedLine.nAmountNet;

          if (UnsignedVatAmount < 0){
            UnsignedVatAmount = UnsignedVatAmount * -1;
          }

          VatLineObj.nAmountNet = UnsignedVatAmount;
          VatLineObj.LineSequenceNumber = _L.oCurrentNormalizedLine.oSearchRes_ORIGINAL.getValue(clu.tab.FW.Transaction.fields.LineSequenceNumber.id)

          MapOfTranId_UndeductTaxCodes_VatValues[idtransazione][undeductibleidtaxcode].vatlines.push(VatLineObj);
          MapOfTranId_UndeductTaxCodes_VatValues[idtransazione][undeductibleidtaxcode].totalVat += UnsignedVatAmount;
        }
      }

      nlapiLogExecution("AUDIT","VatLines MapOfTranId_TaxCodes_VatValues addVATLinesDetailsFromNormalizedData","after MapOfTranId_TaxCodes_VatValues: " + JSON.stringify(MapOfTranId_TaxCodes_VatValues));
      nlapiLogExecution("AUDIT","VatLines MapOfTranId_TaxCodes_VatValues addVATLinesDetailsFromNormalizedData","after MapOfTranId_UndeductTaxCodes_VatValues: " + JSON.stringify(MapOfTranId_UndeductTaxCodes_VatValues));
    }
  }

}
//#############################################################################################################################################################################################

// ==================================================================================================================================
// FUNZIONI PRIVATE
// ==================================================================================================================================


// -------------------------------------------------------------------------------------------------------------------
// Richiamata dalla clu.func.FW.transaction.getAndNormalizeAmount, verifica
// che le colonne di estrazione necessarie alla normalizzazione dei dati siano
// state estratte
// Parametri: oaRstTransactions: oggetto di tipo nlobjSearchResultSet
// Return: nessun ritorno, lancia eccezione se una colonna obbligatoria non e' stata estratta
// -------------------------------------------------------------------------------------------------------------------
clu.func.FW.transaction.func.checkRstMandatoryColums_ForNormalizeAmount = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oaRstTransactions'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  // CONTROLLO CHE LE COLONNE DI ESTRAZIONE OBBLIGATORIE SIANO STATE ESTRATTE
  // Dato che alcune colonne obbligatorie sono su tabelle in join, il criterio per il controllo
  // e' basato sulla concatenazione di IDJOIN _ ID COLONNA.
  // N.B: le colonne che non richiedono join sono mappate con la chiave _L.sNoJoinName

  _L.sNoJoinName = '__NO_JOIN__';

  _L.oMapMandatoryColumnsFindResults = {};
  _L.oMapMandatoryColumnsFindResults[_L.sNoJoinName + '_' + clu.tab.FW.Transaction.list._Shared.fields.DebitAmount.id] = false;
  _L.oMapMandatoryColumnsFindResults[_L.sNoJoinName + '_' + clu.tab.FW.Transaction.list._Shared.fields.CreditAmount.id] = false;
  _L.oMapMandatoryColumnsFindResults[_L.sNoJoinName + '_' + clu.tab.FW.Transaction.list._Shared.fields.TaxAmount.id] = false;
  _L.oMapMandatoryColumnsFindResults[_L.sNoJoinName + '_' + clu.tab.FW.Transaction.list._Shared.fields.DiscountAmount.id] = false;
  _L.oMapMandatoryColumnsFindResults[_L.sNoJoinName + '_' + clu.tab.FW.Transaction.fields.MainLine.id] = false;
  _L.oMapMandatoryColumnsFindResults[_L.sNoJoinName + '_' + clu.tab.FW.Transaction.fields.TaxLine.id] = false;
  _L.oMapMandatoryColumnsFindResults[clu.tab.FW.Item.id + '_' + clu.tab.FW.Item.fields.Type.id] = false;

  _L.oaColumns = [];

  if (_P.oaRstTransactions.length > 0)
  {
    _L.oaColumns = _P.oaRstTransactions[0].getAllColumns();
  }

  for (_L.iCountColums = 0; _L.iCountColums < _L.oaColumns.length; _L.iCountColums++)
  {
    _L.sColumnName = _L.oaColumns[_L.iCountColums].getName();
    _L.sJoinName = _L.oaColumns[_L.iCountColums].getJoin();

    if (_L.sJoinName == null)
    {
      _L.sJoinName = _L.sNoJoinName;
    }

    _L.sColumnJoinNameKey = _L.sJoinName + '_' + _L.sColumnName;

    if (typeof(_L.oMapMandatoryColumnsFindResults[_L.sColumnJoinNameKey]) != 'undefined')
    {
      _L.oMapMandatoryColumnsFindResults[_L.sColumnJoinNameKey] = true;
    }
  }

  // dato che _L.oaColumns viene dichiarato a [] e contiene elementi solo se esiste
  // almeno un result nel resultset, controllo le colonne obbligatorie estratte
  // solo se esiste almeno un risultato
  if (_L.oaColumns.length > 0)
  {
    for(_L.sColumnJoinNameKey in _L.oMapMandatoryColumnsFindResults)
    {
      if (!_L.oMapMandatoryColumnsFindResults[_L.sColumnJoinNameKey])
      {
        clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('Colonna obbligatoria per l\'estrazione non specificata') + ': ' + _L.sColumnJoinNameKey);
      }
    }
  }
  // FINE CONTROLLO COLONNE ESTRATTE OBBLIGATORIE
}



clu.func.FW.xmltemplate = new Object();
clu.func.FW.xmltemplate.func = new Object();

clu.func.FW.xmltemplate.cnst = new Object();
clu.func.FW.xmltemplate.cnst.DEFAULT_NAMESPACE_MAPKEY = '____default____';
// ------------------------------------------------------------
// Effettua il merge di un XML (sSourceXml) contenente indeterminati 
// markers con un hastable contenente i valori dei markers (oMapMarkersValues)
// RETURN
// - sMergedXml: contiene l'xml finale, ovvero l'xml iniziale con i markers 
//               sostituiti dal valore del marker presente in oMapMarkersValues
// ------------------------------------------------------------
clu.func.FW.xmltemplate.getMergedXml = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'sSourceXml'}, // (obbligatorio): contiene la stringa xml per la quale si desidera effettuare il merge
                            {id: 'oMapMarkersValues'}, // (obbligatorio): Hashtable cosi' composto:
                                                       // - chiave: Id del Marker
                                                       // - valore: Object contenente le seguenti proprieta':
                                                       //                    .sValue: Valore del Marker
                            {id: 'oMapMarkerset_MarkersValues'}, // (obbligatorio): Hashtable cosi' composto:
                                                                 // - chiave: Id del Markerset
                                                                 // - valore: array di elementi (che rappresentano il set di dati),
                                                                 //           ognuno dei quali e' un'hashtable cosi' composta:
                                                                 //           - chiave: Id del Marker all'interno del markerset (o colonna nel record)
                                                                 //           - valore: Valore del Marker (o valore della colonna nel record)
                            {id: 'oCallback_VerboseDebug', defVal: function(){}} // funzione di callback per il verbose debug;
                                                                                 // i parametri che vengono passati alla funzione specificata sono:
                                                                                 //     - sTitle: il titolo del messaggio di debug
                                                                                 //     - sMsg: il messaggio di debug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
                             sMsg: 'begin'});

  _L.sNamespace_Special_Tags = 'clu_fw_xmltemplate';
  // TODO_AR - estrarre alias namespace dinamicamente

  // ----------------------------------------------------
  // converto la stringa XML in un object W3C Document 
  // ----------------------------------------------------
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
                             sMsg: 'converto la stringa in un object W3C Document '});
  _L.oXmlDocument = nlapiStringToXML(_P.sSourceXml);
  
  // ----------------------------------------------------
  // estraggo tutti i nodi marker del documento
  // ----------------------------------------------------
  _L.oaXmlNodes_Marker = clu.func.FW.xmltemplate.func.getNodesViaXpath({oNodeToSearchIn: _L.oXmlDocument.documentElement,
                                                                        sXPath: '//' + _L.sNamespace_Special_Tags + ':marker',
                                                                        oCallback_VerboseDebug: _P.oCallback_VerboseDebug});
  
  // ----------------------------------------------------
  // effettuo il merge dei nodi estratti con la mappa dei markers
  // ----------------------------------------------------
  for (_L.iCount_NodesList = 0; _L.iCount_NodesList < _L.oaXmlNodes_Marker.length; _L.iCount_NodesList++)
  {
    clu.func.FW.xmltemplate.replaceMarker({oNodeMarker: _L.oaXmlNodes_Marker[_L.iCount_NodesList], 
                                           oMapMarkersValues: _P.oMapMarkersValues,  
                                           oXmlDocument: _L.oXmlDocument,  
                                           oCallback_VerboseDebug: _P.oCallback_VerboseDebug});
  }
  
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
                             sMsg: 'estraggo tutti i nodi di tipo markerSet: _L.iCount_NodesList: ' + _L.iCount_NodesList});
  // ----------------------------------------------------
  // estraggo tutti i nodi di tipo markerSet
  // ----------------------------------------------------
  _L.sNodesToSelect = '//' + _L.sNamespace_Special_Tags + ':marker_set';
  _L.oaXmlNodes_MarkerSet = clu.func.FW.xmltemplate.func.getNodesViaXpath({oNodeToSearchIn: _L.oXmlDocument.documentElement,
                                                                           sXPath: _L.sNodesToSelect,
                                                                           oCallback_VerboseDebug: _P.oCallback_VerboseDebug});
  
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
                             sMsg: 'scorro i markerset estratti'});
  // ----------------------------------------------------
  // scorro i markerset estratti
  // ----------------------------------------------------
  _L.oMapMarkerset_MarkersValues = _P.oMapMarkerset_MarkersValues;
  for(_L.iCount_Markerset = 0; _L.iCount_Markerset < _L.oaXmlNodes_MarkerSet.length; _L.iCount_Markerset++)
  {
    _L.oNode_Markerset = _L.oaXmlNodes_MarkerSet[_L.iCount_Markerset];
    
    if (_L.oNode_Markerset.hasAttribute('id'))
    {
      _L.sId_Markerset = _L.oNode_Markerset.getAttribute('id');
      if (typeof(_L.oMapMarkerset_MarkersValues[_L.sId_Markerset]) == 'undefined')
      {
        _L.oMapMarkerset_MarkersValues[_L.sId_Markerset] = new Array();
      }
      _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
                                 sMsg: 'genero una serie di cloni del markerset corrente'});
      // ----------------------------------------------------
      // genero una serie di cloni del markerset corrente,
      // tante volte quanti sono i record nel recordset
      // relativo
      // ----------------------------------------------------
      _L.oaNodes_MarkersetCloned = new Array();
      //_L.sNode_Markerset_Clone_InnerXml = clu.func.FW.xmltemplate.func.getNodeXml({oNode: _L.oNode_Markerset});
      //_P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
      //                           sMsg: 'sNode_Markerset_Clone_InnerXml: <xmp>' + _L.sNode_Markerset_Clone_InnerXml + '</xmp>'});
      _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
                                 sMsg: 'valore del markerset originale prima dell\'inizio della clonazione = ' + clu.func.FW.xmltemplate.func.getNodeXml({oNode: _L.oNode_Markerset, bOuterXml: true})});
      for (_L.iCount_Recordset = 0; _L.iCount_Recordset < _L.oMapMarkerset_MarkersValues[_L.sId_Markerset].length; _L.iCount_Recordset++)
      {
        // ----------------------------------------------------
        // clono il markerset
        // ----------------------------------------------------
        _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
                                   sMsg: 'Genero il clone numero: ' + _L.iCount_Recordset + ' per il markerset con ID: ' + _L.sId_Markerset});
                                   
        _L.oNode_Markerset_Clone = clu.func.FW.xmltemplate.func.cloneNode({oXmlDocument: _L.oXmlDocument,
                                                                           oNodeToClone: _L.oNode_Markerset,
                                                                           oCallback_VerboseDebug: _P.oCallback_VerboseDebug});
                                                                           
        _L.sIdNode_Markerset_Clone = '__' + _L.oNode_Markerset.getAttribute('id') + '__CLONE__NO__' + _L.iCount_Recordset + '__';
        
        _L.oNode_Markerset_Clone.setAttribute('id',
                                              _L.sIdNode_Markerset_Clone);
                                   
        _L.oNode_Markerset.parentNode.appendChild(_L.oNode_Markerset_Clone);
        
        _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
                                   sMsg: 'clone generato e aggiunto, di seguito l\'xml originale e quello clonato con id = ' + _L.sIdNode_Markerset_Clone});
                                   
        _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
                                   sMsg: 'originale = ' + clu.func.FW.xmltemplate.func.getNodeXml({oNode: _L.oNode_Markerset, bOuterXml: true})});
                                   
        _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
                                   sMsg: 'clonato = ' + clu.func.FW.xmltemplate.func.getNodeXml({oNode: _L.oNode_Markerset_Clone, bOuterXml: true})});
                                   
        _L.oaNodes_MarkersetCloned.push(_L.oNode_Markerset_Clone);
        
        // ----------------------------------------------------
        // estraggo tutti i nodi marker del markerset clonato
        // ----------------------------------------------------
//_L.sXPath = '//' + _L.sNamespace_Special_Tags + ':marker_set[' + _L.sNamespace_Special_Tags + ':id=\'' + _L.sIdNode_Markerset_Clone + '\']/' + _L.sNamespace_Special_Tags + ':marker_set_column';
//_L.sXPath = '//' + _L.sNamespace_Special_Tags + ':marker_set[id=\'' + _L.sIdNode_Markerset_Clone + '\']/' + _L.sNamespace_Special_Tags + ':marker_set_column';
//_L.sXPath = '//clu_fw_xmltemplate:marker_set[@id=\'SEZIONE_NAZIONALE\']';
//_L.sXPath = '//' + _L.sNamespace_Special_Tags + ':marker_set[@id=\'' + _L.sIdNode_Markerset_Clone + '\']/descendant::' + _L.sNamespace_Special_Tags + ':marker_set_column';

        _L.sXPath = '//' + _L.sNamespace_Special_Tags + ':marker_set[@id=\'' + _L.sIdNode_Markerset_Clone + '\']/descendant::' + _L.sNamespace_Special_Tags + ':marker_set_column';
        
        _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
                                   sMsg: 'Cerco i nodi marker_set_column con il seguente XPath: ' + _L.sXPath});

        _L.nMaxCharsPerLog = 3500;
        _L.sMsgLogToSplit = nlapiXMLToString(_L.oXmlDocument);
        while (_L.sMsgLogToSplit.length > 0)
        {
          _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
                                     sMsg: 'Valore del DOM prima della sostituzione dei markerset column: <xmp>' + _L.sMsgLogToSplit.substr(0, _L.nMaxCharsPerLog) + '</xmp>'});
          _L.sMsgLogToSplit = _L.sMsgLogToSplit.substr(_L.nMaxCharsPerLog);
        }
                                   
        _L.oaXmlNodes_Marker = clu.func.FW.xmltemplate.func.getNodesViaXpath({oNodeToSearchIn: _L.oXmlDocument,
                                                                              sXPath: _L.sXPath,
                                                                              oCallback_VerboseDebug: _P.oCallback_VerboseDebug});
        _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
                                   sMsg: 'Faccio il replace di marker_set_column (trovati ' + _L.oaXmlNodes_Marker.length + ' elementi da sostituire)'});
        
        // ----------------------------------------------------
        // eseguo la sostituzione dei marker_set_column nel markerset clonato
        // ----------------------------------------------------
        for (_L.iCount_NodesList = 0; _L.iCount_NodesList < _L.oaXmlNodes_Marker.length; _L.iCount_NodesList++)
        {
          clu.func.FW.xmltemplate.replaceMarker({oNodeMarker: _L.oaXmlNodes_Marker[_L.iCount_NodesList], 
                                                 oMapMarkersValues: _L.oMapMarkerset_MarkersValues[_L.sId_Markerset][_L.iCount_Recordset],  
                                                 oXmlDocument: _L.oXmlDocument,  
                                                 oCallback_VerboseDebug: _P.oCallback_VerboseDebug});
        }
      }
      
      // ----------------------------------------------------
      // elimino il nodo markerset originale
      // ----------------------------------------------------
      _L.oNode_Markerset.parentNode.removeChild(_L.oNode_Markerset);
      
      _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
                                 sMsg: 'sposto i nodi figli dei markerset clonati al livello superiore (disabilitato temporaneamente)'});
      // ----------------------------------------------------
      // sposto i nodi figli dei markerset clonati al livello
      // superiore
      // ----------------------------------------------------
      for (_L.iCount_MarkersetCloned = 0; _L.iCount_MarkersetCloned < _L.oaNodes_MarkersetCloned.length; _L.iCount_MarkersetCloned++)
      {
        _L.oaNodesToMove = new Array();
        for (_L.iCount_ChildNodes = 0; _L.iCount_ChildNodes < _L.oaNodes_MarkersetCloned[_L.iCount_MarkersetCloned].childNodes.length; _L.iCount_ChildNodes++)
        {
          _L.oaNodesToMove.push(_L.oaNodes_MarkersetCloned[_L.iCount_MarkersetCloned].childNodes.item(_L.iCount_ChildNodes));
        }
        for (_L.iCount_ChildNodes = 0; _L.iCount_ChildNodes < _L.oaNodesToMove.length; _L.iCount_ChildNodes++)
        {
          _L.oNodeToMove = _L.oaNodesToMove[_L.iCount_ChildNodes];
          _L.oaNodes_MarkersetCloned[_L.iCount_MarkersetCloned].parentNode.appendChild(_L.oNodeToMove.parentNode.removeChild(_L.oNodeToMove));
        }
        _L.oaNodes_MarkersetCloned[_L.iCount_MarkersetCloned].parentNode.removeChild(_L.oaNodes_MarkersetCloned[_L.iCount_MarkersetCloned]);
      }
    }
  }
  
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
                             sMsg: 'converto l\'oggetto documento XML in stringa'});
  // ----------------------------------------------------
  // converto l'oggetto documento XML in stringa
  // ----------------------------------------------------
  _L.sMergedXml = nlapiXMLToString(_L.oXmlDocument);
  
  _L.nMaxCharsPerLog = 3500;
  _L.sMsgLogToSplit = _L.sMergedXml;
  while (_L.sMsgLogToSplit.length > 0)
  {
    _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
                              sMsg: '_L.sMergedXml attuale: <xmp>' + _L.sMsgLogToSplit.substr(0, _L.nMaxCharsPerLog) + '</xmp>'});
    _L.sMsgLogToSplit = _L.sMsgLogToSplit.substr(_L.nMaxCharsPerLog);
  }
  
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getMergedXml',
                             sMsg: 'end'});
                             
  return _L.sMergedXml;
}

// ------------------------------------------------------------
// verifica se un nodo e' contenuto (anche non direttamente)
// all'interno di un altro nodo
// ------------------------------------------------------------
clu.func.FW.xmltemplate.func.nodeIsContainedIn = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oNodeToSearch'}, // (obbligatorio): nodo XML nel quale ricercare tramite il percorso X-path
                            {id: 'oNodeContainerToCheck'},  // (obbligatorio): contiene l'istruzione X-path tramite la quale estrarre il/i nodo/i
                            {id: 'oCallback_VerboseDebug', defVal: function(){}}); // funzione di callback per il verbose debug;
                                                                                   // i parametri che vengono passati alla funzione specificata sono:
                                                                                   //     - sTitle: il titolo del messaggio di debug
                                                                                   //     - sMsg: il messaggio di debug
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.nodeIsContainedIn',
                             sMsg: 'begin; _P.oNodeContainerToCheck = ' + _P.oNodeContainerToCheck + ', _P.oNodeContainerToCheck.nodeName = ' + _P.oNodeContainerToCheck.nodeName});
  _L.oParentNode = _P.oNodeToSearch;
  while (_L.oParentNode != null)
  {
    _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.nodeIsContainedIn',
                               sMsg: '_L.oParentNode = ' + _L.oParentNode + ', _L.oParentNode.nodeName = ' + _L.oParentNode.nodeName});
    if (_L.oParentNode == _P.oNodeContainerToCheck)
    {
      _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.nodeIsContainedIn',
                                 sMsg: 'end (nodo contenitore trovato!)'});
      return true;
    }
    _L.oParentNode = _L.oParentNode.parentNode;
  }

  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.nodeIsContainedIn',
                             sMsg: 'end (nodo contenitore NON trovato)'});
  return false;
}

// ------------------------------------------------------------
// Effettua il merge di un XML (sSourceXml) contenente indeterminati 
// markers con un hastable contenente i valori dei markers (oMapMarkersValues)
// RETURN
// oaXmlNodes_Return: array di oggetti "Nodo" del W3C Document
// ------------------------------------------------------------
clu.func.FW.xmltemplate.func.getNodesViaXpath = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oNodeToSearchIn'}, // (obbligatorio): nodo XML nel quale ricercare tramite il percorso X-path
                            {id: 'sXPath'},  // (obbligatorio): contiene l'istruzione X-path tramite la quale estrarre il/i nodo/i
                            {id: 'oCallback_VerboseDebug', defVal: function(){}}); // funzione di callback per il verbose debug;
                                                                                   // i parametri che vengono passati alla funzione specificata sono:
                                                                                   //     - sTitle: il titolo del messaggio di debug
                                                                                   //     - sMsg: il messaggio di debug
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getNodesViaXpath',
                             sMsg: 'begin'});
                             
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getNodesViaXpath',
                             sMsg: 'Estraggo i nodi'});
                             
  _L.oaXmlNodes = nlapiSelectNodes(_P.oNodeToSearchIn,
                                   _P.sXPath);
  
  _L.oaXmlNodes_Return = _L.oaXmlNodes;
  
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getNodesViaXpath',
                             sMsg: 'end'});
  
  return _L.oaXmlNodes_Return;
}

// ------------------------------------------------------------
// Effettua il merge di un nodo <marker> con un'hastable 
// contenente i valori dei markers (oMapMarkersValues)
// RETURN
// - void
// ------------------------------------------------------------
clu.func.FW.xmltemplate.replaceMarker = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oNodeMarker'}, // (obbligatorio): Array di nodi Marker da sostituire con il valore contenuto in oMapMarkersValues
                            {id: 'oMapMarkersValues'},  // (obbligatorio): PASSATO DIRETTAMENTE DALL clu.func.FW.xmltemplate.getMergedXml VEDERE RELATIVA DEFINIZIONE
                            {id: 'oXmlDocument'},  // (obbligatorio): Oggetto Xml Document nel quale sostituire i valori dei markers
                            {id: 'oCallback_VerboseDebug', defVal: function(){}}); // funzione di callback per il verbose debug;
                                                                                   // i parametri che vengono passati alla funzione specificata sono:
                                                                                   //     - sTitle: il titolo del messaggio di debug
                                                                                   //     - sMsg: il messaggio di debug
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.replaceMarker',
                             sMsg: 'begin'});
  
  // ----------------------------------------
  // verifico se il nodo corrente ha l'attributo ID,
  // in caso contrario lo sostituisco con stringa vuota
  // ----------------------------------------
  _L.sCurrentNode_valueFromMap = '';
  if (_P.oNodeMarker.hasAttribute('id'))
  {
    _L.sMarkerId = _P.oNodeMarker.getAttribute('id');
    
    // ----------------------------------------
    // estraggo il valore del marker dalla mappa di valori
    // ----------------------------------------
    
    // se il marker e' stato mappato in oMapMarkersValues
    if (clu.func.FW.array.containsKey({oMap: _P.oMapMarkersValues,
                                       oKey: _L.sMarkerId,
                                       bCompareAsString: true}))
    {
      // ----------------------------------------
      // verifico se il valore da sostituire e' diverso da null
      // in caso contrario lascio stringa vuota
      // ----------------------------------------
      _L.sMarkerValue = _P.oMapMarkersValues[_L.sMarkerId].sValue;
      if (_L.sMarkerValue != null)
      {
        _L.sCurrentNode_valueFromMap = nlapiEscapeXML(_L.sMarkerValue);
      }
    }
    else // altrimenti
    {
      // verifico se il marker ha l'attributo 'default', attributo che specifica
      // il valore di sostituzione del marker in caso non venga specificato
      if (_P.oNodeMarker.hasAttribute('default'))
      {
        // se esiste, ricavo il valore dall'attributo
        _L.sCurrentNode_valueFromMap = _P.oNodeMarker.getAttribute('default');
      }
    }
  }
  
  _P.oNodeMarker.parentNode.replaceChild(_P.oXmlDocument.createTextNode(_L.sCurrentNode_valueFromMap),
                                         _P.oNodeMarker);
  
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.replaceMarker',
                             sMsg: 'end'});
  
  return _P.oXmlDocument
}


//// ------------------------------------------------------------
//// setta l'InnerXml in un nodo (DOM), sostituendo quello precedente
//// ------------------------------------------------------------
//clu.func.FW.xmltemplate.func.setInnerXml = function (_P) {
//  var _L = new Object();
//  _L.oaParDescr = new Array({id: 'oNode'}, // (obbligatorio): nodo XML nel quale inserire l'innerXML
//                            {id: 'sInnerXml'},  // (obbligatorio): inner HTMl da settare
//                            {id: 'oXmlDocument'},  // (obbligatorio): inner HTMl da settare
//                            {id: 'oCallback_VerboseDebug', defVal: function(){}} // funzione di callback per il verbose debug;
//                                                                                 // i parametri che vengono passati alla funzione specificata sono:
//                                                                                 //     - sTitle: il titolo del messaggio di debug
//                                                                                 //     - sMsg: il messaggio di debug
//                            );
//  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
//  
//  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.setInnerXml',
//                             sMsg: 'begin'});
//  
//  //if (_P.oNode.hasChildNodes())
//  //{
//  //  while (_P.oNode.childNodes.length >= 1)
//  //  {
//  //    _P.oNode.removeChild(_P.oNode.firstChild);       
//  //  } 
//  //}
//  //
//  //if (!clu.func.FW.string.isEmptyString(_P.sInnerXml))
//  //{
//  //  _P.oNode.appendChild(_P.oXmlDocument.createTextNode(_P.sInnerXml));
//  //}
//  _P.oNode.innerHTML = _P.sInnerXml;
//  
//  _L.oHelper = _P.oXmlDocument.createElement('div');
//  _L.oHelper.innerHTML = _P.sInnerXml;
//  for (_L.iCount = 0; _L.iCount < _L.oHelper.childNodes.length; _L.iCount++)
//  {
//    _P.oNode.appendChild
//    (
//      clu.func.FW.xmltemplate.func.cloneNode
//      ({
//        oXmlDocument: _P.oXmlDocument,
//        oNodeToClone: _L.oHelper.childNodes.item(_L.iCount),
//        oNodeToAppendCloneTo: ,
//        oCallback_VerboseDebug: _P.oCallback_VerboseDebug
//      })
//    );
//  }
//  _P.oXmlDocument.documentElement.removeChild(_L.oHelper);
//  
//  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.setInnerXml',
//                             sMsg: 'end'});
//}

// --------------------------------------
// restituisce l'inner XMl di un nodo;
// se _P.bOuterXml vale true, viene restituito
// anche l'XML del nodo di partenza
// --------------------------------------
clu.func.FW.xmltemplate.func.getNodeXml = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oNode'}, // xml DOM node
                            {id: 'bOuterXml', defVal: false}, // se impostato a true, viene restituito anche
                                                              // l'xml del nodo passato come parametro
                            {id: 'oCallback_VerboseDebug', defVal: function(){}} // funzione di callback per il verbose debug;
                                                                                 // i parametri che vengono passati alla funzione specificata sono:
                                                                                 //     - sTitle: il titolo del messaggio di debug
                                                                                 //     - sMsg: il messaggio di debug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getNodeXml',
                             sMsg: 'begin'});
  
  _L.sRetStr = '';
  switch (_P.oNode.nodeType)
  {
    case 1:
      // =====================================================================
      // nodo di tipo TAG
      // =====================================================================
      
      // --------------------------------------
      // tag di apertura
      // --------------------------------------
      if (_P.bOuterXml)
      {
        _L.sRetStr += '<';
        _L.sRetStr += _P.oNode.nodeName;
        if(_P.oNode.hasAttributes())
        {            
          _L.oAttsList = _P.oNode.attributes;
          for(_L.iCount = 0 ;_L.iCount < _L.oAttsList.length; _L.iCount++)
          {
            _L.oAtt = _L.oAttsList.item(_L.iCount);    
            _L.sRetStr += ' ' + _L.oAtt.nodeName + '="' + _L.oAtt.nodeValue + '"';
          }            
        }        
        _L.sRetStr += '>';            
      }
      
      // --------------------------------------
      // XML nodi figli
      // --------------------------------------
      if(_P.oNode.hasChildNodes())
      {
        for(_L.iCount = 0; _L.iCount < _P.oNode.childNodes.length; _L.iCount++)
        {
          _L.sRetStr += clu.func.FW.xmltemplate.func.getNodeXml({oNode: _P.oNode.childNodes.item(_L.iCount),
                                                                 bOuterXml: true});
        }            
      }
      
      // --------------------------------------
      // tag di chiusura
      // --------------------------------------
      if (_P.bOuterXml)
      {
        _L.sRetStr += '</' + _P.oNode.nodeName + '>';
      }
      break;

    case 3:
      // =====================================================================
      // nodo di tipo TESTO
      // =====================================================================
      _L.sRetStr += nlapiEscapeXML(_P.oNode.nodeValue);
      break;
    
    default:
      // =====================================================================
      // altro tipo di nodo (non gestito)
      // =====================================================================
      break;
  }
  
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getNodeXml',
                             sMsg: 'end'});

  return _L.sRetStr;
}

// --------------------------------------
// clona un nodo in un documento XML; la clonazione comprende anche tutti gli attributi 
// del nodo e gestisce i namespace di ogni singolo nodo / attributo;
// il nodo clonato comprende anche tutti i figli del nodo
// --------------------------------------
clu.func.FW.xmltemplate.func.cloneNode = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oXmlDocument'}, // xml DOM document
                            {id: 'oNodeToClone'}, // xml DOM node da clonare
                            {id: 'oNodeToAppendCloneTo', defVal: null}, // xml DOM node a cui "appendere" il nodo clonato
                            {id: 'oCallback_VerboseDebug', defVal: function(){}} // funzione di callback per il verbose debug;
                                                                                 // i parametri che vengono passati alla funzione specificata sono:
                                                                                 //     - sTitle: il titolo del messaggio di debug
                                                                                 //     - sMsg: il messaggio di debug
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                             sMsg: 'begin; switch di _P.oNodeToClone.nodeType: ' + _P.oNodeToClone.nodeType});
  
  _L.oNSAliasMap = clu.func.FW.xmltemplate.func.getDomNameSpaces({oXmlDocument: _P.oXmlDocument,
                                                                  oCallback_VerboseDebug: _P.oCallback_VerboseDebug});
  
  switch (_P.oNodeToClone.nodeType)
  {
    case 1:
      // =====================================================================
      // nodo di tipo TAG
      // =====================================================================
      // --------------------------------------
      // tag "contenitore" del nodo corrente (+ attributi)
      // --------------------------------------
      _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                 sMsg: 'Creo un nuovo elemento clone copiando il tipo di nodo di origine con nodeName: ' + _P.oNodeToClone.nodeName});

      _L.sElementNode_NameSpace = '';
      _L.sElementNodeName = '';
      // --------------------------
      // verifico se l'elemento fa parte di un namespace
      // --------------------------
      if (_P.oNodeToClone.nodeName.lastIndexOf(':') >= 0)
      {
        // --------------------------
        // l'elemento fa parte di un namespace, ricavo il suo valore
        // e il nuovo valore per il name
        // --------------------------
        _L.sElementNode_NameSpace = _L.oNSAliasMap[_L.sElementNode_NameSpace];
        _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                   sMsg: 'l\'elemento contiene un namespace'});
                                     
        _L.sElementNodeName = _P.oNodeToClone.nodeName.substring(_P.oNodeToClone.nodeName.lastIndexOf(':')+1,_P.oNodeToClone.nodeName.length);
        _L.sElementNode_NameSpace = _P.oNodeToClone.nodeName.substring(0,_P.oNodeToClone.nodeName.lastIndexOf(':'));
        
        _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                   sMsg: 'Valori ricavati PRIMA di utilizzo mappa namespaces: sElementNodeName: ' + _L.sElementNodeName + ' - _L.sElementNode_NameSpace: ' + _L.sElementNode_NameSpace});
        
        if (clu.func.FW.array.containsKey({oMap: _L.oNSAliasMap, oKey: _L.sElementNode_NameSpace, bCompareAsString: true}))
        {
          _L.sElementNode_NameSpace = _L.oNSAliasMap[_L.sElementNode_NameSpace];
          _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                     sMsg: 'la mappa dei namespaces contiene il namespace estratto dall\' elemento da creare'});
        }
        else
        {
          if (clu.func.FW.array.containsKey({oMap: _L.oNSAliasMap, oKey: clu.func.FW.xmltemplate.cnst.DEFAULT_NAMESPACE_MAPKEY, bCompareAsString: true}))
          {
            _L.sElementNode_NameSpace = _L.oNSAliasMap[clu.func.FW.xmltemplate.cnst.DEFAULT_NAMESPACE_MAPKEY];
            _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                       sMsg: 'la mappa dei namespaces non contiene il namespace estratto setto il namespace di default'});
          }
        }
        _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                   sMsg: 'Valori ricavati DOPO utilizzo mappa namespaces: sElementNodeName: ' + _L.sElementNodeName + ' - _L.sElementNode_NameSpace: ' + _L.sElementNode_NameSpace});
      }
      else
      {
        if (clu.func.FW.array.containsKey({oMap: _L.oNSAliasMap, oKey: clu.func.FW.xmltemplate.cnst.DEFAULT_NAMESPACE_MAPKEY, bCompareAsString: true}))
          {
            _L.sElementNode_NameSpace = _L.oNSAliasMap[clu.func.FW.xmltemplate.cnst.DEFAULT_NAMESPACE_MAPKEY];
            _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                       sMsg: 'questo elemento non ha un namespace, setto quello di default del documento (' + _L.sElementNode_NameSpace + ')'});
          }
      }
      
      // --------------------------
      // se ho trovato un namespace, allora creo il nuovo elemento con il namespace
      // --------------------------
      if (_L.sElementNode_NameSpace != '')
      {
        _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                   sMsg: 'Creo elemento tramite createElementNS (con namespace)'});
                                   
        try
        {
          _L.oNode_NewlyCloned = _P.oXmlDocument.createElementNS(_L.sElementNode_NameSpace,_P.oNodeToClone.nodeName);
        }
        catch(err) {
          _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                     sMsg: 'Impossibile settare questo namespace, creo elemento con (createElement) senza namespace'});
          _L.oNode_NewlyCloned = _P.oXmlDocument.createElement(_P.oNodeToClone.nodeName);
        }
        
      }
      else
      {
        _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                   sMsg: 'Creo elemento tramite createElement (senza namespace)'});
        _L.oNode_NewlyCloned = _P.oXmlDocument.createElement(_P.oNodeToClone.nodeName);
      }
      
      if(_P.oNodeToClone.hasAttributes())
      {
        _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                   sMsg: 'Il nodo di origine ha degli attributi che devono essere settati anche al clone: ' + _P.oNodeToClone.nodeName});
                                   
        _L.oAttsList = _P.oNodeToClone.attributes;
        for(_L.iCount = 0 ;_L.iCount < _L.oAttsList.length; _L.iCount++)
        {
          _L.oAtt = _L.oAttsList.item(_L.iCount);
          
          _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                     sMsg: 'Processo l\'attributo: ' + _L.oAtt.nodeName +  ' e lo assegno all\'elemento clone'});
          
          _L.sAttNodeName = '';
          _L.sNode_NewlyCloned_NameSpace = '';
          
          // --------------------------
          // verifico se l'attributo fa parte di un namespace
          // --------------------------
          if (_L.oAtt.nodeName.lastIndexOf(':') >= 0)
          {
            _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                       sMsg: 'l\'attributo contiene un namespace'});
            // --------------------------
            // l'attributo fa parte di un namespace, ricavo il suo valore
            // e il nuovo valore per il name
            // --------------------------
            _L.sAttNodeName = _L.oAtt.nodeName.substring(_L.oAtt.nodeName.lastIndexOf(':')+1,_L.oAtt.nodeName.length);
            _L.sNode_NewlyCloned_NameSpace = _L.oAtt.nodeName.substring(0,_L.oAtt.nodeName.lastIndexOf(':'));
            
            _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                       sMsg: 'Valori ricavati PRIMA di utilizzo mappa namespaces: sAttNodeName: ' + _L.sAttNodeName + ' - _L.sNode_NewlyCloned_NameSpace: ' + _L.sNode_NewlyCloned_NameSpace});
            
            if (clu.func.FW.array.containsKey({oMap: _L.oNSAliasMap, oKey: _L.sNode_NewlyCloned_NameSpace, bCompareAsString: true}))
            {
              _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                         sMsg: 'la mappa dei namespaces contiene il namespace estratto dall\' elemento da creare'});
              _L.sNode_NewlyCloned_NameSpace = _L.oNSAliasMap[_L.sNode_NewlyCloned_NameSpace];
            }
            else
            {
              if (clu.func.FW.array.containsKey({oMap: _L.oNSAliasMap, oKey: clu.func.FW.xmltemplate.cnst.DEFAULT_NAMESPACE_MAPKEY, bCompareAsString: true}))
              {
                _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                           sMsg: 'la mappa dei namespaces contiene il namespace estratto dall\' elemento da creare'});
                _L.sNode_NewlyCloned_NameSpace = _L.oNSAliasMap[clu.func.FW.xmltemplate.cnst.DEFAULT_NAMESPACE_MAPKEY];
              }
            }
            
            _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                       sMsg: 'Valori ricavati DOPO utilizzo mappa namespaces: sAttNodeName: ' + _L.sAttNodeName + ' - _L.sNode_NewlyCloned_NameSpace: ' + _L.sNode_NewlyCloned_NameSpace});
          }
          else
          {
            if (clu.func.FW.array.containsKey({oMap: _L.oNSAliasMap, oKey: clu.func.FW.xmltemplate.cnst.DEFAULT_NAMESPACE_MAPKEY, bCompareAsString: true}))
              {
                _L.sNode_NewlyCloned_NameSpace = _L.oNSAliasMap[clu.func.FW.xmltemplate.cnst.DEFAULT_NAMESPACE_MAPKEY];
                _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                           sMsg: 'questo attributo non ha un namespace, setto quello di default del documento (' + _L.sNode_NewlyCloned_NameSpace + ')'});
              }
          }
          
          // --------------------------
          // se ho trovato un namespace, allora creo il nuovo attributo con il namespace
          // --------------------------
          if (_L.sNode_NewlyCloned_NameSpace != '')
          {
            _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                       sMsg: 'Setto attributo tramite setAttributeNS (con namespace)'});
                                       
                                       
            try
            {
              _L.oNode_NewlyCloned.setAttributeNS(_L.sNode_NewlyCloned_NameSpace, _L.oAtt.nodeName, _L.oAtt.nodeValue);
            }
            catch(err) {
              _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                         sMsg: 'Impossibile settare questo namespace, creo attributo con (setAttribute) senza namespace'});
              _L.oNode_NewlyCloned.setAttribute(_L.oAtt.nodeName, _L.oAtt.nodeValue);
            }
            
          }
          else
          {
            _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                       sMsg: 'Setto attributo tramite setAttribute (senza namespace)'});
            _L.oNode_NewlyCloned.setAttribute(_L.oAtt.nodeName, _L.oAtt.nodeValue);
          }
          
        }
      }
      if (_P.oNodeToAppendCloneTo != null)
      {
        _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                   sMsg: 'aggiunta del attributo clonato al nodo padre'});
        _P.oNodeToAppendCloneTo.appendChild(_L.oNode_NewlyCloned);
      }
      

      // --------------------------------------
      // scorro e clono nodi figli
      // --------------------------------------
      if(_P.oNodeToClone.hasChildNodes())
      {
        
        _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                   sMsg: 'il nodo ha dei figli scorro i nodi figli del nodo di tipo elemento'})
                                   
        for(_L.iCount = 0; _L.iCount < _P.oNodeToClone.childNodes.length; _L.iCount++)
        {
          clu.func.FW.xmltemplate.func.cloneNode({oXmlDocument: _P.oXmlDocument,
                                                  oNodeToClone: _P.oNodeToClone.childNodes.item(_L.iCount),
                                                  oNodeToAppendCloneTo: _L.oNode_NewlyCloned,
                                                  oCallback_VerboseDebug: _P.oCallback_VerboseDebug});
        }            
      }
      break;

    case 3:
      // =====================================================================
      // nodo di tipo TESTO
      // =====================================================================
      _L.oNode_NewlyCloned = _P.oXmlDocument.createTextNode(_P.oNodeToClone.nodeValue);
      
      if (_P.oNodeToAppendCloneTo != null)
      {
        _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                                   sMsg: 'aggiunta del nodo clonato (di tipo testo) al nodo padre'});
        _P.oNodeToAppendCloneTo.appendChild(_L.oNode_NewlyCloned);
      }
      break;
    
    default:
      // =====================================================================
      // altro tipo di nodo (non gestito)
      // =====================================================================
      clu.func.FW.common.throwExc('cloneNode - unhandled node type (' + _P.oNodeToClone.nodeType + ')');
      break;
  }
  
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.cloneNode',
                             sMsg: 'end'});
  
  return _L.oNode_NewlyCloned;
}

// ------------------------------------------------------------
// Recupera tutte le definizioni di namespace dal nodo root e ne crea una mappa
// Non memorizza i valori in una variabile globale ma la ricalcola ogni qualvolta
// ne sia richiesto l'utilizzo, per tener conto di eventuali modifiche al documento
// iniziale
// RETURN
// oNSAliasMap: hastable cosi' composto:
//        - chiave: nome dell'alias
//        - valore: valore dell'alias
// il namespace di default del DOM si trova sempre in chiave = clu.func.FW.xmltemplate.cnst.DEFAULT_NAMESPACE_MAPKEY
// ------------------------------------------------------------
clu.func.FW.xmltemplate.func.getDomNameSpaces = function (_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'oXmlDocument'},  // (obbligatorio): Oggetto Xml Document nel quale sostituire i valori dei markers
                            {id: 'oCallback_VerboseDebug', defVal: function(){}}); // funzione di callback per il verbose debug;
                                                                                   // i parametri che vengono passati alla funzione specificata sono:
                                                                                   //     - sTitle: il titolo del messaggio di debug
                                                                                   //     - sMsg: il messaggio di debug
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getDomNamespaces',
                             sMsg: 'begin'});
                             
  _L.oNode = _P.oXmlDocument.documentElement;
  _L.oNSAliasMap = new Array();
    
  if(_L.oNode.hasAttributes())
  {            
    _L.oAttsList = _L.oNode.attributes;
    for(_L.iCount = 0;_L.iCount < _L.oAttsList.length; _L.iCount++)
    {
      _L.oAtt = _L.oAttsList.item(_L.iCount);

      _L.sNSUrl = '';

      if (_L.oAtt.nodeName == 'xmlns')
      {
        _L.sNSUrl = _L.oAtt.nodeValue;
        _L.sNSAliasKey = clu.func.FW.xmltemplate.cnst.DEFAULT_NAMESPACE_MAPKEY;
      }
      else if (_L.oAtt.nodeName.indexOf('xmlns:') == 0)
      {
        _L.sNSUrl = _L.oAtt.nodeValue;
        _L.sNSAliasKey = _L.oAtt.nodeName.replace('xmlns:', '');
      }
      
      if (_L.sNSUrl != '')
      {
        _L.oNSAliasMap[_L.sNSAliasKey] = _L.sNSUrl;
      }
    }
  }
  
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getDomNamespaces',
                             sMsg: 'Mappa dei namespaces creata correttamente'});
  
  _P.oCallback_VerboseDebug({sTitle: 'xmltemplate.getDomNamespaces',
                             sMsg: 'end'});
  
  return _L.oNSAliasMap;
}


// ------------------------
// DEFINIZIONE TABELLA
// ------------------------

clu.tab.IL.VATRegister = {};
clu.tab.IL.VATRegister.id = 'customrecord_clu_il20';
// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.IL.VATRegister.fields = {};
clu.tab.IL.VATRegister.fields.id = {};
clu.tab.IL.VATRegister.fields.id.id = 'internalid';
clu.tab.IL.VATRegister.fields.name = {};
clu.tab.IL.VATRegister.fields.name.id = 'name';
clu.tab.IL.VATRegister.fields.Inactive = {};
clu.tab.IL.VATRegister.fields.Inactive.id = 'isinactive';
clu.tab.IL.VATRegister.fields.Year = {};
clu.tab.IL.VATRegister.fields.Year.id = 'custrecord_clu_il20_1';
clu.tab.IL.VATRegister.fields.SerializedObject = {};
clu.tab.IL.VATRegister.fields.SerializedObject.id = 'custrecord_clu_il20_2';
clu.tab.IL.VATRegister.fields.Subsidiary = {};
clu.tab.IL.VATRegister.fields.Subsidiary.id = 'custrecord_clu_il20_3';
clu.tab.IL.VATRegister.fields.TotalPages = {};
clu.tab.IL.VATRegister.fields.TotalPages.id = 'custrecord_clu_il20_4';
/***
 * @type {{id: string, values: {Creating:string, OnHold: string, Printing: string, PrintedOK: string, PrintedError: string, Deleting: string, DeletedError:string}}}
 */
clu.tab.IL.VATRegister.fields.Status = {};
clu.tab.IL.VATRegister.fields.Status.id = 'custrecord_clu_il20_5'; 
clu.tab.IL.VATRegister.fields.ScheduledTask = {};
clu.tab.IL.VATRegister.fields.ScheduledTask.id = 'custrecord_clu_il20_6';
clu.tab.IL.VATRegister.fields.ScheduledTaskTime = {};
clu.tab.IL.VATRegister.fields.ScheduledTaskTime.id = 'custrecord_clu_il20_7';
clu.tab.IL.VATRegister.fields.StartMonth = {};
clu.tab.IL.VATRegister.fields.StartMonth.id = 'custrecord_clu_il20_8';
clu.tab.IL.VATRegister.fields.EndMonth = {};
clu.tab.IL.VATRegister.fields.EndMonth.id = 'custrecord_clu_il20_9';
clu.tab.IL.VATRegister.fields.Notes = {};
clu.tab.IL.VATRegister.fields.Notes.id = 'custrecord_clu_il20_10';
/***
 * @type {{id: string, values: {Official:string, UnOfficial: string, Temporary: string}}}
 */
clu.tab.IL.VATRegister.fields.Type = {};
clu.tab.IL.VATRegister.fields.Type.id = 'custrecord_clu_il20_11';

// ------------------------
// VALORI POSSIBILI PER I CAMPI
// ------------------------

clu.tab.IL.VATRegister.fields.Status.values = {}
clu.tab.IL.VATRegister.fields.Status.values.Creating = 'CLU_IL_VATREGSTATUS__CREATING';
clu.tab.IL.VATRegister.fields.Status.values.OnHold = 'CLU_IL_VATREGSTATUS__ON_HOLD';
clu.tab.IL.VATRegister.fields.Status.values.Printing = 'CLU_IL_VATREGSTATUS__PRINTING';
clu.tab.IL.VATRegister.fields.Status.values.PrintedOK = 'CLU_IL_VATREGSTATUS__PRINTED_OK';
clu.tab.IL.VATRegister.fields.Status.values.PrintedError = 'CLU_IL_VATREGSTATUS__PRINTED_ERROR';
clu.tab.IL.VATRegister.fields.Status.values.Deleting = 'CLU_IL_VATREGSTATUS__DELETING';
clu.tab.IL.VATRegister.fields.Status.values.DeletedError = 'CLU_IL_VATREGSTATUS__DELETED_ERROR';

clu.tab.IL.VATRegister.fields.Type.values = {};
clu.tab.IL.VATRegister.fields.Type.values.Official = 'CLU_IL_VATREGTYPE_OFFICIAL';
clu.tab.IL.VATRegister.fields.Type.values.UnOfficial = 'CLU_IL_VATREGTYPE_UNOFFICIAL';
clu.tab.IL.VATRegister.fields.Type.values.Temporary = 'CLU_IL_VATREGTYPE_TEMPORARY';

// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.IL.VATRegister.proxy={};
/***
 * estrae tutti i record con i parametri specificati
 * @param _P
 * @type {{saIdColonneEstrazione: string[], sSavedSearchId: string, nIdRecord:numeric}}
 * @returns {nlobjSearchResult[]}
 */
clu.tab.IL.VATRegister.proxy.getRecord = function(_P) {
    var _L = {
        oaParDescr : [{id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.IL.VATRegister.fields})},
                    {id: 'sSavedSearchId', defVal: null},
                    {id: 'nIdRecord', defVal: null}]
    };
    _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

    return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.IL.VATRegister.id,
                                            oMapFiltersColumns: {nIdRecord: clu.tab.IL.VATRegister.fields.id.id},
                                            oMapFiltersValues: _P,
                                            sSavedSearchId: _P.sSavedSearchId,
                                            saIdColonneEstrazione: _P.saIdColonneEstrazione});
}

/**
 * Return a record with Id = nIdRecord
 * @param _P
 * @type {{nIdRecord:numeric}}
 * @returns {nlobjRecord} NetSuite record object
 */
clu.tab.IL.VATRegister.proxy.loadRecord = function(_P) {
    var _L = {
        oaParDescr : [ {id: 'nIdRecord'}]
    };
    _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  /** @type nlobjRecord */
    _L.oRecord = nlapiLoadRecord(clu.tab.IL.VATRegister.id,_P.nIdRecord)

    return _L.oRecord;
}



// ------------------------
// DEFINIZIONE TABELLA
// ------------------------
clu.tab.IL.VATSettlement = {};
clu.tab.IL.VATSettlement.id = 'customrecord_clu_il15';

// ------------------------
// CAMPI TABELLA
// ------------------------
clu.tab.IL.VATSettlement.fields = {};
clu.tab.IL.VATSettlement.fields.id = {};
clu.tab.IL.VATSettlement.fields.id.id = 'internalid';
clu.tab.IL.VATSettlement.fields.name = {};
clu.tab.IL.VATSettlement.fields.name.id = 'name';
clu.tab.IL.VATSettlement.fields.Inactive = {};
clu.tab.IL.VATSettlement.fields.Inactive.id = 'isinactive';
clu.tab.IL.VATSettlement.fields.TaxPeriod = {};
clu.tab.IL.VATSettlement.fields.TaxPeriod.id = 'custrecord_clu_il15_1';
clu.tab.IL.VATSettlement.fields.Status = {};
clu.tab.IL.VATSettlement.fields.Status.id = 'custrecord_clu_il15_2';
clu.tab.IL.VATSettlement.fields.StatusName = {};
clu.tab.IL.VATSettlement.fields.StatusName.id = 'custrecord_clu_il15_3';
clu.tab.IL.VATSettlement.fields.Subsidiary = {};
clu.tab.IL.VATSettlement.fields.Subsidiary.id = 'custrecord_clu_il15_4';
clu.tab.IL.VATSettlement.fields.DateUTC = {};
clu.tab.IL.VATSettlement.fields.DateUTC.id = 'custrecord_clu_il15_5';
clu.tab.IL.VATSettlement.fields.SerializedData = {};
clu.tab.IL.VATSettlement.fields.SerializedData.id = 'custrecord_clu_il15_6';
clu.tab.IL.VATSettlement.fields.PdfDocument = {};
clu.tab.IL.VATSettlement.fields.PdfDocument.id = 'custrecord_clu_il15_7';
clu.tab.IL.VATSettlement.fields.ExcelDocument = {};
clu.tab.IL.VATSettlement.fields.ExcelDocument.id = 'custrecord_clu_il15_8';
clu.tab.IL.VATSettlement.fields.DefinitiveHTMLDocument = {};
clu.tab.IL.VATSettlement.fields.DefinitiveHTMLDocument.id = 'custrecord_clu_il15_9';
clu.tab.IL.VATSettlement.fields.Operation = {};
clu.tab.IL.VATSettlement.fields.Operation.id = 'custrecord_clu_il15_10';
clu.tab.IL.VATSettlement.fields.OperationName = {};
clu.tab.IL.VATSettlement.fields.OperationName.id = 'custrecord_clu_il15_11';
clu.tab.IL.VATSettlement.fields.ScheduledTask = {};
clu.tab.IL.VATSettlement.fields.ScheduledTask.id = 'custrecord_clu_il15_12';
clu.tab.IL.VATSettlement.fields.ScheduledTaskTime = {};
clu.tab.IL.VATSettlement.fields.ScheduledTaskTime.id = 'custrecord_clu_il15_13';
clu.tab.IL.VATSettlement.fields.LogMessage = {};
clu.tab.IL.VATSettlement.fields.LogMessage.id = 'custrecord_clu_il15_14';
clu.tab.IL.VATSettlement.fields.HTMLTemplate = {};
clu.tab.IL.VATSettlement.fields.HTMLTemplate.id = 'custrecord_clu_il15_15';
clu.tab.IL.VATSettlement.fields.PdfTemplate = {};
clu.tab.IL.VATSettlement.fields.PdfTemplate.id = 'custrecord_clu_il15_16';
clu.tab.IL.VATSettlement.fields.ExcelTemplate = {};
clu.tab.IL.VATSettlement.fields.ExcelTemplate.id = 'custrecord_clu_il15_17';
// ------------------------
// VALORI POSSIBILI PER I CAMPI
// ------------------------
clu.tab.IL.VATSettlement.fields.Status.texts = {};
clu.tab.IL.VATSettlement.fields.Status.texts.Definitive = 'CLU_IL_VATSETTLEMENT_STATUS__DEFINITIVE';
clu.tab.IL.VATSettlement.fields.Status.texts.Provisional = 'CLU_IL_VATSETTLEMENT_STATUS__PROVISIONAL';
clu.tab.IL.VATSettlement.fields.Status.texts.Reopened = 'CLU_IL_VATSETTLEMENT_STATUS__REOPENED';
clu.tab.IL.VATSettlement.fields.Status.texts.Revised = 'CLU_IL_VATSETTLEMENT_STATUS__REVISED';
clu.tab.IL.VATSettlement.fields.Status.texts.WorkInProgress = 'CLU_IL_VATSETTLEMENT_STATUS__WORK_IN_PROGRESS';
clu.tab.IL.VATSettlement.fields.Status.texts.ExtractDataWait = 'CLU_IL_VATSETTLEMENT_STATUS__EXTRACT_DATA_WAIT';
clu.tab.IL.VATSettlement.fields.Status.texts.ExtractDataInProgress = 'CLU_IL_VATSETTLEMENT_STATUS__EXTRACT_DATA_IN_PROGRESS';
clu.tab.IL.VATSettlement.fields.Status.texts.ExtractDataComplete = 'CLU_IL_VATSETTLEMENT_STATUS__EXTRACT_DATA_COMPLETE';
clu.tab.IL.VATSettlement.fields.Status.texts.ExtractDataError = 'CLU_IL_VATSETTLEMENT_STATUS__EXTRACT_DATA_ERROR';
clu.tab.IL.VATSettlement.fields.Operation.texts = {};
clu.tab.IL.VATSettlement.fields.Operation.texts.CalculateProvisional = 'CLU_IL_VATSETTLEMENT_OPERATION__CALCULATE_PROVISIONAL';
clu.tab.IL.VATSettlement.fields.Operation.texts.CalculateDefinitive = 'CLU_IL_VATSETTLEMENT_OPERATION__CALCULATE_DEFINITIVE';

// ------------------------
// FUNZIONI PER ACCESSO AI DATI
// ------------------------
clu.tab.IL.VATSettlement.proxy = {};
// estrae tutti i record con i parametri specificati
clu.tab.IL.VATSettlement.proxy.getRecord = function(_P) {
  var _L = {};
  _L.oaParDescr = new Array({id: 'saIdColonneEstrazione', defVal: clu.func.FW.common.getAllColsIdFromTabStruct({oTabStruct: clu.tab.IL.VATSettlement.fields})},
                            {id: 'nIdRecord', defVal: null},
                            {id: 'nIdTaxPeriod', defVal: null},
                            {id: 'nIdSubsidiary', defVal: null},
                            {id: 'bEstraiAncheInactive', defVal: false},
                            {id: 'sSavedSearchId', defVal: null});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  return clu.func.FW.record.getRawRecords({sIdTabella: clu.tab.IL.VATSettlement.id,
                                           oMapFiltersColumns: {nIdRecord: clu.tab.IL.VATSettlement.fields.id.id,
                                                                nIdTaxPeriod: clu.tab.IL.VATSettlement.fields.TaxPeriod.id,
                                                                nIdSubsidiary: clu.tab.IL.VATSettlement.fields.Subsidiary.id},
                                           oMapFiltersValues: _P,
                                           saIdColonneEstrazione: _P.saIdColonneEstrazione,
                                           sSavedSearchId: _P.sSavedSearchId,
                                           bEstraiAncheInactive: _P.bEstraiAncheInactive});
}

// crea un nuovo record con i parametri specificati
// restituisce l'id del record creato
clu.tab.IL.VATSettlement.proxy.newRecord = function(_P) {
  var _L = {};
  _L.oaParDescr = new Array({id: 'sName', defVal: null},
                            {id: 'nIdTaxPeriod', defVal: null},
                            {id: 'nIdStatus', defVal: null},
                            {id: 'sStatus_TextValue', defVal: null},
                            {id: 'nIdSubsidiary', defVal: null},
                            {id: 'sDateUTC', defVal: null},
                            {id: 'sSerializedData', defVal: null},
                            {id: 'nIdPdfDocument', defVal: null},
                            {id: 'nIdExcelDocument', defVal: null},
                            {id: 'sOperation_TextValue', defVal: null},
                            {id: 'bIgnoreMandatoryFields', defVal: false}
                            );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  return clu.func.FW.record.newRecord({sIdTabella: clu.tab.IL.VATSettlement.id,
                                       oMapParamsColumns: {sName: clu.tab.IL.VATSettlement.fields.name.id,
                                                           nIdTaxPeriod: clu.tab.IL.VATSettlement.fields.TaxPeriod.id,
                                                           nIdStatus: clu.tab.IL.VATSettlement.fields.Status.id,
                                                           sStatus_TextValue: clu.tab.IL.VATSettlement.fields.Status.id,
                                                           nIdSubsidiary: clu.tab.IL.VATSettlement.fields.Subsidiary.id,
                                                           sDateUTC: clu.tab.IL.VATSettlement.fields.DateUTC.id,
                                                           sSerializedData: clu.tab.IL.VATSettlement.fields.SerializedData.id,
                                                           nIdPdfDocument: clu.tab.IL.VATSettlement.fields.PdfDocument.id,
                                                           nIdExcelDocument: clu.tab.IL.VATSettlement.fields.ExcelDocument.id,
                                                           sOperation_TextValue: clu.tab.IL.VATSettlement.fields.Operation.id},
                                       oMapParamsValues: _P,
                                       oMapParamsTexts: {sStatus_TextValue: true,
                                                         sOperation_TextValue: true},
                                       bIgnoreMandatoryFields: _P.bIgnoreMandatoryFields});
}

// aggiorna il record con i parametri specificati
// restituisce l'id del record aggiornato
clu.tab.IL.VATSettlement.proxy.updateRecord = function(_P) {
  var _L = new Object();
  _L.oaParDescr = new Array({id: 'nIdRecord'},
                            {id: 'sSerializedData', defVal: null},
                            {id: 'sStatus_TextValue', defVal: null},
                            {id: 'nIdScheduledTask', defVal: null},
                            {id: 'nIdSubsidiary', defVal: null},
                            {id: 'nIdTaxPeriod', defVal: null},
                            {id: 'nIdPdfDocument', defVal: null},
                            {id: 'nIdExcelDocument', defVal: null},
                            {id: 'nIdHTMLTemplate', defVal: null},
                            {id: 'nIdPdfTemplate', defVal: null},
                            {id: 'nIdExcelTemplate', defVal: null}
                           );
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);
  
  return clu.func.FW.record.updateRecord({sIdTabella: clu.tab.IL.VATSettlement.id,
                                          nIdRecord: _P.nIdRecord,
                                          oMapParamsColumns: {sSerializedData: clu.tab.IL.VATSettlement.fields.SerializedData.id,
                                                              sStatus_TextValue: clu.tab.IL.VATSettlement.fields.Status.id,
                                                              nIdScheduledTask: clu.tab.IL.VATSettlement.fields.ScheduledTask.id,
                                                              nIdSubsidiary: clu.tab.IL.VATSettlement.fields.Subsidiary.id,
                                                              nIdTaxPeriod: clu.tab.IL.VATSettlement.fields.TaxPeriod.id,
                                                              nIdPdfDocument: clu.tab.IL.VATSettlement.fields.PdfDocument.id,
                                                              nIdExcelDocument: clu.tab.IL.VATSettlement.fields.ExcelDocument.id,
                                                              nIdHTMLTemplate: clu.tab.IL.VATSettlement.fields.HTMLTemplate.id,
                                                              nIdPdfTemplate: clu.tab.IL.VATSettlement.fields.PdfTemplate.id,
                                                              nIdExcelTemplate: clu.tab.IL.VATSettlement.fields.ExcelTemplate.id},
                                          oMapParamsValues: _P,
                                          oMapParamsTexts: {sStatus_TextValue: true}});
}



clu.func.IL.ClientReports = {};

clu.func.IL.ClientReports.vars = {};
clu.func.IL.ClientReports.vars.oPerformanceMeter = {};
clu.func.IL.ClientReports.vars.oMapColumsLabelNlobjSearchColumn = {};
clu.func.IL.ClientReports.vars.nSubsidiaryIdIfNotOneWorld = 999999999999999;

// ATTENZIONE: Questo valore viene anche utilizzato lato client
clu.func.IL.ClientReports.vars.nTaxPeriodIdIfFiscalYearForFullYear = 999999999999999;

clu.func.IL.ClientReports.manageRequest  = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oRequest'},
                  {id: 'oResponse'},
                  {id: 'sVerboseDebug_UIDCaller'}];

	_L.oStartTime = new Date();

  clu.func.IL.ClientReports.manageSession();

  _L.sCustomAction = _P.oRequest.getParameter('ca');

	_L.oLogUserContext = clu.func.IL.ClientReports.getUserContext();

  _L.oCustomActionResults = clu.func.IL.ClientReports.requestHub({oRequest: _P.oRequest,
                                                                  sCustomAction: _L.sCustomAction,
                                                                  sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});

	_L.nMillisecondsTotalTime = new Date() - _L.oStartTime;

	_L.oLogCompleteRequestForDebug = {
															sCustomAction: _L.sCustomAction,
															oLogUserContext: _L.oLogUserContext,
															nSecondsTotalTime: _L.nMillisecondsTotalTime/1000,
															oCustomActionResults: _L.oCustomActionResults
													 };

	_L.oLogCompleteRequestForAudit = {
                                  sCustomAction: _L.sCustomAction,
                                  oLogUserContext: _L.oLogUserContext,
                                  nSecondsTotalTime: _L.nMillisecondsTotalTime/1000
                               };


	_P.oResponse.setContentType('PLAINTEXT');

  if (_L.sCustomAction == 'getAsyncVatRegisterPages')
  {
    _L.oLogCompleteRequestForDebug.oMethodsPerformancesMeter = clu.func.IL.ClientReports.getMethodsPerformancesMeter();
    _L.oLogCompleteRequestForAudit.oMethodsPerformancesMeter = clu.func.IL.ClientReports.getMethodsPerformancesMeter();
  }

  if (_L.sCustomAction != 'getWorkStatusDetails')
  {
    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.manageRequest', sLogMessage: 'Original Response: ' + JSON.stringify(_L.oLogCompleteRequestForDebug)});
    clu.func.IL.ReportsDebugger._log_Audit({sWhichMethod: 'clu.func.IL.ClientReports.manageRequest', sLogMessage: 'Original Response: ' + JSON.stringify(_L.oLogCompleteRequestForAudit)});
  }

  _P.oResponse.write(JSON.stringify(_L.oCustomActionResults));

}

clu.func.IL.ClientReports.requestHub = function(_P)
{
  var _L = {};

  _L.sCustomAction = _P.sCustomAction;

  if (_L.sCustomAction != null && typeof(_L.sCustomAction != 'undefined'))
  {
    if (_L.sCustomAction != 'getWorkStatusDetails')
    {
      _L.oLogUserContext = clu.func.IL.ClientReports.getUserContext();

    if (_L.sCustomAction != 'saveVatRegisterSetOfPages')
    {
      _L.oRequestLogMessageForDebug = {
                                        sRequestBody: _P.oRequest.getBody(),
                                        sCustomAction: _L.sCustomAction,
                                        oLogUserContext: _L.oLogUserContext
                                      };
    }
    else
    {
      _L.oRequestLogMessageForDebug = {
                                        sRequestBody: 'Not logged',
                                        sCustomAction: _L.sCustomAction,
                                        oLogUserContext: _L.oLogUserContext
                                      };
    }
      _L.oRequestLogMessageForAudit = {
                                        sCustomAction: _L.sCustomAction,
                                        oLogUserContext: _L.oLogUserContext
                                      };

      clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.requestHub', sLogMessage: 'Original Request: ' + JSON.stringify(_L.oRequestLogMessageForDebug)});
      clu.func.IL.ReportsDebugger._log_Audit({sWhichMethod: 'clu.func.IL.ClientReports.requestHub', sLogMessage: 'Original Request: ' + JSON.stringify(_L.oRequestLogMessageForAudit)});
    }

    _L.oCustomActionResults = {};

    switch(_L.sCustomAction)
    {

      case 'getYearFilterSubsidiaryFilteredValues':
          _L.nIdSubsidiary = _P.oRequest.getParameter('nIdSubsidiary');
          _L.oCustomActionResults = clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues({nIdSubsidiary: _L.nIdSubsidiary});
      break;

      case 'getFiscalYearFilterSubsidiaryFilteredValues':
          _L.nIdSubsidiary = _P.oRequest.getParameter('nIdSubsidiary');
          _L.oCustomActionResults = clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues({nIdSubsidiary: _L.nIdSubsidiary});
      break;

      case 'getStartMonthFilterValues':
          _L.nYear = _P.oRequest.getParameter('nYear');
          _L.nIdSubsidiary = _P.oRequest.getParameter('nIdSubsidiary');

          nlapiLogExecution("AUDIT","requestHub duplicatePeriods","_L.nIdSubsidiary: " + _L.nIdSubsidiary);

          _L.oCustomActionResults = clu.func.IL.ClientReports.getStartMonthFilterValues({nYear: _L.nYear, nIdSubsidiary: _L.nIdSubsidiary});
      break;

      case 'getFiscalYearStartMonthFilterValues':
          _L.nYear = _P.oRequest.getParameter('nYear');
          _L.nIdSubsidiary = _P.oRequest.getParameter('nIdSubsidiary');

          _L.oCustomActionResults = clu.func.IL.ClientReports.getFiscalYearStartMonthFilterValues({nYear: _L.nYear, nIdSubsidiary: _L.nIdSubsidiary});
      break;

      case 'getEndMonthFilterValues':
          _L.nYear = _P.oRequest.getParameter('nYear');
          _L.nIdSubsidiary = _P.oRequest.getParameter('nIdSubsidiary');
          _L.nStartMonth = _P.oRequest.getParameter('nStartMonth');

        nlapiLogExecution("AUDIT","requestHub duplicatePeriods","_L.nIdSubsidiary: " + _L.nIdSubsidiary);

          _L.oCustomActionResults = clu.func.IL.ClientReports.getEndMonthFilterValues({nYear: _L.nYear, nIdSubsidiary: _L.nIdSubsidiary, nStartMonth: _L.nStartMonth});
      break;

      case 'getFiscalYearEndMonthFilterValues':
          _L.nYear = _P.oRequest.getParameter('nYear');
          _L.nIdSubsidiary = _P.oRequest.getParameter('nIdSubsidiary');
          _L.nStartMonth = _P.oRequest.getParameter('nStartMonth');

          _L.oCustomActionResults = clu.func.IL.ClientReports.getFiscalYearEndMonthFilterValues({nYear: _L.nYear, nIdSubsidiary: _L.nIdSubsidiary, nStartMonth: _L.nStartMonth});
      break;

      case 'getSubsidiaryInitialValues':
          _L.oCustomActionResults = clu.func.IL.ClientReports.getSubsidiaryFilterInitialValues({oRequest: _P.oRequest});
      break;

      case 'saveVatRegisterHeader':
          _L.oCustomActionResults = clu.sui.IL.VatRegisterReportDataProxy.saveVatRegisterHeader({oRequest: _P.oRequest});
      break;

      case 'saveVatRegisterSetOfPages':
          _L.oCustomActionResults = clu.sui.IL.VatRegisterReportDataProxy.saveVatRegisterSetOfPages({oRequest: _P.oRequest});
      break;

      case 'getVRSyncAsyncActionType':
        _L.nYear = _P.oRequest.getParameter('nYear');
        _L.nIdSubsidiary = _P.oRequest.getParameter('nIdSubsidiary');
        _L.nStartMonth = _P.oRequest.getParameter('nStartMonth');
        _L.nEndMonth = _P.oRequest.getParameter('nEndMonth');
        _L.oCustomActionResults = clu.sui.IL.VatRegisterReportDataProxy.getVRSyncAsyncActionType({nYear: _L.nYear, nIdSubsidiary: _L.nIdSubsidiary, nStartMonth: _L.nStartMonth, nEndMonth: _L.nEndMonth});
      break;

      case 'getGLSyncAsyncActionType':
        _L.nYear = _P.oRequest.getParameter('nYear');
        _L.nIdSubsidiary = _P.oRequest.getParameter('nIdSubsidiary');
        _L.nStartMonth = _P.oRequest.getParameter('nStartMonth');
        _L.nEndMonth = _P.oRequest.getParameter('nEndMonth');
        _L.oCustomActionResults = clu.sui.IL.GLReportDataProxy.getGLSyncAsyncActionType({nYear: _L.nYear, nIdSubsidiary: _L.nIdSubsidiary, nStartMonth: _L.nStartMonth, nEndMonth: _L.nEndMonth});
      break;

      case 'saveGeneralLedgerHeader':
          _L.oCustomActionResults = clu.sui.IL.GLReportDataProxy.saveGeneralLedgerHeader({oRequest: _P.oRequest});
      break;

      case 'saveGeneralLedgerSetOfPages':
        _L.oCustomActionResults = clu.sui.IL.GLReportDataProxy.saveGeneralLedgerSetOfPages({oRequest: _P.oRequest});
      break;

      case 'getWorkStatusDetails':
          _L.oCustomActionResults = clu.func.IL.ClientReports.getWorkStatusDetails({nIdSubsidiary: _P.oRequest.getParameter('nIdSubsidiary'),
                                                                                    nIdTask: _P.oRequest.getParameter('nIdTask'),
                                                                                    nIdResultFile: _P.oRequest.getParameter('nIdResultFile'),
                                                                                    sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
      break;

      case 'getGLWorkStatusDetails':
          _L.oCustomActionResults = clu.func.IL.ClientReports.getGLWorkStatusDetails({nIdSubsidiary: _P.oRequest.getParameter('nIdSubsidiary'),
                                                                                        nIdTask: _P.oRequest.getParameter('nIdTask'),
                                                                                        nIdResultFile: _P.oRequest.getParameter('nIdResultFile'),
                                                                                        sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
      break;

      case 'LogOnServer':
          _L.oCustomActionResults = clu.func.IL.ClientReports.logOnServer({oRequest: _P.oRequest});
      break;

      case 'getAsyncVatRegisterPages':
        _L.oCustomActionResults = clu.sui.IL.VatRegisterReportDataProxy.getAsyncVatRegisterPages({oRequest: _P.oRequest,
                                                                                              sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
      break;
      case 'getSyncVatRegisterPages':
        clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('Function getSyncVatRegisterPages Not implemented'));
      break;

      case 'getVatRegisterStatus':
        _L.oCustomActionResults = clu.sui.IL.VatRegisterReportDataProxy.getVatRegisterStatus({oRequest: _P.oRequest});
      break;

      case 'getGeneralLedgerStatus':
        _L.oCustomActionResults = clu.sui.IL.GLReportDataProxy.getGeneralLedgerStatus({oRequest: _P.oRequest});
      break;

      case 'getVatRegisterOfficialDocuments':
        _L.oCustomActionResults = clu.sui.IL.VatRegisterReportDataProxy.getVatRegisterOfficialDocuments({oRequest: _P.oRequest});
      break;

      case 'getGLOfficialDocuments':
        _L.oCustomActionResults = clu.sui.IL.GLReportDataProxy.getGLOfficialDocuments({oRequest: _P.oRequest});
      break;

      case 'requestVatRegisterPrint':
        _L.oCustomActionResults = clu.sui.IL.VatRegisterReportDataProxy.requestVatRegisterPrint({oRequest: _P.oRequest});
      break;

      case 'requestGLPrint':
        _L.oCustomActionResults = clu.sui.IL.GLReportDataProxy.requestGLPrint({oRequest: _P.oRequest});
      break;

      case 'getAsyncGeneralLedgerPages':
        _L.oCustomActionResults = clu.sui.IL.GLReportDataProxy.getAsyncGeneralLedgerPages({oRequest: _P.oRequest,
                                                                                        sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
      break;

      case 'getSyncGeneralLedgerPages':
        clu.func.FW.common.throwExc(clu.func.FW.common.getLbl('Function getSyncGeneralLedgerPages Not implemented'));
      break;

      case 'getVTGeneralConfig':
        _L.oCustomActionResults = clu.sui.IL.VatRegisterReportDataProxy.getVTGeneralConfig({oRequest: _P.oRequest});
      break;

			case 'getGLGeneralConfig':
        _L.oCustomActionResults = clu.sui.IL.GLReportDataProxy.getGLGeneralConfig({oRequest: _P.oRequest});
      break;

      case 'getSubsidiaryInfo':
        _L.nIdSubsidiary = _P.oRequest.getParameter('nIdSubsidiary');
        if (typeof(_L.nIdSubsidiary != 'undefined') && _L.nIdSubsidiary != null)
        {
          _L.oCustomActionResults = clu.func.IL.ClientReports.getSubsidiaryInfo({nIdSubsidiary: _L.nIdSubsidiary});
        }
        else
        {
          clu.func.IL.ClientReports.returnError('unknown subsidiary');
        }
      break;

      default:
        return clu.func.IL.ClientReports.returnError('unknown custom action');
      break;
    }

    return _L.oCustomActionResults;
  }
  else
  {
    return clu.func.IL.ClientReports.returnError('missing required parameter');
  }

}

// =======================================================================================
// TODO_AR
// =======================================================================================
clu.func.IL.ClientReports.getFiscalYearBoundsPeriodAndCollectionFromFiscalYearId = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'nIdFiscalYear'},
                             {id: 'nIdSubsidiary'});

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.getFiscalYearBoundsPeriodAndCollectionFromFiscalYearId',
                                           sLogMessage: 'Begin, _P: ' + JSON.stringify(_P)});

  _L.oRecFiscalYear = nlapiLoadRecord(clu.tab.FW.AccountingPeriod.id,_P.nIdFiscalYear);

  _L.sStartDate = _L.oRecFiscalYear.getFieldValue(clu.tab.FW.AccountingPeriod.fields.StartDate.id);
  _L.sEndDate = _L.oRecFiscalYear.getFieldValue(clu.tab.FW.AccountingPeriod.fields.EndDate.id);



  _L.oStartDate = nlapiStringToDate(_L.sStartDate);
  _L.oEndDate = nlapiStringToDate(_L.sEndDate);

  _L.nMillisecondsStartDate = _L.oStartDate.getTime();
  _L.nMillisecondsEndDate = _L.oEndDate.getTime();

  _L.nStartDateYear = _L.oStartDate.getFullYear();
  _L.nEndDateYear = _L.oEndDate.getFullYear();


  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.getFiscalYearBoundsPeriodAndCollectionFromFiscalYearId',
                                           sLogMessage: '_L.nStartDateYear: ' + _L.nStartDateYear + ' _L.nEndDateYear: ' + _L.nEndDateYear});

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.getFiscalYearBoundsPeriodAndCollectionFromFiscalYearId',
                                           sLogMessage: '_L.nMillisecondsStartDate: ' + _L.nMillisecondsStartDate + ' _L.nMillisecondsEndDate: ' + _L.nMillisecondsEndDate});

  _L.oaTaxPeriodsOfTheFiscalYear = [];


  if (_L.nStartDateYear != _L.nEndDateYear)
  {
    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.getFiscalYearBoundsPeriodAndCollectionFromFiscalYearId',
                                             sLogMessage: '2 different years'});

    _L.oaTaxPeriodsOfTheStartDateYear = clu.func.IL.ClientReports.getAccountingPeriodWhichStartsInThisYear({nCurrentYear: _L.nStartDateYear,
                                                                                                              nIdSubsidiary: _P.nIdSubsidiary});


    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.getFiscalYearBoundsPeriodAndCollectionFromFiscalYearId',
                                             sLogMessage: '_L.oaTaxPeriodsOfTheStartDateYear (pre apply): ' + JSON.stringify(_L.oaTaxPeriodsOfTheStartDateYear)});

    _L.oaTaxPeriodsOfTheEndDateYear = clu.func.IL.ClientReports.getAccountingPeriodWhichStartsInThisYear({nCurrentYear: _L.nEndDateYear,
                                                                                                            nIdSubsidiary: _P.nIdSubsidiary})



    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.getFiscalYearBoundsPeriodAndCollectionFromFiscalYearId',
                                             sLogMessage: '_L.oaTaxPeriodsOfTheEndDateYear: ' + JSON.stringify(_L.oaTaxPeriodsOfTheEndDateYear)});

    _L.oaTaxPeriodsOfTheStartDateYear.push.apply(_L.oaTaxPeriodsOfTheStartDateYear, _L.oaTaxPeriodsOfTheEndDateYear);

    _L.oaTaxPeriodsOfTheFiscalYear = _L.oaTaxPeriodsOfTheStartDateYear;
  }
  else
  {
    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.getFiscalYearBoundsPeriodAndCollectionFromFiscalYearId',
                                             sLogMessage: 'only 1 year'});

    _L.oaTaxPeriodsOfTheFiscalYear = clu.func.IL.ClientReports.getAccountingPeriodWhichStartsInThisYear({nCurrentYear: _L.nStartDateYear,
                                                                                                           nIdSubsidiary: _P.nIdSubsidiary});
  }


  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.getFiscalYearBoundsPeriodAndCollectionFromFiscalYearId',
                                           sLogMessage: '_L.oaTaxPeriodsOfTheFiscalYear: ' + JSON.stringify(_L.oaTaxPeriodsOfTheFiscalYear)});

  _L.oaTaxPeriodsOfThisFiscalYear = [];
  for(_L.iCountTaxPeriodsOfTheYear = 0; _L.iCountTaxPeriodsOfTheYear < _L.oaTaxPeriodsOfTheFiscalYear.length; _L.iCountTaxPeriodsOfTheYear++)
  {
    _L.nMillisecondDate = _L.oaTaxPeriodsOfTheFiscalYear[_L.iCountTaxPeriodsOfTheYear].nMillisecondDate;

    if(_L.nMillisecondDate >= _L.nMillisecondsStartDate && _L.nMillisecondDate <= _L.nMillisecondsEndDate)
    {
      if (!_L.oaTaxPeriodsOfTheFiscalYear[_L.iCountTaxPeriodsOfTheYear].bIsYear && !_L.oaTaxPeriodsOfTheFiscalYear[_L.iCountTaxPeriodsOfTheYear].bIsQuarter)
      {
        _L.oaTaxPeriodsOfThisFiscalYear.push(_L.oaTaxPeriodsOfTheFiscalYear[_L.iCountTaxPeriodsOfTheYear]);
      }
    }

  }

  _L.oAccountingPeriodBoundsPeriods = {};

  //restituisco il primo e l'ultimo periodo di un anno fiscale
  _L.oAccountingPeriodBoundsPeriods.nIdStartPeriod = _L.oaTaxPeriodsOfThisFiscalYear[0];
  _L.oAccountingPeriodBoundsPeriods.nIdEndPeriod = _L.oaTaxPeriodsOfThisFiscalYear[_L.oaTaxPeriodsOfThisFiscalYear.length-1];
  _L.oAccountingPeriodBoundsPeriods.oaTaxPeriodsOfTheFiscalYear = _L.oaTaxPeriodsOfTheFiscalYear;

  return _L.oAccountingPeriodBoundsPeriods;

}

// =======================================================================================
// TODO_AR
// =======================================================================================
clu.func.IL.ClientReports.getFiscalYearAccountingPeriodsCollectionFromFiscalYearId = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'nIdFiscalYear'},
                             {id: 'nIdSubsidiary'});

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.getFiscalYearAccountingPeriodsCollectionFromFiscalYearId',
                                           sLogMessage: 'Begin, _P: ' + JSON.stringify(_P)});

  _L.oAccountingPeriodBoundsPeriods = clu.func.IL.ClientReports.getFiscalYearBoundsPeriodAndCollectionFromFiscalYearId({nIdFiscalYear: _P.nIdFiscalYear,
                                                                                                                          nIdSubsidiary: _P.nIdSubsidiary})



  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.getFiscalYearAccountingPeriodsCollectionFromFiscalYearId',
                                           sLogMessage: 'Got _L.oAccountingPeriodBoundsPeriods: ' + JSON.stringify(_L.oAccountingPeriodBoundsPeriods)});

  _L.nIdStartPeriod = _L.oAccountingPeriodBoundsPeriods.nIdStartPeriod.nIdTaxPeriod;
  _L.nIdEndPeriod = _L.oAccountingPeriodBoundsPeriods.nIdEndPeriod.nIdTaxPeriod;
  _L.oaTaxPeriodsOfTheFiscalYear = _L.oAccountingPeriodBoundsPeriods.oaTaxPeriodsOfTheFiscalYear;

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.getFiscalYearAccountingPeriodsCollectionFromFiscalYearId',
                                           sLogMessage: 'Got _L.nIdStartPeriod: ' + _L.nIdStartPeriod});

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.getFiscalYearAccountingPeriodsCollectionFromFiscalYearId',
                                           sLogMessage: 'Got _L.nIdEndPeriod: ' + _L.nIdEndPeriod});

  _L.oaFiscalYearAccountingPeriods = [];

  _L.oaFiscalYearAccountingPeriods = clu.func.IL.ClientReports.getFiscalYearAccountingPeriodsCollectionFromFiscalPeriodBoundsId({nIdStartPeriod: _L.nIdStartPeriod,
                                                                                                                                   nIdEndPeriod: _L.nIdEndPeriod,
                                                                                                                                   nIdSubsidiary: _P.nIdSubsidiary});

  return _L.oaFiscalYearAccountingPeriods;
}

// =======================================================================================
// TODO_AR
// =======================================================================================
clu.func.IL.ClientReports.getTransactionTypeAdditionalInfoFromType = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'sType'});

  _L.bTransactionTypeError = false;

  switch(_P.sType)
  {
    case clu.tab.FW.Transaction.fields.Type.values.VendorBill:
      _L.sTransactionName = 'Fattura acquisto';
      _L.bTransactionMustHaveALinkedEntity = true;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.VendorCredit:
      _L.sTransactionName = 'Nota credito fornitore';
      _L.bTransactionMustHaveALinkedEntity = true;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.CashSale:
      _L.sTransactionName = 'Corrispettivo';
      _L.bTransactionMustHaveALinkedEntity = true;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.CashRefund:
      _L.sTransactionName = 'Reso per cassa';
      _L.bTransactionMustHaveALinkedEntity = true;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.Invoice:
      _L.sTransactionName = 'Fattura vendita';
      _L.bTransactionMustHaveALinkedEntity = true;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.CreditMemo:
      _L.sTransactionName = 'Nota credito cliente';
      _L.bTransactionMustHaveALinkedEntity = true;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.AssemblyBuild:
      _L.sTransactionName = 'Distinta di assemblaggio / montaggio';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.AssemblyUnbuild:
      _L.sTransactionName = 'Distinta di disassemblaggio / smontaggio';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.BillCreditCard:
      _L.sTransactionName = 'Pagamento carta di credito aziendale';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.BillPayment:
      _L.sTransactionName = 'Pagamento fattura acquisto';
      _L.bTransactionMustHaveALinkedEntity = true;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.BinPutawayWorksheet:
      _L.sTransactionName = 'Lista ubicazioni di magazzino da trasferire';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.BinTransfer:
      _L.sTransactionName = 'Trasferimento ubicazioni di magazzino';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.CreditCardRefund:
      _L.sTransactionName = 'Reso con carta di credito';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.Check:
      _L.sTransactionName = 'Assegno';
      _L.bTransactionMustHaveALinkedEntity = true;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.Commission:
      _L.sTransactionName = 'Provvigione';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.CreditCard:
      _L.sTransactionName = 'Carta di credito';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.CurrencyRevaluation:
      _L.sTransactionName = 'Rivalutazione divisa estera';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.CustomerDeposit:
      _L.sTransactionName = 'Deposito cliente';
      _L.bTransactionMustHaveALinkedEntity = true;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.CustomerRefund:
      _L.sTransactionName = 'Reso finanziario a cliente';
      _L.bTransactionMustHaveALinkedEntity = true;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.Deposit:
      _L.sTransactionName = 'Deposito';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.DepositApplication:
      _L.sTransactionName = 'Deposito in acconto';
      _L.bTransactionMustHaveALinkedEntity = true;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.Estimate:
      _L.sTransactionName = 'Offerta';
      _L.bTransactionMustHaveALinkedEntity = true;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.ExpenseReport:
      _L.sTransactionName = 'Elenco spese';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.InventoryAdjustment:
      _L.sTransactionName = 'Aggiornamento inventario';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.InventoryDistribution:
      _L.sTransactionName = 'Distribuzione inventario';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.InventoryTransfer:
      _L.sTransactionName = 'Trasferimento inventario';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.InventoryWorksheet:
      _L.sTransactionName = 'Scheda inventario';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.ItemFulfillment:
      _L.sTransactionName = 'Bolla di consegna cliente';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.ItemReceipt:
      _L.sTransactionName = 'Bolla di consegna fornitore';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.JournalEntry:
      _L.sTransactionName = 'Prima nota';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.LiabilityAdjustment:
      _L.sTransactionName = 'Aggiornamento passivita\'';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.Opportunity:
      _L.sTransactionName = 'Opportunita\'';
      _L.bTransactionMustHaveALinkedEntity = true;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.Paycheck:
      _L.sTransactionName = 'Pagamento paghe';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.CustomerPayment:
      _L.sTransactionName = 'Pagamento';
      _L.bTransactionMustHaveALinkedEntity = true;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.PayrollAdjustment:
      _L.sTransactionName = 'Aggiornamento paghe';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.PayrollLiabilityCheck:
      _L.sTransactionName = 'Verifica passivita\' paghe';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.PurchaseOrder:
      _L.sTransactionName = 'Ordine di acquisto';
      _L.bTransactionMustHaveALinkedEntity = true;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.ReturnAuthorization:
      _L.sTransactionName = 'Autorizzazione reso';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.SalesOrder:
      _L.sTransactionName = 'Ordine di vendita';
      _L.bTransactionMustHaveALinkedEntity = true;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.SalesTaxPayment:
      _L.sTransactionName = 'Pagamento tasse vendita';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.StatementCharge:
      _L.sTransactionName = 'Estratto conto spese';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.TaxLiabilityCheque:
      _L.sTransactionName = 'Pagamento tasse';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.Transfer:
      _L.sTransactionName = 'Trasferimento ';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.VendorReturnAuthorization:
      _L.sTransactionName = 'Autorizzazione reso a fornitore';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case clu.tab.FW.Transaction.fields.Type.values.WorkOrder:
      _L.sTransactionName = 'Ordine di produzione';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case 'WOIssue':
      _L.sTransactionName = 'Invio da ordine di lavoro';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case 'WOClose':
      _L.sTransactionName = 'Chiusura ordine di lavoro';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case 'WOCompl':
      _L.sTransactionName = 'Completamento ordine di lavoro';
      _L.bTransactionMustHaveALinkedEntity = false;
    break;

    case 'GLAdj':
      _L.sTransactionName = 'Prima Nota di Aggiustamento';
      _L.bTransactionMustHaveALinkedEntity = false;
      break;

    default:
      _L.sTransactionName = 'UNRECOGNIZED TRANSACTION ' + _P.sType;
      _L.bTransactionMustHaveALinkedEntity = false;
      _L.bTransactionTypeError = true;
    break;
  }

  return {
            sTransactionName: _L.sTransactionName,
            bTransactionMustHaveALinkedEntity: _L.bTransactionMustHaveALinkedEntity,
            bTransactionTypeError: _L.bTransactionTypeError
          }

}

// =======================================================================================
// TODO_AR
// =======================================================================================
clu.func.IL.ClientReports.getYearFromPeriod = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'nIdFiscalYear'});

  _L.oRecFiscalYear = nlapiLoadRecord(clu.tab.FW.AccountingPeriod.id,_P.nIdFiscalYear);

  _L.sStartDate = _L.oRecFiscalYear.getFieldValue(clu.tab.FW.AccountingPeriod.fields.StartDate.id);

  _L.oStartDate = nlapiStringToDate(_L.sStartDate);

  _L.nStartDateYear = _L.oStartDate.getFullYear();

  return _L.nStartDateYear;
}

// =======================================================================================
// TODO_AR
// =======================================================================================
clu.func.IL.ClientReports.getMonthFromPeriod = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'nIdFiscalPeriod'});

  _L.oRecFiscalYear = nlapiLoadRecord(clu.tab.FW.AccountingPeriod.id,_P.nIdFiscalPeriod);

  _L.sStartDate = _L.oRecFiscalYear.getFieldValue(clu.tab.FW.AccountingPeriod.fields.StartDate.id);

  _L.oStartDate = nlapiStringToDate(_L.sStartDate);

  _L.nStartDateMonth = _L.oStartDate.getMonth();

  return _L.nStartDateMonth;
}

// =======================================================================================
// TODO_AR
// =======================================================================================
clu.func.IL.ClientReports.getFilterExpressionsForGeneralLedger = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oaFiscalYearAccountingPeriods'},
                   {id: 'nIdSubsidiary'},
                   {id: 'bGenLedg_ExcludeZeroAmountTransactions'}];

  _L.oaNlobjFiscalPeriodSearchFilters = [];

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.getFilterExpressionsForGeneralLedger',
                                           sLogMessage: 'Begin'});


  if (_P.oaFiscalYearAccountingPeriods.length > 0)
  {
    _L.oaNlobjFiscalPeriodSearchFilters = clu.func.IL.ClientReports.getNlobjFiscalPeriodSearchFiltersFromArrayOfAccountingPeriods({oaFiscalYearAccountingPeriods: _P.oaFiscalYearAccountingPeriods});
  }

  _L.oaSearchFiltersExpressions = [];

  _L.oaSearchFiltersExpressions =
  [
    [clu.tab.FW.Transaction.fields.Posting.id, 'is', clu.cnst.checkbox.checked],
    'and',
    [clu.tab.FW.Transaction.fields.AccountType.id, 'noneof', clu.func.FW.record.cnst.FILTERS__VALUE__NONE],
    'and',
    _L.oaNlobjFiscalPeriodSearchFilters
  ];

  if (_P.bGenLedg_ExcludeZeroAmountTransactions)
  {
    _L.oaSearchFiltersExpressions.push('and');
    _L.oaSearchFiltersExpressions.push([clu.tab.FW.Transaction.fields.Amount.id, 'notequalto', 0]);
  }

  if (_P.nIdSubsidiary != null && _P.nIdSubsidiary != clu.func.IL.ClientReports.vars.nSubsidiaryIdIfNotOneWorld)
  {
    _L.oaSearchFiltersExpressions.push('and');
    _L.oaSearchFiltersExpressions.push([clu.tab.FW.Transaction.fields.Subsidiary.id, 'is', _P.nIdSubsidiary]);
  }

  return _L.oaSearchFiltersExpressions;
}

// =======================================================================================
// TODO_AR
// =======================================================================================
clu.func.IL.ClientReports.getFiscalYearAccountingPeriodsCollectionFromFiscalPeriodBoundsId = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'nIdStartPeriod'},
                    {id: 'nIdEndPeriod'},
                    {id: 'nIdSubsidiary'}];



  _L.oaAccPeriodsOfTheYear = [];

  _L.sIdSubsidiaryFiscalCalendar = null;

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.getFiscalYearAccountingPeriodsCollectionFromFiscalPeriodBoundsId',
                                            sLogMessage: '_P: ' + JSON.stringify(_P)})

  if (_P.nIdSubsidiary != clu.func.IL.ClientReports.vars.nSubsidiaryIdIfNotOneWorld)
  {
    _L.oRecSubsidiary = nlapiLoadRecord(clu.tab.FW.Subsidiary.id, _P.nIdSubsidiary);
    _L.sIdSubsidiaryFiscalCalendar = _L.oRecSubsidiary.getFieldValue(clu.tab.FW.Subsidiary.fields.FiscalCalendar.id);
  }


  _L.oGetPeriodsFromRange_params = {nIdStartPeriod: _P.nIdStartPeriod,
                                    nIdEndPeriod: _P.nIdEndPeriod,
                                    nLunghezzaPeriodo: clu.func.FW.accountingperiod.cnst.LUNGHEZZA_PERIODO._1_MESE}

  // aggiungo filtro su fiscal calendar solo se la feature e' abilitata
  if (nlapiGetContext().getFeature('multiplecalendars'))
  {
    _L.oGetPeriodsFromRange_params.nIdFiscalCalendar =  _L.sIdSubsidiaryFiscalCalendar
  }

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.getFiscalYearAccountingPeriodsCollectionFromFiscalPeriodBoundsId',
                                            sLogMessage: '_L.oGetPeriodsFromRange_params: ' + JSON.stringify(_L.oGetPeriodsFromRange_params)})

  // Extract monthly periods
  _L.oMapRstAccountingPeriods = clu.func.FW.accountingperiod.getPeriodsFromRange(_L.oGetPeriodsFromRange_params);

  // Extract adjustment periods
  _L.naAdjPeriodId = [];
  _L.naAllPeriodId = [];
  _L.oGetPeriodsFromRange_params.nLunghezzaPeriodo = clu.func.FW.accountingperiod.cnst.LUNGHEZZA_PERIODO._TUTTE_LE_LUNGHEZZE;
  _L.oMapRstAdjustmentPeriods = clu.func.FW.accountingperiod.getPeriodsFromRange(_L.oGetPeriodsFromRange_params);
  for (_L.sKey in _L.oMapRstAdjustmentPeriods)
  {
    _L.naAllPeriodId.push(clu.func.FW.number.safeParseInt(_L.sKey));
  }
  if (_L.naAllPeriodId.length > 0)
  {
    _L.oaRstAdjPeriod = nlapiSearchRecord(clu.tab.FW.AccountingPeriod.id,
                                          null,
                                          [new nlobjSearchFilter(clu.tab.FW.AccountingPeriod.fields.id.id, null, 'anyof', _L.naAllPeriodId),
                                           new nlobjSearchFilter('isadjust', null, 'is', clu.cnst.checkbox.checked)],
                                          [new nlobjSearchColumn(clu.tab.FW.AccountingPeriod.fields.id.id)]);
    if (_L.oaRstAdjPeriod == null)
    {
      _L.oaRstAdjPeriod = [];
    }
    for (_L.iCount = 0; _L.iCount < _L.oaRstAdjPeriod.length; _L.iCount++)
    {
      _L.naAdjPeriodId.push(clu.func.FW.number.safeParseInt(_L.oaRstAdjPeriod[_L.iCount].getValue(clu.tab.FW.AccountingPeriod.fields.id.id)));
    }
  }
  for (_L.iCount = 0; _L.iCount < _L.naAdjPeriodId.length; _L.iCount++)
  {
    if (typeof(_L.oMapRstAccountingPeriods[_L.naAdjPeriodId[_L.iCount]]) == 'undefined')
    {
      _L.oMapRstAccountingPeriods[_L.naAdjPeriodId[_L.iCount]] = _L.oMapRstAdjustmentPeriods[_L.naAdjPeriodId[_L.iCount]];
    }
  }

  // Process periods
  for (_L.nIdAcctPeriod in _L.oMapRstAccountingPeriods)
  {
    _L.oRecAccountingPeriods = _L.oMapRstAccountingPeriods[_L.nIdAcctPeriod];

    _L.oStartdate = nlapiStringToDate(_L.oRecAccountingPeriods[clu.tab.FW.TaxPeriod.fields.StartDate.id].sValue);
    _L.oEnddate = nlapiStringToDate(_L.oRecAccountingPeriods[clu.tab.FW.TaxPeriod.fields.EndDate.id].sValue);

    _L.nStartDateYear = _L.oStartdate.getFullYear();

    _L.nStartDateMonth = _L.oStartdate.getMonth();
    _L.nEndDateMonth = _L.oEnddate.getMonth();

    _L.naMonthsOfThePeriod = [];

    for(_L.iCountPeriodMonths = _L.nStartDateMonth; _L.iCountPeriodMonths <= _L.nEndDateMonth; _L.iCountPeriodMonths++)
    {
      _L.naMonthsOfThePeriod.push(_L.iCountPeriodMonths)
    }

    _L.oaAccPeriodsOfTheYear.push({
                                    nIdTaxPeriod: clu.func.FW.number.safeParseInt(_L.oRecAccountingPeriods[clu.tab.FW.AccountingPeriod.fields.id.id].sValue),
                                    sTaxPeriodName: _L.oRecAccountingPeriods[clu.tab.FW.AccountingPeriod.fields.PeriodName.id].sValue,
                                    bIsQuarter: _L.oRecAccountingPeriods[clu.tab.FW.AccountingPeriod.fields.IsQuarter.id].sValue == clu.cnst.checkbox.checked?true:false,
                                    bIsYear: _L.oRecAccountingPeriods[clu.tab.FW.AccountingPeriod.fields.Isyear.id].sValue == clu.cnst.checkbox.checked?true:false,
                                    bVatSettlementWasDone: false,
                                    naMonthsOfThePeriod: _L.naMonthsOfThePeriod,
                                    nStartDateMonth: _L.nStartDateMonth,
                                    nStartDateYear: _L.nStartDateYear,
                                    nMillisecondDate: _L.oStartdate.getTime(),
                                    nIdAccPeriod: clu.func.FW.number.safeParseInt(_L.oRecAccountingPeriods[clu.tab.FW.AccountingPeriod.fields.id.id].sValue)
                                   });

  }

  return _L.oaAccPeriodsOfTheYear;
}

// =======================================================================================
// TODO_AR
// =======================================================================================
clu.func.IL.ClientReports.getNlobjFiscalPeriodSearchFiltersFromArrayOfAccountingPeriods = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'oaFiscalYearAccountingPeriods'});

  _L.oaNlobjFiscalPeriodSearchFilters = [];
  for(_L.iCountrAccountingPeriods = 0; _L.iCountrAccountingPeriods < _P.oaFiscalYearAccountingPeriods.length; _L.iCountrAccountingPeriods++)
  {
    if (_L.iCountrAccountingPeriods > 0)
    {
      _L.oaNlobjFiscalPeriodSearchFilters.push('or');
    }

    _L.oaNlobjFiscalPeriodSearchFilters.push([clu.tab.FW.Transaction.fields.PostingPeriod.id,
                                              'is',
                                              _P.oaFiscalYearAccountingPeriods[_L.iCountrAccountingPeriods].nIdAccPeriod]);
  }

  return _L.oaNlobjFiscalPeriodSearchFilters;

}

// =======================================================================================
// Crea una mappa di label colonna / nlobjSearchColumn da una ricerca salvata per potere estrarre
// i valori di colonne di tipo formula
// =======================================================================================
clu.func.IL.ClientReports.createSavedSearchColumnMap = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'oaRst'},
                   {id: 'sSavedSearchID'}];

  _L.oaCols = _P.oaRst[0].getAllColumns();

  clu.func.IL.ClientReports.vars.oMapColumsLabelNlobjSearchColumn[_P.sSavedSearchID] = {};

  for (_L.iCountColums = 0; _L.iCountColums < _L.oaCols.length; _L.iCountColums++)
  {
    _L.sColumnLabel = _L.oaCols[_L.iCountColums].getLabel();
    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.createSavedSearchColumnMap', sLogMessage: 'added new _L.sColumnLabel: ' + _L.sColumnLabel + ' for saved search ID: ' + _P.sSavedSearchID})

    clu.func.IL.ClientReports.vars.oMapColumsLabelNlobjSearchColumn[_P.sSavedSearchID][_L.sColumnLabel] = _L.oaCols[_L.iCountColums];
  }
}

// =======================================================================================
// restituisce una mappa di custom action ID Client APP - > Custom Action (e quindi funzione da eseguire quando il client richiede quella azione)
// =======================================================================================
clu.func.IL.ClientReports.getGeneralConfigCommonCustomActions = function(_P)
{
  var _L = {};
  _L.oaParDescr = [];

  _L.oFetchUrls = {};
  _L.oFetchUrls['SubsidiaryInformation'] = '&ca=getSubsidiaryInfo';
  _L.oFetchUrls['SubsidiaryFilterValues'] = '&ca=getSubsidiaryInitialValues';
  _L.oFetchUrls['StartMonthFilterValues'] = '&ca=getStartMonthFilterValues';
	_L.oFetchUrls['EndMonthFilterValues'] = '&ca=getEndMonthFilterValues';
  _L.oFetchUrls['YearFilterValues'] = '&ca=getYearFilterSubsidiaryFilteredValues';

  return _L.oFetchUrls;
}

// =======================================================================================
// Restituisce un Nlobj Search Column previously stored by the column label
// =======================================================================================
clu.func.IL.ClientReports.getNlobjSearchColumnFromSavedSearchColumnLabel = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'sColumnLabel'},
                             {id: 'sSavedSearchID'});

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.getNlobjSearchColumnFromSavedSearchColumnLabel', sLogMessage: 'requested _L.sColumnLabel: ' + _P.sColumnLabel + ', requested _P.sSavedSearchID: ' + _P.sSavedSearchID})

  _L.oMapColumsLabelNlobjSearchColumn = clu.func.IL.ClientReports.vars.oMapColumsLabelNlobjSearchColumn[_P.sSavedSearchID];

  if (typeof(_L.oMapColumsLabelNlobjSearchColumn[_P.sColumnLabel]) != 'undefined')
  {
    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.getNlobjSearchColumnFromSavedSearchColumnLabel', sLogMessage: 'got a NlobjSearchColumne from _P.sColumnLabel: ' + _P.sColumnLabel})
    return _L.oMapColumsLabelNlobjSearchColumn[_P.sColumnLabel];
  }
  else
  {
    clu.func.FW.common.throwExc(clu.func.FW.common.getLbl({sLbl: 'getNlobjSearchColumnFromSavedSearchColumnLabel: Column (' + _P.sColumnLabel + ') not exist in specified saved search (' + _P.sSavedSearchID + ') '}));
  }
}

// =======================================================================================
// Carica una ricerca salvata e restituisce tutti i risultati
// (un array di record di Netsuite) dati id tabella, filtri e id ricerca salvata
// =======================================================================================
clu.func.IL.ClientReports.loadSearchAndGetFullResultSet = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'sNetsuiteTableId'},
                            {id: 'sSavedSearchId'},
                            {id: 'oaNlobjSearchFIlters'},
                            {id: 'oAdditionalLogParams'},
                            {id: 'oaFilterExpression'});

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.loadSearchAndGetFullResultSet',
                                            sLogMessage: 'Begin, loading this search: ' + _P.sSavedSearchId});



  _L.oSearch = nlapiLoadSearch(_P.sNetsuiteTableId,_P.sSavedSearchId);

  if (typeof(_P.oaFilterExpression) != 'undefined' && _P.oaFilterExpression != null)
  {
    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.loadSearchAndGetFullResultSet',
                                             sLogMessage: 'Going to add oaFilterExpression: ' + JSON.stringify(_P.oaFilterExpression)});

    _L.oSearch.setFilterExpression(_P.oaFilterExpression)

  }

  if (typeof(_P.oaNlobjSearchFIlters) != 'undefined' && _P.oaNlobjSearchFIlters != null)
  {
    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.sui.IL.ClientReports.loadSearchAndGetFullResultSet',
                                         sLogMessage: 'Going to add oaNlobjSearchFIlters'});

    _L.oSearch.addFilters(_P.oaNlobjSearchFIlters);
  }


  _L.oResultSet = _L.oSearch.runSearch();

  // le ricerce restituiscono max 1000 record per volta: devo gestire la paginazione
  _L.nTotPagineEstratte = 0;
  _L.nRecordsPerPage = 1000;

  _L.oaTmpResults = [];
  _L.oaRst = [];

  do
  {
    _L.oaTmpResults = _L.oResultSet.getResults(_L.nTotPagineEstratte * _L.nRecordsPerPage,(_L.nTotPagineEstratte + 1) * _L.nRecordsPerPage);
    _L.oaRst = _L.oaRst.concat(_L.oaTmpResults);
    _L.nTotPagineEstratte++;
  }
  while (_L.oaTmpResults.length >= _L.nRecordsPerPage);

  if (_L.oaRst == null)
  {
    _L.oaRst = [];
  }

  return _L.oaRst;


}

clu.func.IL.ClientReports.returnError = function(sErrMessage)
{
  var _L = {};
  var _P = {};

  _P.sErrMessage = sErrMessage;

  return {msg: _P.sErrMessage}

}

clu.func.IL.ClientReports.getSubsidiaryInfo = function(_P) //
{
  var _L = {};

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getSubsidiaryInfo',
                                          sLogMessage: '_P.nIdSubsidiary : ' + _P.nIdSubsidiary });

  if (_P.nIdSubsidiary != clu.func.IL.ClientReports.vars.nSubsidiaryIdIfNotOneWorld)
  {
    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getSubsidiaryInfo',
                                            sLogMessage: 'ENV IS OW, loading sub info : ' + _P.nIdSubsidiary });

    try
    {
      _L.oRecSubsidiary = nlapiLoadRecord(clu.tab.FW.Subsidiary.id, _P.nIdSubsidiary);
    }
    catch(oExc)
    {
      return {
                oSubsidiaryInformation: {
                                            sVatRegNumber: 'ERROR',
                                            sFiscalCode: 'ERROR',
                                            sAtecoActivityDescription: 'ERROR',
                                            sAtecoActivityCode: 'ERROR',
                                            sCompanyLegalName: 'ERROR'
                                          },
                bIsSuccess: false
              }
    }

    _L.sCompanyLegalName = _L.oRecSubsidiary.getFieldValue(clu.tab.FW.Subsidiary.fields.Legalname.id);
    _L.sVatRegNumber = _L.oRecSubsidiary.getFieldValue(clu.tab.FW.Subsidiary.fields.PartitaIva.id);
    _L.sFiscalCode = _L.oRecSubsidiary.getFieldValue(clu.otherfld.IL.FiscalCode.id);
    _L.sAtecoActivityCode = _L.oRecSubsidiary.getFieldValue(clu.otherfld.IL.ATECOActivityCode.id);
    _L.sAtecoActivityDescription = _L.oRecSubsidiary.getFieldValue(clu.otherfld.IL.ATECOActivityDescription.id);

    _L.oIALConfiguration = clu.func.IL.fwconfig.getIALConfiguration({nIdSubsidiary: _P.nIdSubsidiary});

  }
  else
  {
    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getSubsidiaryInfo',
                                                sLogMessage: 'ENV IS NON OW, loading sub info from companyinformation '});

    _L.oConfiguration = nlapiLoadConfiguration('companyinformation');
    _L.sCompanyName = _L.oConfiguration.getFieldValue('companyname');

    _L.sCompanyLegalName = _L.oConfiguration.getFieldValue(clu.tab.FW.Subsidiary.fields.Legalname.id);
    _L.sVatRegNumber = _L.oConfiguration.getFieldValue('employerid');
    _L.sFiscalCode = _L.oConfiguration.getFieldValue(clu.otherfld.IL.FiscalCode.id);
    _L.sAtecoActivityCode = _L.oConfiguration.getFieldValue(clu.otherfld.IL.ATECOActivityCode.id);
    _L.sAtecoActivityDescription = _L.oConfiguration.getFieldValue(clu.otherfld.IL.ATECOActivityDescription.id);

    _L.oIALConfiguration = clu.func.IL.fwconfig.getIALConfiguration();
  }

  _L.oCustomActionResults = {
                              oSubsidiaryInformation: {
                                                          sVatRegNumber: _L.sVatRegNumber,
                                                          sFiscalCode: _L.sFiscalCode,
                                                          sAtecoActivityDescription: _L.sAtecoActivityDescription,
                                                          sAtecoActivityCode: _L.sAtecoActivityCode,
                                                          sCompanyLegalName: _L.sCompanyLegalName,
                                                          bUseOneWorld: _L.oIALConfiguration.bUseOneWorld,
                                                          bVatStm_Monthly: _L.oIALConfiguration.bVatStm_Monthly,
                                                          bIALIsActiveOnCurrentSubsidiary: _L.oIALConfiguration.bIALIsActiveOnCurrentSubsidiary
                                                        },
                              bIsSuccess: true
                            }

  return _L.oCustomActionResults;
}


clu.func.IL.ClientReports.getStartMonthFilterValues = function(_P)
{
  var _L = {};

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getStartMonthFilterValues',
                                          sLogMessage: 'Going to extract periods of the year: _P.nYear: ' + _P.nYear + ' _P.nIdSubsidiary: ' + _P.nIdSubsidiary});

  nlapiLogExecution("AUDIT","getStartMonthFilterValues duplicatePeriods","_P: " + JSON.stringify(_P));

  _L.oaTaxPeriodsOfThisYear = clu.func.IL.ClientReports.getTaxPeriodWhichStartsInThisYear_VatRegister({nCurrentYear: _P.nYear, nIdSubsidiary: _P.nIdSubsidiary});

  if (_P.nIdSubsidiary != clu.func.IL.ClientReports.vars.nSubsidiaryIdIfNotOneWorld)
  {
    _L.oIALConfiguration = clu.func.IL.fwconfig.getIALConfiguration({nIdSubsidiary: _P.nIdSubsidiary});
  }
  else
  {
    _L.oIALConfiguration = clu.func.IL.fwconfig.getIALConfiguration();
  }
  _L.bUseOneWorld = _L.oIALConfiguration.bUseOneWorld;
  _L.bVatStm_Monthly = _L.oIALConfiguration.bVatStm_Monthly;

  nlapiLogExecution("AUDIT","duplicatePeriods","_L.oaTaxPeriodsOfThisYear: " + JSON.stringify(_L.oaTaxPeriodsOfThisYear));

  // getStartMonthFilterValues
  _L.oaMandatoryTaxPeriodsOfThisYear = clu.func.IL.ClientReports.getSubsidiaryPeriodsOfThisYear({
                                                                                                      oaTaxPeriodsOfThisYear: _L.oaTaxPeriodsOfThisYear,
                                                                                                      bVatStm_Monthly: _L.bVatStm_Monthly
                                                                                                   });

  _L.oaValues = [];

  _L.oaValues.push({
                      sValue: -1,
                      sLabel: 'form.InitialValues.Year.SelectStartMonth',
                      bIsDefault: true,
                      bMustBeTranslated: true
                    });

  nlapiLogExecution("AUDIT","duplicatePeriods","_L.oaMandatoryTaxPeriodsOfThisYear: " + JSON.stringify(_L.oaMandatoryTaxPeriodsOfThisYear));

  for (_L.iCountTaxPeriodsOfThisYear = 0; _L.iCountTaxPeriodsOfThisYear < _L.oaMandatoryTaxPeriodsOfThisYear.length; _L.iCountTaxPeriodsOfThisYear ++)
  {
    _L.oTaxPeriod = _L.oaMandatoryTaxPeriodsOfThisYear[_L.iCountTaxPeriodsOfThisYear];

    for (_L.iCountMonthsOfThePeriod = 0; _L.iCountMonthsOfThePeriod < _L.oTaxPeriod.naMonthsOfThePeriod.length; _L.iCountMonthsOfThePeriod++)
    {
      _L.sMonthName = clu.func.IL.ClientReports.getMonthNameFromNumber({nMonthNumber: _L.oTaxPeriod.naMonthsOfThePeriod[_L.iCountMonthsOfThePeriod]});

      if (!_L.bVatStm_Monthly)
      {
        _L.sPeriodLabel = _L.oTaxPeriod.sTaxPeriodName + ' - ' + _L.sMonthName + ' ' + _L.oTaxPeriod.nStartDateYear
      }
      else
      {
        _L.sPeriodLabel = _L.oTaxPeriod.sTaxPeriodName;
      }

      _L.oaValues.push({
                          sValue: _L.oTaxPeriod.naMonthsOfThePeriod[_L.iCountMonthsOfThePeriod],
                          sLabel: _L.sPeriodLabel,
                          bIsDefault: false,
                          bMustBeTranslated: false
                        });
    }
  }

  _L.oaValues.push({
                      sValue: 12,
                      // NB_AR: dato che non esisteranno mai piu' di 12 mesi (a meno che non cambi il mondo e con esso il calendario gregoriano)
                      // abuso di questo valore per indicare tutto l'anno
                      sLabel: 'form.InitialValues.Year.Yearly',
                      bIsDefault: false,
                      bMustBeTranslated: true
                    });



  _L.oCustomActionResults = {
                              oaValues: _L.oaValues,
                              bIsSuccess: true
                            }

  return _L.oCustomActionResults;
}

clu.func.IL.ClientReports.getFiscalYearStartMonthFilterValues = function(_P)
{
  var _L = {};

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearStartMonthFilterValues',
                                          sLogMessage: 'Going to extract periods of the year: ID acc period: ' + _P.nYear + ' _P.nIdSubsidiary: ' + _P.nIdSubsidiary});

  // for avoid ad hoc client handling i use the same variable name
  // TODO_AR: add handler
  _L.sIdAccPeriod = _P.nYear;

  _L.sIdSubsidiaryFiscalCalendar = null;

  if (_P.nIdSubsidiary != clu.func.IL.ClientReports.vars.nSubsidiaryIdIfNotOneWorld)
  {
    _L.oIALConfiguration = clu.func.IL.fwconfig.getIALConfiguration({nIdSubsidiary: _P.nIdSubsidiary});
    _L.oRecSubsidiary = nlapiLoadRecord(clu.tab.FW.Subsidiary.id, _P.nIdSubsidiary);
    _L.sIdSubsidiaryFiscalCalendar = _L.oRecSubsidiary.getFieldValue(clu.tab.FW.Subsidiary.fields.FiscalCalendar.id);
  }
  else
  {
    _L.oIALConfiguration = clu.func.IL.fwconfig.getIALConfiguration();
  }
  _L.bUseOneWorld = _L.oIALConfiguration.bUseOneWorld;
  _L.bVatStm_Monthly = _L.oIALConfiguration.bVatStm_Monthly;

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearStartMonthFilterValues',
                                          sLogMessage: 'Going to getTaxPeriodWhichStartsInThisFiscalYear sIdAccPeriod: ' + _L.sIdAccPeriod + ' _L.nIdFiscalCalendar: ' + _L.sIdSubsidiaryFiscalCalendar});

  _L.oaTaxPeriodsOfTheFiscalYear = clu.func.IL.ClientReports.getTaxPeriodWhichStartsInThisFiscalYear({sIdAccPeriod: _L.sIdAccPeriod,
                                                                                                        nIdFiscalCalendar: _L.sIdSubsidiaryFiscalCalendar});

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearStartMonthFilterValues',
                                          sLogMessage: 'Going to getSubsidiaryPeriodsOfThisYear _L.bVatStm_Monthly: ' + _L.bVatStm_Monthly + ' oaTaxPeriodsOfThisYear: ' + JSON.stringify(_L.oaTaxPeriodsOfTheFiscalYear)});

  // getFiscalYearStartMonthFilterValues
  _L.oaMandatoryTaxPeriodsOfThisFiscalYear = clu.func.IL.ClientReports.getSubsidiaryPeriodsOfThisYear({
                                                                                                          oaTaxPeriodsOfThisYear: _L.oaTaxPeriodsOfTheFiscalYear,
                                                                                                          bVatStm_Monthly: _L.bVatStm_Monthly,
                                                                                                          bExtractAllPeriodsAlsoIfPeriodicityIsQuarterly: true
                                                                                                         });

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearStartMonthFilterValues',
                                          sLogMessage: 'Got oaMandatoryTaxPeriodsOfThisFiscalYear: ' + JSON.stringify(_L.oaMandatoryTaxPeriodsOfThisFiscalYear)});

  _L.oaValues = [];

  _L.oaValues.push({
                      sValue: -1,
                      sLabel: 'form.InitialValues.Year.SelectStartMonth',
                      bIsDefault: true,
                      bMustBeTranslated: true
                    });

  for (_L.iCountTaxPeriodsOfThisYear = 0; _L.iCountTaxPeriodsOfThisYear < _L.oaMandatoryTaxPeriodsOfThisFiscalYear.length; _L.iCountTaxPeriodsOfThisYear ++)
  {
    _L.oTaxPeriod = _L.oaMandatoryTaxPeriodsOfThisFiscalYear[_L.iCountTaxPeriodsOfThisYear];

    _L.oaValues.push({
                        sValue: _L.oTaxPeriod.nIdTaxPeriod,
                        sLabel: _L.oTaxPeriod.sTaxPeriodName,
                        bIsDefault: false,
                        bMustBeTranslated: false
                      });
  }

  _L.oaValues.push({
                      sValue: clu.func.IL.ClientReports.vars.nTaxPeriodIdIfFiscalYearForFullYear,
                      sLabel: 'form.InitialValues.Year.Yearly',
                      bIsDefault: false,
                      bMustBeTranslated: true
                    });



  _L.oCustomActionResults = {
                              oaValues: _L.oaValues,
                              bIsSuccess: true
                            }

  return _L.oCustomActionResults;
}

clu.func.IL.ClientReports.getFiscalYearEndMonthFilterValues = function(_P)
{
  var _L = {};

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearEndMonthFilterValues',
                                          sLogMessage: 'Going to extract periods of the year: _P.nYear: ' + _P.nYear + ' _P.nIdSubsidiary: ' + _P.nIdSubsidiary + ' _P.nStartMonth: ' + _P.nStartMonth});

  // for avoid ad hoc client handling i use the same variable name
  // TODO_AR: add handler
  _L.sIdAccPeriod = _P.nYear;

  _L.sIdSubsidiaryFiscalCalendar = null;

  if (_P.nIdSubsidiary != clu.func.IL.ClientReports.vars.nSubsidiaryIdIfNotOneWorld)
  {
    _L.oIALConfiguration = clu.func.IL.fwconfig.getIALConfiguration({nIdSubsidiary: _P.nIdSubsidiary});
    _L.oRecSubsidiary = nlapiLoadRecord(clu.tab.FW.Subsidiary.id, _P.nIdSubsidiary);
    _L.sIdSubsidiaryFiscalCalendar = _L.oRecSubsidiary.getFieldValue(clu.tab.FW.Subsidiary.fields.FiscalCalendar.id);
  }
  else
  {
    _L.oIALConfiguration = clu.func.IL.fwconfig.getIALConfiguration();
  }
  _L.bUseOneWorld = _L.oIALConfiguration.bUseOneWorld;
  _L.bVatStm_Monthly = _L.oIALConfiguration.bVatStm_Monthly;

  _L.oaTaxPeriodsOfTheFiscalYear = clu.func.IL.ClientReports.getTaxPeriodWhichStartsInThisFiscalYear({sIdAccPeriod: _L.sIdAccPeriod,
                                                                                                        nIdFiscalCalendar: _L.sIdSubsidiaryFiscalCalendar});

  // getFiscalYearEndMonthFilterValues
  _L.oaMandatoryTaxPeriodsOfThisFiscalYear = clu.func.IL.ClientReports.getSubsidiaryPeriodsOfThisYear({
                                                                                                           oaTaxPeriodsOfThisYear: _L.oaTaxPeriodsOfTheFiscalYear,
                                                                                                           bVatStm_Monthly: _L.bVatStm_Monthly,
                                                                                                           bExtractAllPeriodsAlsoIfPeriodicityIsQuarterly: true
                                                                                                        });

  _L.oaValues = [];

  if (_P.nStartMonth != clu.func.IL.ClientReports.vars.nTaxPeriodIdIfFiscalYearForFullYear)
  {
    _L.oaValues.push({
                      sValue: -1,
                      sLabel: 'form.InitialValues.Year.SelectEndMonth',
                      bIsDefault: true,
                      bMustBeTranslated: true
                    });

    _L.oMapIdColonneOrderBy = {};
    _L.oMapIdColonneOrderBy[clu.tab.FW.AccountingPeriod.fields.StartDate.id] = 'ASC';
    _L.oMapIdColonneOrderBy[clu.tab.FW.AccountingPeriod.fields.EndDate.id] = 'ASC';
    _L.oaRstAccountingPeriodsYears = clu.tab.FW.AccountingPeriod.proxy.getRecord({nIdRecord: _P.nStartMonth,
                                                                                     oMapIdColonneOrderBy: _L.oMapIdColonneOrderBy});

    _L.sStartDate = _L.oaRstAccountingPeriodsYears[0].getValue(clu.tab.FW.AccountingPeriod.fields.StartDate.id);

    _L.nStartPeriodMillisecondDate = nlapiStringToDate(_L.sStartDate).getTime()

    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearEndMonthFilterValues',
                                            sLogMessage: 'Got nStartPeriodMillisecondDate: ' + _L.nStartPeriodMillisecondDate + ' from sStartDate: ' + _L.sStartDate});

    for (_L.iCountTaxPeriodsOfThisYear = 0; _L.iCountTaxPeriodsOfThisYear < _L.oaMandatoryTaxPeriodsOfThisFiscalYear.length; _L.iCountTaxPeriodsOfThisYear ++)
    {
      _L.oTaxPeriod = _L.oaMandatoryTaxPeriodsOfThisFiscalYear[_L.iCountTaxPeriodsOfThisYear];

      clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearEndMonthFilterValues',
                                              sLogMessage: 'Checking if _L.oTaxPeriod.nMillisecondDate: ' + _L.oTaxPeriod.nMillisecondDate + ' >= _L.nStartPeriodMillisecondDate: ' +_L.nStartPeriodMillisecondDate });

      if (_L.oTaxPeriod.nMillisecondDate >= _L.nStartPeriodMillisecondDate)
      {
        _L.oaValues.push({
                            sValue: _L.oTaxPeriod.nIdTaxPeriod,
                            sLabel: _L.oTaxPeriod.sTaxPeriodName,
                            bIsDefault: false,
                            bMustBeTranslated: false
                          });
      }

    }
  }




  _L.bFullYearIsTHeDefaultOption = false;
  if (_P.nStartMonth == clu.func.IL.ClientReports.vars.nTaxPeriodIdIfFiscalYearForFullYear)
  {
    _L.bFullYearIsTHeDefaultOption = true;
  }

  _L.oaValues.push({
                      sValue: clu.func.IL.ClientReports.vars.nTaxPeriodIdIfFiscalYearForFullYear,
                      sLabel: 'form.InitialValues.Year.Yearly',
                      bIsDefault: _L.bFullYearIsTHeDefaultOption,
                      bMustBeTranslated: true
                    });

  _L.oCustomActionResults = {
                              oaValues: _L.oaValues,
                              bIsSuccess: true
                            }

  return _L.oCustomActionResults;
}

clu.func.IL.ClientReports.getEndMonthFilterValues = function(_P)
{
  var _L = {};

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getEndMonthFilterValues_unoff',
                                          sLogMessage: 'Going to extract periods of the year: _P.nYear: ' + _P.nYear + ' _P.nIdSubsidiary: ' + _P.nIdSubsidiary + ' _P.nStartMonth: ' + _P.nStartMonth});

  nlapiLogExecution("AUDIT","getEndMonthFilterValues duplicatePeriods","_P: " + JSON.stringify(_P));

  _L.oaTaxPeriodsOfThisYear = clu.func.IL.ClientReports.getTaxPeriodWhichStartsInThisYear_VatRegister({nCurrentYear: _P.nYear, nIdSubsidiary: _P.nIdSubsidiary});

  if (_P.nIdSubsidiary != clu.func.IL.ClientReports.vars.nSubsidiaryIdIfNotOneWorld)
  {
    _L.oIALConfiguration = clu.func.IL.fwconfig.getIALConfiguration({nIdSubsidiary: _P.nIdSubsidiary});
  }
  else
  {
    _L.oIALConfiguration = clu.func.IL.fwconfig.getIALConfiguration();
  }
  _L.bUseOneWorld = _L.oIALConfiguration.bUseOneWorld;
  _L.bVatStm_Monthly = _L.oIALConfiguration.bVatStm_Monthly;

  // getEndMonthFilterValues
  _L.oaMandatoryTaxPeriodsOfThisYear = clu.func.IL.ClientReports.getSubsidiaryPeriodsOfThisYear({
                                                                                                      oaTaxPeriodsOfThisYear: _L.oaTaxPeriodsOfThisYear,
                                                                                                      bVatStm_Monthly: _L.bVatStm_Monthly
                                                                                                   });

  _L.oaValues = [];

  if (_P.nStartMonth < 12)
  {
    _L.oaValues.push({
                      sValue: -1,
                      sLabel: 'form.InitialValues.Year.SelectEndMonth',
                      bIsDefault: true,
                      bMustBeTranslated: true
                    });
  }

  for (_L.iCountTaxPeriodsOfThisYear = 0; _L.iCountTaxPeriodsOfThisYear < _L.oaMandatoryTaxPeriodsOfThisYear.length; _L.iCountTaxPeriodsOfThisYear ++)
  {
    _L.oTaxPeriod = _L.oaMandatoryTaxPeriodsOfThisYear[_L.iCountTaxPeriodsOfThisYear];

    for (_L.iCountMonthsOfThePeriod = 0; _L.iCountMonthsOfThePeriod < _L.oTaxPeriod.naMonthsOfThePeriod.length; _L.iCountMonthsOfThePeriod++)
    {
      _L.sMonthName = clu.func.IL.ClientReports.getMonthNameFromNumber({nMonthNumber: _L.oTaxPeriod.naMonthsOfThePeriod[_L.iCountMonthsOfThePeriod]});

      if (!_L.bVatStm_Monthly)
      {
        _L.sPeriodLabel = _L.oTaxPeriod.sTaxPeriodName + ' - ' + _L.sMonthName + ' ' + _L.oTaxPeriod.nStartDateYear;
      }
      else
      {
        _L.sPeriodLabel = _L.oTaxPeriod.sTaxPeriodName;
      }

      clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getEndMonthFilterValues_unoff',
                                               sLogMessage: 'Checking if current extracted month ' + _L.oTaxPeriod.naMonthsOfThePeriod[_L.iCountMonthsOfThePeriod]  + ' is >= _P.nStartMonth: ' + _P.nStartMonth + ' IF YES I LL ADD THIS OPTIONS'});

      if (_L.oTaxPeriod.naMonthsOfThePeriod[_L.iCountMonthsOfThePeriod] >= _P.nStartMonth)
      {
        _L.oaValues.push({
                            sValue: _L.oTaxPeriod.naMonthsOfThePeriod[_L.iCountMonthsOfThePeriod],
                            sLabel: _L.sPeriodLabel,
                            bIsDefault: false,
                            bMustBeTranslated: false
                          });
      }
    }
  }

  _L.bFullYearIsTHeDefaultOption = false;
  if (_P.nStartMonth == 12)
  {
    _L.bFullYearIsTHeDefaultOption = true;
  }

  _L.oaValues.push({
                      sValue: 12,
                      // NB_AR: dato che non esisteranno mai piu' di 12 mesi (a meno che non cambi il mondo e con esso il calendario gregoriano)
                      // abuso di questo valore per indicare tutto l'anno
                      sLabel: 'form.InitialValues.Year.Yearly',
                      bIsDefault: _L.bFullYearIsTHeDefaultOption,
                      bMustBeTranslated: true
                    });

  _L.oCustomActionResults = {
                              oaValues: _L.oaValues,
                              bIsSuccess: true
                            };

  return _L.oCustomActionResults;
}


clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues = function(_P)
{
  var _L = {};

  _L.oaValues = [];

  // estraggo tutti i record presenti nel registro IVA per questa subsidiary
  _L.oaRstGeneralLedgerSearchFilters = new Array();

  _L.sIdSubsidiaryFiscalCalendar = null;

  if (typeof(_P) != 'undefined' && typeof(_P.nIdSubsidiary) != 'undefined' && (!isNaN(parseInt(_P.nIdSubsidiary))))
  {
    if (_P.nIdSubsidiary != clu.func.IL.ClientReports.vars.nSubsidiaryIdIfNotOneWorld)
    {
      clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
                                              sLogMessage: 'Adding filter from _P.nIdSubsidiary: ' + _P.nIdSubsidiary});

      _L.oRecSubsidiary = nlapiLoadRecord(clu.tab.FW.Subsidiary.id, _P.nIdSubsidiary);
      _L.sIdSubsidiaryFiscalCalendar = _L.oRecSubsidiary.getFieldValue(clu.tab.FW.Subsidiary.fields.FiscalCalendar.id);


      _L.oaRstGeneralLedgerSearchFilters.push(new nlobjSearchFilter(clu.tab.IL.GeneralLedger.fields.Subsidiary.id, null, 'is', _P.nIdSubsidiary));
    }
    else
    {
      clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
                                              sLogMessage: 'NOT Adding filter nIdSubsidiary: ' + _P.nIdSubsidiary + ' cause env is not OW'});
    }
  }
  else
  {
    _L.oaValues.push({
                        sValue: 0,
                        sLabel: 'form.InitialValues.Year.anErrorOccurred',
                        bIsDefault: true,
                        bMustBeTranslated: true,
                        bDefinitiveVersionCanBeSaved: false,
                        bDefinitiveVersionCanBeLoaded: false,
                        bUnofficialVersionCanBePrinted: false
                     });

    _L.oCustomActionResults = {
                                oaValues: _L.oaValues,
                                bIsSuccess: false
                              }

    return _L.oCustomActionResults;
  }

  // se la feature non e' abilitata valorizzo a null sIdSubsidiaryFiscalCalendar (che viene passata alla AccountingPeriod.proxy.getRecord
  // in questo modo, se la feature non e' abilitata non verra' utilizzato alcun filtro sul fiscal calendar
  if (!nlapiGetContext().getFeature('multiplecalendars'))
  {
    _L.sIdSubsidiaryFiscalCalendar = null
  }
  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
                                          sLogMessage: 'estraggo tutti gli anni presenti nella piattaforma come tax periods con questo ID fiscal calendar: ' + _L.sIdSubsidiaryFiscalCalendar});

  // estraggo tutti gli anni presenti nella piattaforma come accounting periods
  _L.oMapIdColonneOrderBy = {};
  _L.oMapIdColonneOrderBy[clu.tab.FW.AccountingPeriod.fields.StartDate.id] = 'ASC';
  _L.oMapIdColonneOrderBy[clu.tab.FW.AccountingPeriod.fields.EndDate.id] = 'ASC';

  _L.oaRstAccountingPeriodsYears = clu.tab.FW.AccountingPeriod.proxy.getRecord({sIsYear: clu.cnst.checkbox.checked,
                                                                                   nIdFiscalCalendar: _L.sIdSubsidiaryFiscalCalendar,
                                                                                   oMapIdColonneOrderBy: _L.oMapIdColonneOrderBy});

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
                                          sLogMessage: 'estraggo tutti i record presenti nel GL per questa subsidiary'});

  _L.oaRstGeneralLedgerSearchFilters.push(new nlobjSearchFilter(clu.tab.IL.GeneralLedger.fields.Inactive.id, null, 'is', clu.cnst.checkbox.unchecked));
  _L.oaRstGeneralLedgerSearchFilters.push(new nlobjSearchFilter(clu.tab.IL.GeneralLedger.fields.Type.id, null, 'isnot', clu.tab.IL.GeneralLedger.fields.Type.values.UnOfficial));

  _L.oaRstGeneralLedgerSearchCols = [new nlobjSearchColumn(clu.tab.IL.GeneralLedger.fields.id.id),
                                      new nlobjSearchColumn(clu.tab.IL.GeneralLedger.fields.Year.id),
                                      new nlobjSearchColumn(clu.tab.IL.GeneralLedger.fields.Status.id),
                                      new nlobjSearchColumn(clu.tab.IL.GeneralLedger.fields.name.id),
                                      new nlobjSearchColumn(clu.tab.IL.GeneralLedger.fields.Type.id),
                                      new nlobjSearchColumn('custrecord_clu_il26_8'),
                                      new nlobjSearchColumn('custrecord_clu_il26_9')];

  _L.oaRstGeneralLedger = nlapiSearchRecord(clu.tab.IL.GeneralLedger.id,null,_L.oaRstGeneralLedgerSearchFilters,_L.oaRstGeneralLedgerSearchCols);

	if (_L.oaRstGeneralLedger == null)
	{
		_L.oaRstGeneralLedger = [];
	}

  _L.oMapYearStatusGeneralLedger = {}

  for(_L.iCountRstVatRegisters = 0; _L.iCountRstVatRegisters < _L.oaRstGeneralLedger.length; _L.iCountRstVatRegisters++)
  {
    _L.sVatRegisterYear = _L.oaRstGeneralLedger[_L.iCountRstVatRegisters].getValue(clu.tab.IL.GeneralLedger.fields.Year.id);
    _L.sStartMonth = _L.oaRstGeneralLedger[_L.iCountRstVatRegisters].getValue('custrecord_clu_il26_8');
    _L.sEndMonth = _L.oaRstGeneralLedger[_L.iCountRstVatRegisters].getValue('custrecord_clu_il26_9');
    _L.sVatRegisterId = _L.oaRstGeneralLedger[_L.iCountRstVatRegisters].getValue(clu.tab.IL.GeneralLedger.fields.id.id);
    _L.sVatRegisterName = _L.oaRstGeneralLedger[_L.iCountRstVatRegisters].getValue(clu.tab.IL.GeneralLedger.fields.name.id);
    _L.sVatRegisterStatus = _L.oaRstGeneralLedger[_L.iCountRstVatRegisters].getValue(clu.tab.IL.GeneralLedger.fields.Status.id);
    _L.sType = _L.oaRstGeneralLedger[_L.iCountRstVatRegisters].getValue(clu.tab.IL.GeneralLedger.fields.Type.id);

    if (typeof(_L.oMapYearStatusGeneralLedger[_L.sVatRegisterYear]) == 'undefined')
    {
      _L.oMapYearStatusGeneralLedger[_L.sVatRegisterYear] = [];
      _L.oMapYearStatusGeneralLedger[_L.sVatRegisterYear].push({
                                                                  sVatRegisterId: _L.sVatRegisterId,
                                                                  sVatRegisterName: _L.sVatRegisterName,
                                                                  sVatRegisterStatus: _L.sVatRegisterStatus,
                                                                  sType: _L.sType,
                                                                  sStartMonth: _L.sStartMonth,
        sEndMonth: _L.sEndMonth
                                                                });
    }
    else
    {
      _L.oMapYearStatusGeneralLedger[_L.sVatRegisterYear].push({
                                                                  sVatRegisterId: _L.sVatRegisterId,
                                                                  sVatRegisterName: _L.sVatRegisterName,
                                                                  sVatRegisterStatus: _L.sVatRegisterStatus,
                                                                  sType: _L.sType,
        sStartMonth: _L.sStartMonth,
        sEndMonth: _L.sEndMonth
                                                                });
    }
  }

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
                                           sLogMessage: 'Got oMapYearStatusGeneralLedger: ' + JSON.stringify(_L.oMapYearStatusGeneralLedger)});


  _L.oaDistinctYearsValues = [];

  for(_L.iCountRstAccountingPeriodsYears = 0; _L.iCountRstAccountingPeriodsYears < _L.oaRstAccountingPeriodsYears.length; _L.iCountRstAccountingPeriodsYears++)
  {
    _L.sYearGotByPeriodStartDate = '' + nlapiStringToDate(_L.oaRstAccountingPeriodsYears[_L.iCountRstAccountingPeriodsYears].getValue(clu.tab.FW.AccountingPeriod.fields.StartDate.id)).getFullYear();
    _L.sYearGotByPeriodEndDate = '' + nlapiStringToDate(_L.oaRstAccountingPeriodsYears[_L.iCountRstAccountingPeriodsYears].getValue(clu.tab.FW.AccountingPeriod.fields.EndDate.id)).getFullYear();
    _L.sAccPeriodName = _L.oaRstAccountingPeriodsYears[_L.iCountRstAccountingPeriodsYears].getValue(clu.tab.FW.AccountingPeriod.fields.PeriodName.id)
    _L.sIdAccPeriod = _L.oaRstAccountingPeriodsYears[_L.iCountRstAccountingPeriodsYears].getValue(clu.tab.FW.AccountingPeriod.fields.id.id)



    _L.oaDistinctYearsValues.push({sStartYear: _L.sYearGotByPeriodStartDate, sEndYear: _L.sYearGotByPeriodEndDate, sAccPeriodName: _L.sAccPeriodName, sIdAccPeriod: _L.sIdAccPeriod});

  }

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
                                           sLogMessage: 'Got oaDistinctYearsValues: ' + JSON.stringify(_L.oaDistinctYearsValues)});

  if (_P.nIdSubsidiary != clu.func.IL.ClientReports.vars.nSubsidiaryIdIfNotOneWorld)
  {

    _L.oIALConfiguration = clu.func.IL.fwconfig.getIALConfiguration({nIdSubsidiary: _P.nIdSubsidiary});
  }
  else
  {

    _L.oIALConfiguration = clu.func.IL.fwconfig.getIALConfiguration();
  }


  _L.bUseOneWorld = _L.oIALConfiguration.bUseOneWorld;
  _L.bVatStm_Monthly = _L.oIALConfiguration.bVatStm_Monthly;
  _L.bIALIsActiveOnCurrentSubsidiary = _L.oIALConfiguration.bIALIsActiveOnCurrentSubsidiary;
  _L.bGenLedg_AllowFutureYear = _L.oIALConfiguration.bGenLedg_AllowFutureYear;
  _L.bGenLedg_AllowCurrentYear = _L.oIALConfiguration.bGenLedg_AllowCurrentYear;

  if (!_L.bIALIsActiveOnCurrentSubsidiary)
  {
    _L.oaValues.push({
                        sValue: 0,
                        sLabel: 'form.InitialValues.Year.SubsidiaryNotEnabled',
                        bIsDefault: true,
                        bMustBeTranslated: true,
                        bDefinitiveVersionCanBeSaved: false,
                        bDefinitiveVersionCanBeLoaded: false,
                        bProvisionalVersionCanBePrinted: false,
                        nIdRecord: 0
                     });

    _L.oCustomActionResults = {
                                oaValues: _L.oaValues,
                                bIsSuccess: true
                              }

    return _L.oCustomActionResults;
  }

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
                                           sLogMessage: 'Going to loop oaDistinctYearsValues'});

  for(_L.iCountRstAccountingPeriodsYears = 0; _L.iCountRstAccountingPeriodsYears < _L.oaDistinctYearsValues.length; _L.iCountRstAccountingPeriodsYears++)
  {

    _L.nCurrentStartYearValue = clu.func.FW.number.safeParseInt(_L.oaDistinctYearsValues[_L.iCountRstAccountingPeriodsYears].sStartYear);
    _L.nCurrentEndYearValue = clu.func.FW.number.safeParseInt(_L.oaDistinctYearsValues[_L.iCountRstAccountingPeriodsYears].sEndYear);

    _L.nCurrentYearValue = clu.func.FW.number.safeParseInt(_L.oaDistinctYearsValues[_L.iCountRstAccountingPeriodsYears].sStartYear);
    _L.sIdAccPeriod = clu.func.FW.number.safeParseInt(_L.oaDistinctYearsValues[_L.iCountRstAccountingPeriodsYears].sIdAccPeriod);

    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
                                             sLogMessage: 'Working on sIdAccPeriod: ' +_L.sIdAccPeriod});

    if (_L.nCurrentStartYearValue > new Date().getFullYear() && _L.nCurrentEndYearValue > new Date().getFullYear())
    {
      if (!_L.bGenLedg_AllowFutureYear)
      {
        clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
                                                 sLogMessage: 'Skipping year (> current)'});

        continue;
      }
    }

    _L.sCurrentYearLabel = _L.oaDistinctYearsValues[_L.iCountRstAccountingPeriodsYears].sYear;

    if (_L.nCurrentStartYearValue != _L.nCurrentEndYearValue)
    {
      _L.sCurrentAccPeriodYearLabel = _L.oaDistinctYearsValues[_L.iCountRstAccountingPeriodsYears].sAccPeriodName + ' - ' + _L.nCurrentStartYearValue + '-' + _L.nCurrentEndYearValue;
    }
    else
    {
      _L.sCurrentAccPeriodYearLabel = _L.oaDistinctYearsValues[_L.iCountRstAccountingPeriodsYears].sAccPeriodName + ' - ' + _L.nCurrentStartYearValue;
    }

    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
                                             sLogMessage: 'Got label for this year sCurrentAccPeriodYearLabel: ' +_L.sCurrentAccPeriodYearLabel});

    if(typeof(_L.oMapYearStatusGeneralLedger[_L.sIdAccPeriod]) == 'undefined')
    {
      _L.bThisStartYearCanBeDefinitivePrinted = clu.func.IL.ClientReports.thisYearCanBeDefinitivePrinted({nCurrentYearValue: _L.nCurrentStartYearValue,
                                                                                                            bVatReg_AllowCurrentYear: _L.bGenLedg_AllowCurrentYear});

      // NB_AR: in questo modo, per anno corrente, si intende solo l'anno di partenza
      // clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
      //                                          sLogMessage: 'Got bThisStartYearCanBeDefinitivePrinted: ' +_L.bThisStartYearCanBeDefinitivePrinted});
      //
      // _L.bThisEndYearCanBeDefinitivePrinted = clu.func.IL.ClientReports.thisYearCanBeDefinitivePrinted({nCurrentYearValue: _L.nCurrentEndYearValue,
      //                                                                                                       bVatReg_AllowCurrentYear: _L.bGenLedg_AllowCurrentYear});
      //
      // clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
      //                                          sLogMessage: 'Got bThisEndYearCanBeDefinitivePrinted: ' +_L.bThisEndYearCanBeDefinitivePrinted});

      _L.bThisYearCanBeDefinitivePrinted = _L.bThisStartYearCanBeDefinitivePrinted; // && _L.bThisEndYearCanBeDefinitivePrinted;

      clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
                                               sLogMessage: 'Got _L.bThisStartYearCanBeDefinitivePrinted: ' + _L.bThisStartYearCanBeDefinitivePrinted + '_L.bThisEndYearCanBeDefinitivePrinted: ' + _L.bThisEndYearCanBeDefinitivePrinted + ' - _L.bThisYearCanBeDefinitivePrinted: ' + _L.bThisYearCanBeDefinitivePrinted + ' - for year: ' + _L.nCurrentYearValue});

      if (_L.bThisYearCanBeDefinitivePrinted)
      {
        _L.bDefinitiveVersionCanBeSaved = true;
        _L.bDefinitiveVersionCanBeLoaded = false;
        _L.bUnofficialVersionCanBePrinted = true;

        _L.oOptionValue = {
                            sValue: _L.sIdAccPeriod,
                            sLabel: _L.sCurrentAccPeriodYearLabel + ' - Definitive version creation available',
                            bIsDefault: false,
                            bMustBeTranslated: false,
                            bDefinitiveVersionCanBeSaved: _L.bDefinitiveVersionCanBeSaved,
                            bDefinitiveVersionCanBeLoaded: _L.bDefinitiveVersionCanBeLoaded,
                            bUnofficialVersionCanBePrinted: _L.bUnofficialVersionCanBePrinted,
                            nIdRecord: 0
                         }
      }
      else
      {
        _L.bDefinitiveVersionCanBeSaved = false;
        _L.bDefinitiveVersionCanBeLoaded = false;
        _L.bUnofficialVersionCanBePrinted = true;

        _L.oOptionValue = {
                            sValue: _L.sIdAccPeriod,
                            sLabel: _L.sCurrentAccPeriodYearLabel + ' - Wait next year for print definitive version',
                            bIsDefault: false,
                            bMustBeTranslated: false,
                            bDefinitiveVersionCanBeSaved: _L.bDefinitiveVersionCanBeSaved,
                            bDefinitiveVersionCanBeLoaded: _L.bDefinitiveVersionCanBeLoaded,
                            bUnofficialVersionCanBePrinted: _L.bUnofficialVersionCanBePrinted,
                            nIdRecord: 0
                         }

      }

      //clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
      //                                        sLogMessage: '3.a) Got this option value from not record year: ' + JSON.stringify(_L.oOptionValue)});

      _L.oaValues.push(_L.oOptionValue);

      //clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
      //                                         sLogMessage: '4.a) End, current _L.oaValues: ' + JSON.stringify(_L.oaValues)});
    }
    else
    {

      //clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
      //                                         sLogMessage: '2.b) YES, record exist: ' + JSON.stringify(_L.oMapYearStatusGeneralLedger[_L.sCurrentYearLabel]) + ' - length: ' + _L.oMapYearStatusGeneralLedger[_L.sCurrentYearLabel].length});

      for(_L.iCountVatRegisterRecords = 0; _L.iCountVatRegisterRecords < _L.oMapYearStatusGeneralLedger[_L.sIdAccPeriod].length; _L.iCountVatRegisterRecords++)
      {
        _L.bAddOptionValue = false;
        switch(_L.oMapYearStatusGeneralLedger[_L.sIdAccPeriod][_L.iCountVatRegisterRecords].sVatRegisterStatus)
        {
          case clu.tab.IL.VATRegister.fields.Status.values.Creating:
            _L.nCurrentYearValue = 0;
            _L.sCurrentYearNewLabel = _L.sCurrentAccPeriodYearLabel + ' - Creating (Reload app for work in this year)'
            _L.bAddOptionValue = true;

            _L.bDefinitiveVersionCanBeSaved = false;
            _L.bDefinitiveVersionCanBeLoaded = false;
            _L.bUnofficialVersionCanBePrinted = false;
            _L.nIdRecord = 0;
          break;

          case clu.tab.IL.VATRegister.fields.Status.values.Printing:
            _L.nCurrentYearValue = 0;
            _L.sCurrentYearNewLabel = _L.sCurrentAccPeriodYearLabel + ' - Printing (Reload app for work in this year)'
            _L.bAddOptionValue = true;

            _L.bDefinitiveVersionCanBeSaved = false;
            _L.bDefinitiveVersionCanBeLoaded = false;
            _L.bUnofficialVersionCanBePrinted = false;
            _L.nIdRecord = 0;
          break;

          case clu.tab.IL.VATRegister.fields.Status.values.OnHold:
            _L.nCurrentYearValue = 0;
            _L.sCurrentYearNewLabel = _L.sCurrentAccPeriodYearLabel + ' - Scheduled for printing (Reload app for work in this year)'
            _L.bAddOptionValue = true;

            _L.bDefinitiveVersionCanBeSaved = false;
            _L.bDefinitiveVersionCanBeLoaded = false;
            _L.bUnofficialVersionCanBePrinted = false;
            _L.nIdRecord = 0;
          break;

          case clu.tab.IL.VATRegister.fields.Status.values.PrintedOK:

            var sStartMonth = _L.oMapYearStatusGeneralLedger[_L.sIdAccPeriod][_L.iCountVatRegisterRecords].sStartMonth;
            var sEndMonth = _L.oMapYearStatusGeneralLedger[_L.sIdAccPeriod][_L.iCountVatRegisterRecords].sEndMonth;


            var periodLabel;
              if (sStartMonth != sEndMonth)
              {
                periodLabel = sStartMonth + ' ' + sEndMonth;
              }
              else
              {
                periodLabel = sStartMonth;
              }


            _L.nCurrentYearValue = _L.sIdAccPeriod;
            _L.sCurrentYearNewLabel = _L.sCurrentAccPeriodYearLabel + ' - ' + periodLabel +  ' - Load PDF definitive version or Reprint'
            _L.bAddOptionValue = true;

            _L.bDefinitiveVersionCanBeSaved = true;
            _L.bDefinitiveVersionCanBeLoaded = true;
            _L.bUnofficialVersionCanBePrinted = true;
            _L.nIdRecord = _L.oMapYearStatusGeneralLedger[_L.sIdAccPeriod][_L.iCountVatRegisterRecords].sVatRegisterId;
          break;

          case clu.tab.IL.VATRegister.fields.Status.values.PrintedError:
            _L.nCurrentYearValue = 0;
            _L.sCurrentYearNewLabel = _L.sCurrentAccPeriodYearLabel + ' - An error occurred, please contact support';
            _L.bAddOptionValue = true;

            _L.bDefinitiveVersionCanBeSaved = false;
            _L.bDefinitiveVersionCanBeLoaded = false;
            _L.bUnofficialVersionCanBePrinted = false;
            _L.nIdRecord = 0;
          break;
        }

        _L.oOptionValue = {
                            sValue: _L.sIdAccPeriod,
                            sLabel: _L.sCurrentYearNewLabel,
                            bIsDefault: false,
                            bMustBeTranslated: false,
                            bDefinitiveVersionCanBeSaved: _L.bDefinitiveVersionCanBeSaved,
                            bDefinitiveVersionCanBeLoaded: _L.bDefinitiveVersionCanBeLoaded,
                            bUnofficialVersionCanBePrinted: _L.bUnofficialVersionCanBePrinted,
                            nIdRecord: _L.nIdRecord
                         }

        //clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
        //                                        sLogMessage: '3.b) Got this option value from record year: ' + JSON.stringify(_L.oOptionValue)});

        if (_L.bAddOptionValue)
        {
          _L.oaValues.push(_L.oOptionValue);
        }

      }

      //clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
      //                                        sLogMessage: '4.b) End, current _L.oaValues: ' + JSON.stringify(_L.oaValues)});

    }

  }

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getFiscalYearFilterSubsidiaryFilteredValues',
                                           sLogMessage: '6) End, adding default select option ' });

  _L.oaValues.push({
                      sValue: 0,
                      sLabel: 'form.InitialValues.Year.SelectYear',
                      bIsDefault: true,
                      bMustBeTranslated: true,
                      bDefinitiveVersionCanBeSaved: false,
                      bDefinitiveVersionCanBeLoaded: false,
                      bUnofficialVersionCanBePrinted: false,
                      nIdRecord: 0
                   });

  _L.oCustomActionResults = {
                              oaValues: _L.oaValues,
                              bIsSuccess: true
                            }

  return _L.oCustomActionResults;
}


clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues = function(_P)
{
  var _L = {};

  _L.oaValues = [];

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
                                          sLogMessage: 'estraggo tutti gli anni presenti nella piattaforma come tax periods'});
  // estraggo tutti gli anni presenti nella piattaforma come accounting periods
  _L.oMapIdColonneOrderBy = {};
  _L.oMapIdColonneOrderBy[clu.tab.FW.TaxPeriod.fields.StartDate.id] = 'ASC';
  _L.oMapIdColonneOrderBy[clu.tab.FW.TaxPeriod.fields.EndDate.id] = 'ASC';
  // TODO_AR_ACCPERIOD: cambiare in Accounting Periods
  _L.oaRstAccountingPeriodsYears = clu.tab.FW.AccountingPeriod.proxy.getRecord({sIsYear: clu.cnst.checkbox.checked,
                                                                                  oMapIdColonneOrderBy: _L.oMapIdColonneOrderBy});

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
                                          sLogMessage: 'estraggo tutti i record presenti nel registro IVA per questa subsidiary'});

  // estraggo tutti i record presenti nel registro IVA per questa subsidiary
  _L.oaRstVatRegistersSearchFilters = new Array();

  _L.oaRstVatRegistersSearchFilters.push(new nlobjSearchFilter(clu.tab.IL.VATRegister.fields.Inactive.id, null, 'is', clu.cnst.checkbox.unchecked));
  _L.oaRstVatRegistersSearchFilters.push(new nlobjSearchFilter(clu.tab.IL.VATRegister.fields.Type.id, null, 'isnot', clu.tab.IL.VATRegister.fields.Type.values.UnOfficial));

  if (typeof(_P) != 'undefined' && typeof(_P.nIdSubsidiary) != 'undefined' && (!isNaN(parseInt(_P.nIdSubsidiary))))
  {
    if (_P.nIdSubsidiary != clu.func.IL.ClientReports.vars.nSubsidiaryIdIfNotOneWorld)
    {
      clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
                                              sLogMessage: 'Adding filter from _P.nIdSubsidiary: ' + _P.nIdSubsidiary});
      _L.oaRstVatRegistersSearchFilters.push(new nlobjSearchFilter(clu.tab.IL.VATRegister.fields.Subsidiary.id, null, 'is', _P.nIdSubsidiary));
    }
    else
    {
      clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
                                              sLogMessage: 'NOT Adding filter nIdSubsidiary: ' + _P.nIdSubsidiary + ' cause env is not OW'});
    }
  }
  else
  {
    _L.oaValues.push({
                        sValue: 0,
                        sLabel: 'form.InitialValues.Year.anErrorOccurred',
                        bIsDefault: true,
                        bMustBeTranslated: true,
                        bDefinitiveVersionCanBeSaved: false,
                        bDefinitiveVersionCanBeLoaded: false,
                        bUnofficialVersionCanBePrinted: false
                     });

    _L.oCustomActionResults = {
                                oaValues: _L.oaValues,
                                bIsSuccess: false
                              }

    return _L.oCustomActionResults;
  }

  _L.oaRstVatRegistersSearchCols = [new nlobjSearchColumn(clu.tab.IL.VATRegister.fields.id.id),
                                    new nlobjSearchColumn(clu.tab.IL.VATRegister.fields.Year.id),
                                    new nlobjSearchColumn(clu.tab.IL.VATRegister.fields.Status.id),
                                    new nlobjSearchColumn(clu.tab.IL.VATRegister.fields.name.id),
                                    new nlobjSearchColumn('custrecord_clu_il20_8'),
                                    new nlobjSearchColumn('custrecord_clu_il20_9')];

  _L.oaRstVatRegisters = nlapiSearchRecord(clu.tab.IL.VATRegister.id,null,_L.oaRstVatRegistersSearchFilters,_L.oaRstVatRegistersSearchCols);

	if (_L.oaRstVatRegisters == null)
	{
		_L.oaRstVatRegisters = [];
	}

  _L.oMapYearStatusVatRegisters = {}

  for(_L.iCountRstVatRegisters = 0; _L.iCountRstVatRegisters < _L.oaRstVatRegisters.length; _L.iCountRstVatRegisters++)
  {
    _L.sVatRegisterYear = _L.oaRstVatRegisters[_L.iCountRstVatRegisters].getValue(clu.tab.IL.VATRegister.fields.Year.id);
    _L.sStartMonth = _L.oaRstVatRegisters[_L.iCountRstVatRegisters].getValue('custrecord_clu_il20_8');
    _L.sEndMonth = _L.oaRstVatRegisters[_L.iCountRstVatRegisters].getValue('custrecord_clu_il20_9');
    _L.sVatRegisterId = _L.oaRstVatRegisters[_L.iCountRstVatRegisters].getValue(clu.tab.IL.VATRegister.fields.id.id);
    _L.sVatRegisterName = _L.oaRstVatRegisters[_L.iCountRstVatRegisters].getValue(clu.tab.IL.VATRegister.fields.name.id);
    _L.sVatRegisterStatus = _L.oaRstVatRegisters[_L.iCountRstVatRegisters].getValue(clu.tab.IL.VATRegister.fields.Status.id);

    if (typeof(_L.oMapYearStatusVatRegisters[_L.sVatRegisterYear]) == 'undefined')
    {
      _L.oMapYearStatusVatRegisters[_L.sVatRegisterYear] = [];
      _L.oMapYearStatusVatRegisters[_L.sVatRegisterYear].push({
                                                                  sVatRegisterId: _L.sVatRegisterId,
                                                                  sVatRegisterName: _L.sVatRegisterName,
                                                                  sVatRegisterStatus: _L.sVatRegisterStatus,
                                                                  sStartMonth: _L.sStartMonth,
                                                                  sEndMonth : _L.sEndMonth
                                                                });
    }
    else
    {
      _L.oMapYearStatusVatRegisters[_L.sVatRegisterYear].push({sVatRegisterId: _L.sVatRegisterId,
                                                               sVatRegisterName: _L.sVatRegisterName,
                                                               sVatRegisterStatus: _L.sVatRegisterStatus,
                                                               sStartMonth: _L.sStartMonth,
                                                               sEndMonth : _L.sEndMonth
                                                              });
    }
  }

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
                                           sLogMessage: 'Got oMapYearStatusVatRegisters: ' + JSON.stringify(_L.oMapYearStatusVatRegisters)});


  _L.oaDistinctYearsValues = [];

  for(_L.iCountRstAccountingPeriodsYears = 0; _L.iCountRstAccountingPeriodsYears < _L.oaRstAccountingPeriodsYears.length; _L.iCountRstAccountingPeriodsYears++)
  {
    _L.sYearGotByPeriodStartDate = '' + nlapiStringToDate(_L.oaRstAccountingPeriodsYears[_L.iCountRstAccountingPeriodsYears].getValue(clu.tab.FW.TaxPeriod.fields.StartDate.id)).getFullYear();
    _L.sYearGotByPeriodEndDate = '' + nlapiStringToDate(_L.oaRstAccountingPeriodsYears[_L.iCountRstAccountingPeriodsYears].getValue(clu.tab.FW.TaxPeriod.fields.EndDate.id)).getFullYear();

    if (_L.oaDistinctYearsValues.indexOf(_L.sYearGotByPeriodStartDate) < 0)
    {
      _L.oaDistinctYearsValues.push(_L.sYearGotByPeriodStartDate);
    }

    if (_L.oaDistinctYearsValues.indexOf(_L.sYearGotByPeriodEndDate) < 0)
    {
      _L.oaDistinctYearsValues.push(_L.sYearGotByPeriodEndDate);
    }
  }

  if (_P.nIdSubsidiary != clu.func.IL.ClientReports.vars.nSubsidiaryIdIfNotOneWorld)
  {
    _L.oaRstVatSettlement = clu.tab.IL.VATSettlement.proxy.getRecord({nIdSubsidiary: _P.nIdSubsidiary,
                                                                      saIdColonneEstrazione: [clu.tab.IL.VATSettlement.fields.TaxPeriod.id,
                                                                                              clu.tab.IL.VATSettlement.fields.Status.id,
                                                                                              clu.tab.IL.VATSettlement.fields.Operation.id]});

    _L.oIALConfiguration = clu.func.IL.fwconfig.getIALConfiguration({nIdSubsidiary: _P.nIdSubsidiary});
  }
  else
  {
    _L.oaRstVatSettlement = clu.tab.IL.VATSettlement.proxy.getRecord({saIdColonneEstrazione: [clu.tab.IL.VATSettlement.fields.TaxPeriod.id,
                                                                                              clu.tab.IL.VATSettlement.fields.Status.id,
                                                                                              clu.tab.IL.VATSettlement.fields.Operation.id]});

    _L.oIALConfiguration = clu.func.IL.fwconfig.getIALConfiguration();
  }


  _L.bUseOneWorld = _L.oIALConfiguration.bUseOneWorld;
  _L.bVatStm_Monthly = _L.oIALConfiguration.bVatStm_Monthly;
  _L.bIALIsActiveOnCurrentSubsidiary = _L.oIALConfiguration.bIALIsActiveOnCurrentSubsidiary;
  _L.bVatReg_AllowFutureYear = _L.oIALConfiguration.bVatReg_AllowFutureYear;
  _L.bVatReg_AllowCurrentYear = _L.oIALConfiguration.bVatReg_AllowCurrentYear;

  if (!_L.bIALIsActiveOnCurrentSubsidiary)
  {
    _L.oaValues.push({
                        sValue: 0,
                        sLabel: 'form.InitialValues.Year.SubsidiaryNotEnabled',
                        bIsDefault: true,
                        bMustBeTranslated: true,
                        bDefinitiveVersionCanBeSaved: false,
                        bDefinitiveVersionCanBeLoaded: false,
                        bProvisionalVersionCanBePrinted: false,
                        nIdRecord: 0
                     });

    _L.oCustomActionResults = {
                                oaValues: _L.oaValues,
                                bIsSuccess: true
                              }

    return _L.oCustomActionResults;
  }

  for(_L.iCountRstAccountingPeriodsYears = 0; _L.iCountRstAccountingPeriodsYears < _L.oaDistinctYearsValues.length; _L.iCountRstAccountingPeriodsYears++)
  {

    _L.nCurrentYearValue = clu.func.FW.number.safeParseInt(_L.oaDistinctYearsValues[_L.iCountRstAccountingPeriodsYears]);

    if (_L.nCurrentYearValue > new Date().getFullYear())
    {
      if (!_L.bVatReg_AllowFutureYear)
      {
        continue;
      }
    }

    _L.sCurrentYearLabel = _L.oaDistinctYearsValues[_L.iCountRstAccountingPeriodsYears];

    //clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
    //                                         sLogMessage: '1) Checking iF this year exist in Vat Register Records: ' + _L.sCurrentYearLabel});

    _L.oaTaxPeriodsOfThisYear = clu.func.IL.ClientReports.getTaxPeriodWhichStartsInThisYear({nCurrentYear: _L.nCurrentYearValue});

    // getYearFilterSubsidiaryFilteredValues
    _L.oaMandatoryTaxPeriodsOfThisYear = clu.func.IL.ClientReports.getSubsidiaryPeriodsOfThisYear({
                                                                                                        oaTaxPeriodsOfThisYear: _L.oaTaxPeriodsOfThisYear,
                                                                                                        bVatStm_Monthly: _L.bVatStm_Monthly
                                                                                                     });


    _L.bThisYearHaveAllVatSettlementsEXT = clu.func.IL.ClientReports.thisYearHaveAllVatSettlementsStored({oaRstVatSettlement: _L.oaRstVatSettlement,
                                                                                                          oaMandatoryTaxPeriodsOfThisYear: _L.oaMandatoryTaxPeriodsOfThisYear});
    _L.bThisYearHaveAllVatSettlements = _L.bThisYearHaveAllVatSettlementsEXT.bThisYearHaveAllVatSettlements;
    _L.bVatSettlementWasDonePerTaxPeriods = _L.bThisYearHaveAllVatSettlementsEXT.bVatSettlementWasDonePerTaxPeriods;
    if(typeof(_L.oMapYearStatusVatRegisters[_L.sCurrentYearLabel]) == 'undefined')
    {
      //clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
      //                                         sLogMessage: '2.a) NO, record not exist'});



      _L.bThisYearCanBeDefinitivePrinted = clu.func.IL.ClientReports.thisYearCanBeDefinitivePrinted({nCurrentYearValue: _L.nCurrentYearValue,
                                                                                                       bVatReg_AllowCurrentYear: _L.bVatReg_AllowCurrentYear});

      clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
                                               sLogMessage: 'Got bThisYearHaveAllVatSettlements: ' + _L.bThisYearHaveAllVatSettlements + ' - _L.bThisYearCanBeDefinitivePrinted: ' + _L.bThisYearCanBeDefinitivePrinted + ' - for year: ' + _L.nCurrentYearValue});

      if (_L.bThisYearCanBeDefinitivePrinted)
      {
        _L.bDefinitiveVersionCanBeSaved = true;
        _L.bDefinitiveVersionCanBeLoaded = false;
        _L.bUnofficialVersionCanBePrinted = true;

        _L.oOptionValue = {
                            sValue: _L.nCurrentYearValue,
                            sLabel: _L.sCurrentYearLabel + ' - Definitive version creation available',
                            bIsDefault: false,
                            bMustBeTranslated: false,
                            bDefinitiveVersionCanBeSaved: _L.bDefinitiveVersionCanBeSaved,
                            bDefinitiveVersionCanBeLoaded: _L.bDefinitiveVersionCanBeLoaded,
                            bUnofficialVersionCanBePrinted: _L.bUnofficialVersionCanBePrinted,
                            nIdRecord: 0,
                            bVatSettlementWasDonePerTaxPeriods:_L.bVatSettlementWasDonePerTaxPeriods
                         }
      }
      else
      {
        _L.bDefinitiveVersionCanBeSaved = false;
        _L.bDefinitiveVersionCanBeLoaded = false;
        _L.bUnofficialVersionCanBePrinted = true;
          _L.oOptionValue = {
                              sValue: _L.nCurrentYearValue,
                              sLabel: _L.sCurrentYearLabel + ' - Wait next year for print definitive version',
                              bIsDefault: false,
                              bMustBeTranslated: false,
                              bDefinitiveVersionCanBeSaved: _L.bDefinitiveVersionCanBeSaved,
                              bDefinitiveVersionCanBeLoaded: _L.bDefinitiveVersionCanBeLoaded,
                              bUnofficialVersionCanBePrinted: _L.bUnofficialVersionCanBePrinted,
                              nIdRecord: 0,
                              bVatSettlementWasDonePerTaxPeriods:_L.bVatSettlementWasDonePerTaxPeriods
                           }

      }

      //clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
      //                                        sLogMessage: '3.a) Got this option value from not record year: ' + JSON.stringify(_L.oOptionValue)});

      _L.oaValues.push(_L.oOptionValue);

      //clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
      //                                         sLogMessage: '4.a) End, current _L.oaValues: ' + JSON.stringify(_L.oaValues)});
    }
    else
    {

      //clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
      //                                         sLogMessage: '2.b) YES, record exist: ' + JSON.stringify(_L.oMapYearStatusVatRegisters[_L.sCurrentYearLabel]) + ' - length: ' + _L.oMapYearStatusVatRegisters[_L.sCurrentYearLabel].length});

      for(_L.iCountVatRegisterRecords = 0; _L.iCountVatRegisterRecords < _L.oMapYearStatusVatRegisters[_L.sCurrentYearLabel].length; _L.iCountVatRegisterRecords++)
      {
        _L.bAddOptionValue = false;
        switch(_L.oMapYearStatusVatRegisters[_L.sCurrentYearLabel][_L.iCountVatRegisterRecords].sVatRegisterStatus)
        {
          case clu.tab.IL.VATRegister.fields.Status.values.Creating:
            _L.nCurrentYearValue = 0;
            _L.sCurrentYearNewLabel = _L.sCurrentYearLabel + ' - Creating (Reload app for work in this year)'
            _L.bAddOptionValue = true;

            _L.bDefinitiveVersionCanBeSaved = false;
            _L.bDefinitiveVersionCanBeLoaded = false;
            _L.bUnofficialVersionCanBePrinted = false;
            _L.nIdRecord = 0;
          break;

          case clu.tab.IL.VATRegister.fields.Status.values.Printing:
            _L.nCurrentYearValue = 0;
            _L.sCurrentYearNewLabel = _L.sCurrentYearLabel + ' - Printing (Reload app for work in this year)'
            _L.bAddOptionValue = true;

            _L.bDefinitiveVersionCanBeSaved = false;
            _L.bDefinitiveVersionCanBeLoaded = false;
            _L.bUnofficialVersionCanBePrinted = false;
            _L.nIdRecord = 0;
          break;

          case clu.tab.IL.VATRegister.fields.Status.values.OnHold:
            _L.nCurrentYearValue = 0;
            _L.sCurrentYearNewLabel = _L.sCurrentYearLabel + ' - Scheduled for printing (Reload app for work in this year)'
            _L.bAddOptionValue = true;

            _L.bDefinitiveVersionCanBeSaved = false;
            _L.bDefinitiveVersionCanBeLoaded = false;
            _L.bUnofficialVersionCanBePrinted = false;
            _L.nIdRecord = 0;
          break;

          case clu.tab.IL.VATRegister.fields.Status.values.PrintedOK:
            var sStartMonth = _L.oMapYearStatusVatRegisters[_L.sCurrentYearLabel][_L.iCountVatRegisterRecords].sStartMonth;
            var sEndMonth = _L.oMapYearStatusVatRegisters[_L.sCurrentYearLabel][_L.iCountVatRegisterRecords].sEndMonth;


            var periodLabel;
            if (sStartMonth != sEndMonth)
            {
              periodLabel = sStartMonth + ' ' + sEndMonth;
            }
            else
            {
              periodLabel = sStartMonth;
            }

            _L.nCurrentYearValue = _L.nCurrentYearValue;
            _L.sCurrentYearNewLabel = _L.sCurrentYearLabel + ' - ' + periodLabel +  ' - Load PDF definitive version or Reprint'
            _L.bAddOptionValue = true;

            _L.bDefinitiveVersionCanBeSaved = true;
            _L.bDefinitiveVersionCanBeLoaded = true;
            _L.bUnofficialVersionCanBePrinted = true;
            _L.nIdRecord = _L.oMapYearStatusVatRegisters[_L.sCurrentYearLabel][_L.iCountVatRegisterRecords].sVatRegisterId
          break;

          case clu.tab.IL.VATRegister.fields.Status.values.PrintedError:
            _L.nCurrentYearValue = 0;
            _L.sCurrentYearNewLabel = _L.sCurrentYearLabel + ' - An error occurred, please contact support'
            _L.bAddOptionValue = true;

            _L.bDefinitiveVersionCanBeSaved = false;
            _L.bDefinitiveVersionCanBeLoaded = false;
            _L.bUnofficialVersionCanBePrinted = false;
            _L.nIdRecord = 0;
          break;
        }

        _L.oOptionValue = {
                            sValue: _L.nCurrentYearValue,
                            sLabel: _L.sCurrentYearNewLabel,
                            bIsDefault: false,
                            bMustBeTranslated: false,
                            bDefinitiveVersionCanBeSaved: _L.bDefinitiveVersionCanBeSaved,
                            bDefinitiveVersionCanBeLoaded: _L.bDefinitiveVersionCanBeLoaded,
                            bUnofficialVersionCanBePrinted: _L.bUnofficialVersionCanBePrinted,
                            nIdRecord: _L.nIdRecord,
                            bVatSettlementWasDonePerTaxPeriods:_L.bVatSettlementWasDonePerTaxPeriods
                         };

        //clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
        //                                        sLogMessage: '3.b) Got this option value from record year: ' + JSON.stringify(_L.oOptionValue)});

        if (_L.bAddOptionValue)
        {
          _L.oaValues.push(_L.oOptionValue);
        }

      }

      //clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
      //                                        sLogMessage: '4.b) End, current _L.oaValues: ' + JSON.stringify(_L.oaValues)});

    }

  }

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
                                           sLogMessage: '6) End, adding default select option ' });

  _L.oaValues.push({
                      sValue: 0,
                      sLabel: 'form.InitialValues.Year.SelectYear',
                      bIsDefault: true,
                      bMustBeTranslated: true,
                      bDefinitiveVersionCanBeSaved: false,
                      bDefinitiveVersionCanBeLoaded: false,
                      bUnofficialVersionCanBePrinted: false,
                      nIdRecord: 0
                   });

  _L.oCustomActionResults = {
                              oaValues: _L.oaValues,
                              bIsSuccess: true
                            }

  return _L.oCustomActionResults;
}

//  =======================================================================================
//  Indica se a livello temporale l'anno in questione e' gia' finito o no e quindi il registro
//  IVA puo' essere stampato o no
//  =======================================================================================
clu.func.IL.ClientReports.thisYearCanBeDefinitivePrinted = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'nCurrentYearValue'},
                             {id: 'bVatReg_AllowCurrentYear'});

  if (_P.bVatReg_AllowCurrentYear)
  {
    if (_P.nCurrentYearValue <= new Date().getFullYear())
    {
      return true;
    }
    else
    {
      return false;
    }
  }
  else
  {
    if (_P.nCurrentYearValue < new Date().getFullYear())
    {
      return true;
    }
    else
    {
      return false;
    }
  }
}

//  =======================================================================================
//  Indica se tutte le liquidazioni obbligarorie che dovevano essere fatte sono state fatte oppure no (true/false)
//  =======================================================================================
clu.func.IL.ClientReports.thisYearHaveAllVatSettlementsStored = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'oaRstVatSettlement'},
                            {id: 'oaMandatoryTaxPeriodsOfThisYear'});

  _L.oMapVattSettlementsDone = {};

  // clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.thisYearHaveAllVatSettlementsStored',
  //                                          sLogMessage: 'Got oaMandatoryTaxPeriodsOfThisYear NO Vat Settl Info: ' + JSON.stringify(_P.oaMandatoryTaxPeriodsOfThisYear)});
  //
  // clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.thisYearHaveAllVatSettlementsStored',
  //                                          sLogMessage: 'Got oaRstVatSettlement: ' + JSON.stringify(_P.oaRstVatSettlement)});

  _L.sVATSettlementStatus="";
  _L.sVATSettlementOperation="";
  _L.bVatSettlementWasDonePerTaxPeriods = {};
  // metto a true i periodi obbligatori per i quali la liquidazione IVA definitiva e' stata fatta
  for (_L.iCountTaxPeriodsOfTheYear = 0; _L.iCountTaxPeriodsOfTheYear < _P.oaMandatoryTaxPeriodsOfThisYear.length; _L.iCountTaxPeriodsOfTheYear++)
  {

    for (_L.iCountVatSettlements = 0; _L.iCountVatSettlements < _P.oaRstVatSettlement.length; _L.iCountVatSettlements ++)
    {
      _L.oRecVatSettlement = _P.oaRstVatSettlement[_L.iCountVatSettlements];

      _L.sVATSettlementStatus = _L.oRecVatSettlement.getText(clu.tab.IL.VATSettlement.fields.Status.id);
      _L.sVATSettlementOperation = _L.oRecVatSettlement.getText(clu.tab.IL.VATSettlement.fields.Operation.id);
      // Estraggo solo le liquidazioni IVA in stato "DEFINITIVE" e "REVISED" con l'operation settato a "DEFINITIVE"
      if((_L.sVATSettlementStatus == clu.tab.IL.VATSettlement.fields.Status.texts.Definitive || _L.sVATSettlementStatus == clu.tab.IL.VATSettlement.fields.Status.texts.Revised) && _L.sVATSettlementOperation == clu.tab.IL.VATSettlement.fields.Operation.texts.CalculateDefinitive)
      {
        _L.nIdVatSettlementPeriod = clu.func.FW.number.safeParseInt(_L.oRecVatSettlement.getValue(clu.tab.IL.VATSettlement.fields.TaxPeriod.id));

        // clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.thisYearHaveAllVatSettlementsStored',
        //                                    sLogMessage: 'Checking if nIdVatSettlementPeriod: ' + _L.nIdVatSettlementPeriod + ' is == to _P.oaMandatoryTaxPeriodsOfThisYear[_L.iCountTaxPeriodsOfTheYear].nIdTaxPeriod: ' + _P.oaMandatoryTaxPeriodsOfThisYear[_L.iCountTaxPeriodsOfTheYear].nIdTaxPeriod});

        if (_P.oaMandatoryTaxPeriodsOfThisYear[_L.iCountTaxPeriodsOfTheYear].nIdTaxPeriod == _L.nIdVatSettlementPeriod)
        {

          _P.oaMandatoryTaxPeriodsOfThisYear[_L.iCountTaxPeriodsOfTheYear].bVatSettlementWasDone = true;
          break;
        }
      }
    }
  }

  // clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.thisYearHaveAllVatSettlementsStored',
  //                                          sLogMessage: 'Got oaMandatoryTaxPeriodsOfThisYear with VatSettl infos: ' + JSON.stringify(_P.oaMandatoryTaxPeriodsOfThisYear)});

  _L.bThisYearHaveAllVatSettlements = false
  for (_L.iCountTaxPeriodsOfTheYear = 0; _L.iCountTaxPeriodsOfTheYear < _P.oaMandatoryTaxPeriodsOfThisYear.length; _L.iCountTaxPeriodsOfTheYear++)
  {
    _L.bThisYearHaveAllVatSettlements = true
    if (!_P.oaMandatoryTaxPeriodsOfThisYear[_L.iCountTaxPeriodsOfTheYear].bVatSettlementWasDone)
    {
      _L.bThisYearHaveAllVatSettlements = false
      break;
    }
  }
  for (_L.iCountTaxPeriodsOfTheYear = 0; _L.iCountTaxPeriodsOfTheYear < _P.oaMandatoryTaxPeriodsOfThisYear.length; _L.iCountTaxPeriodsOfTheYear++)
  {
    for (var i = 0; i < _P.oaMandatoryTaxPeriodsOfThisYear[_L.iCountTaxPeriodsOfTheYear].naMonthsOfThePeriod.length; i++)
    {
      _L.bVatSettlementWasDonePerTaxPeriods[_P.oaMandatoryTaxPeriodsOfThisYear[_L.iCountTaxPeriodsOfTheYear].naMonthsOfThePeriod[i]] = _P.oaMandatoryTaxPeriodsOfThisYear[_L.iCountTaxPeriodsOfTheYear].bVatSettlementWasDone
    }
  }

  return {bThisYearHaveAllVatSettlements: _L.bThisYearHaveAllVatSettlements,
          bVatSettlementWasDonePerTaxPeriods: _L.bVatSettlementWasDonePerTaxPeriods};

}

//  =======================================================================================
//  In base alla configurazione di periodicita' dell'IVA di restituisce tutti i tax periodi
//  nei quali la subsidiary avrebbe dovuto eseguire la liquidazione IVA
//  =======================================================================================
clu.func.IL.ClientReports.getSubsidiaryPeriodsOfThisYear = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'oaTaxPeriodsOfThisYear'},
                             {id: 'bVatStm_Monthly'},
                             {id: 'bExtractAllPeriodsAlsoIfPeriodicityIsQuarterly', defVal: false});

  if (typeof(_P.bExtractAllPeriodsAlsoIfPeriodicityIsQuarterly) != 'undefined')
  {
    _L.bExtractAllPeriodsAlsoIfPeriodicityIsQuarterly = _P.bExtractAllPeriodsAlsoIfPeriodicityIsQuarterly;
  }
  else
  {
    _L.bExtractAllPeriodsAlsoIfPeriodicityIsQuarterly = false;
  }

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getSubsidiaryPeriodsOfThisYear',
                                           sLogMessage: 'Begin, bVatStm_Monthly: ' + _P.bVatStm_Monthly + ' - _L.bExtractAllPeriodsAlsoIfPeriodicityIsQuarterly: ' + _L.bExtractAllPeriodsAlsoIfPeriodicityIsQuarterly + ' - oaTaxPeriodsOfThisYear: ' + JSON.stringify(_P.oaTaxPeriodsOfThisYear)});

  _L.oaMandatoryTaxPeriodsOfThisYear = [];
  for (_L.iCountTaxPeriodsOfTheYear = 0; _L.iCountTaxPeriodsOfTheYear < _P.oaTaxPeriodsOfThisYear.length; _L.iCountTaxPeriodsOfTheYear++)
  {
    if (!_P.oaTaxPeriodsOfThisYear[_L.iCountTaxPeriodsOfTheYear].bIsYear)
    {
      if (_P.bVatStm_Monthly)
      {
        if (!_P.oaTaxPeriodsOfThisYear[_L.iCountTaxPeriodsOfTheYear].bIsQuarter)
        {
          _L.oaMandatoryTaxPeriodsOfThisYear.push(_P.oaTaxPeriodsOfThisYear[_L.iCountTaxPeriodsOfTheYear])
        }
      }
      else
      {
        if (_L.bExtractAllPeriodsAlsoIfPeriodicityIsQuarterly)
        {
          if (!_P.oaTaxPeriodsOfThisYear[_L.iCountTaxPeriodsOfTheYear].bIsQuarter)
          {
            _L.oaMandatoryTaxPeriodsOfThisYear.push(_P.oaTaxPeriodsOfThisYear[_L.iCountTaxPeriodsOfTheYear])
          }
        }
        else
        {
          if (_P.oaTaxPeriodsOfThisYear[_L.iCountTaxPeriodsOfTheYear].bIsQuarter)
          {
            _L.oaMandatoryTaxPeriodsOfThisYear.push(_P.oaTaxPeriodsOfThisYear[_L.iCountTaxPeriodsOfTheYear])
          }
        }
      }
    }
  }

  // clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getSubsidiaryPeriodsOfThisYear',
  //                                          sLogMessage: 'Got _L.oaMandatoryTaxPeriodsOfThisYear: ' + JSON.stringify(_L.oaMandatoryTaxPeriodsOfThisYear)});

  return _L.oaMandatoryTaxPeriodsOfThisYear;
}

//  =======================================================================================
//  Estrae tutti i tax period active della piattaforma e restituisce un array di Obj cosi' composto:
//  .nIdTaxPeriod = id del tax period
//  .isQuarter = id del tax period
//  .bIsQuarter = true se il period rappresenta un quarter
//  .bIsYear = true se il period rappresenta un year
//  =======================================================================================
clu.func.IL.ClientReports.getTaxPeriodWhichStartsInThisYear = function(_P)
{
  var _L = {
    oaParDescr: [{id: 'nCurrentYear'}]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getTaxPeriodWhichStartsInThisYear',
                                           sLogMessage: 'Work on year _P.nCurrentYear: ' + _P.nCurrentYear});

  _L.oSearchColumns = [];

  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.TaxPeriod.fields.id.id));
  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.TaxPeriod.fields.StartDate.id));
  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.TaxPeriod.fields.EndDate.id));
  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.TaxPeriod.fields.IsQuarter.id));
  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.TaxPeriod.fields.IsYear.id));
  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.TaxPeriod.fields.PeriodName.id));

  _L.oaSearchFilters = [];
  _L.oaSearchFilters.push(new nlobjSearchFilter(clu.tab.FW.TaxPeriod.fields.Inactive.id, null, 'is', clu.cnst.checkbox.unchecked));

  _L.oRstTP = nlapiSearchRecord(clu.tab.FW.TaxPeriod.id,null,_L.oaSearchFilters,_L.oSearchColumns);
  _L.oaTaxPeriodsOfTheYear = [];

  for (_L.iCountTaxPeriods = 0; _L.iCountTaxPeriods < _L.oRstTP.length; _L.iCountTaxPeriods++)
  {
    _L.oRecTP = _L.oRstTP[_L.iCountTaxPeriods];
    _L.oStartdate = nlapiStringToDate(_L.oRecTP.getValue(clu.tab.FW.TaxPeriod.fields.StartDate.id));
    _L.oEnddate = nlapiStringToDate(_L.oRecTP.getValue(clu.tab.FW.TaxPeriod.fields.EndDate.id));

    _L.nStartDateYear = _L.oStartdate.getFullYear();

    _L.nStartDateMonth = _L.oStartdate.getMonth();
    _L.nEndDateMonth = _L.oEnddate.getMonth();

    _L.nForcedEndingMonth = 11;

    _L.naMonthsOfThePeriod = [];

    for(_L.iCountPeriodMonths = _L.nStartDateMonth; _L.iCountPeriodMonths <= _L.nEndDateMonth; _L.iCountPeriodMonths++)
    {
      _L.naMonthsOfThePeriod.push(_L.iCountPeriodMonths);
    }

    if (_P.nCurrentYear == _L.nStartDateYear
        && _L.nStartDateMonth <= _L.nForcedEndingMonth)
    {
      _L.oaTaxPeriodsOfTheYear.push({
                                      nIdTaxPeriod: clu.func.FW.number.safeParseInt(_L.oRecTP.getValue(clu.tab.FW.TaxPeriod.fields.id.id)),
                                      sTaxPeriodName: _L.oRecTP.getValue(clu.tab.FW.TaxPeriod.fields.PeriodName.id),
                                      bIsQuarter: _L.oRecTP.getValue(clu.tab.FW.TaxPeriod.fields.IsQuarter.id) == clu.cnst.checkbox.checked?true:false,
                                      bIsYear: _L.oRecTP.getValue(clu.tab.FW.TaxPeriod.fields.IsYear.id) == clu.cnst.checkbox.checked?true:false,
                                      bVatSettlementWasDone: false,
                                      naMonthsOfThePeriod: _L.naMonthsOfThePeriod,
                                      nStartDateMonth: _L.nStartDateMonth,
                                      nStartDateYear: _L.nStartDateYear,
                                      nMillisecondDate: _L.oStartdate.getTime()
                                     });
    }
  }

  // clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
  //                                          sLogMessage: 'Got UNORDERED oaTaxPeriodsOfTheYear: ' + JSON.stringify(_L.oaTaxPeriodsOfTheYear)});

  _L.oaTaxPeriodsOfTheYear.sort(function(a, b)
                                {
                                  var saMember = ['nStartDateYear','nStartDateMonth'];
                                  for (var i = 0; i < saMember.length; i++)
                                  {
                                    var sMember = saMember[i];
                                    if (a[sMember] < b[sMember])
                                      return -1;
                                    if (a[sMember] > b[sMember])
                                      return 1;
                                  }
                                  return 0;
                                }
                               );

  // clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
  //                                          sLogMessage: 'Got ORDERED oaTaxPeriodsOfTheYear: ' + JSON.stringify(_L.oaTaxPeriodsOfTheYear)});

  return _L.oaTaxPeriodsOfTheYear;
}

clu.func.IL.ClientReports.getTaxPeriodWhichStartsInThisYear_VatRegister = function(_P)
{
  var _L = {
    oaParDescr: [
      {id: 'nCurrentYear'},
      {id: 'nIdSubsidiary'},
      ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  nlapiLogExecution("AUDIT","duplicatePeriods","_P: " + JSON.stringify(_P));

  _L.oSearchColumns = [];

  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.TaxPeriod.fields.id.id));
  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.TaxPeriod.fields.StartDate.id));
  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.TaxPeriod.fields.EndDate.id));
  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.TaxPeriod.fields.IsQuarter.id));
  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.TaxPeriod.fields.IsYear.id));
  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.TaxPeriod.fields.PeriodName.id));

  _L.oaSearchFilters = [];
  _L.oaSearchFilters.push(new nlobjSearchFilter(clu.tab.FW.TaxPeriod.fields.Inactive.id, null, 'is', clu.cnst.checkbox.unchecked));

  nlapiLogExecution("AUDIT","duplicatePeriods","_P.nIdSubsidiary: " + _P.nIdSubsidiary);

  if (_P.nIdSubsidiary){
    if (_P.nIdSubsidiary != clu.func.IL.ClientReports.vars.nSubsidiaryIdIfNotOneWorld)
    {
      _L.oRecSubsidiary = nlapiLoadRecord(clu.tab.FW.Subsidiary.id, _P.nIdSubsidiary);
      _L.sIdSubsidiaryFiscalCalendar = _L.oRecSubsidiary.getFieldValue(clu.tab.FW.Subsidiary.fields.FiscalCalendar.id);

      nlapiLogExecution("AUDIT","duplicatePeriods","_L.sIdSubsidiaryFiscalCalendar: " + _L.sIdSubsidiaryFiscalCalendar);

      if (nlapiGetContext().getFeature('multiplecalendars'))
      {
        _L.oaSearchFilters.push(new nlobjSearchFilter(clu.tab.FW.AccountingPeriod.fields.FiscalCalendar.id, null, 'is', _L.sIdSubsidiaryFiscalCalendar));
      }
    }
  }

  _L.oRstTP = nlapiSearchRecord(clu.tab.FW.TaxPeriod.id,null,_L.oaSearchFilters,_L.oSearchColumns);
  _L.oaTaxPeriodsOfTheYear = [];

  for (_L.iCountTaxPeriods = 0; _L.iCountTaxPeriods < _L.oRstTP.length; _L.iCountTaxPeriods++)
  {
    _L.oRecTP = _L.oRstTP[_L.iCountTaxPeriods];
    _L.oStartdate = nlapiStringToDate(_L.oRecTP.getValue(clu.tab.FW.TaxPeriod.fields.StartDate.id));
    _L.oEnddate = nlapiStringToDate(_L.oRecTP.getValue(clu.tab.FW.TaxPeriod.fields.EndDate.id));

    _L.nStartDateYear = _L.oStartdate.getFullYear();

    _L.nStartDateMonth = _L.oStartdate.getMonth();
    _L.nEndDateMonth = _L.oEnddate.getMonth();

    _L.nForcedEndingMonth = 11;

    _L.naMonthsOfThePeriod = [];

    for(_L.iCountPeriodMonths = _L.nStartDateMonth; _L.iCountPeriodMonths <= _L.nEndDateMonth; _L.iCountPeriodMonths++)
    {
      _L.naMonthsOfThePeriod.push(_L.iCountPeriodMonths);
    }

    if (_P.nCurrentYear == _L.nStartDateYear
      && _L.nStartDateMonth <= _L.nForcedEndingMonth)
    {
      _L.oaTaxPeriodsOfTheYear.push({
        nIdTaxPeriod: clu.func.FW.number.safeParseInt(_L.oRecTP.getValue(clu.tab.FW.TaxPeriod.fields.id.id)),
        sTaxPeriodName: _L.oRecTP.getValue(clu.tab.FW.TaxPeriod.fields.PeriodName.id),
        bIsQuarter: _L.oRecTP.getValue(clu.tab.FW.TaxPeriod.fields.IsQuarter.id) == clu.cnst.checkbox.checked?true:false,
        bIsYear: _L.oRecTP.getValue(clu.tab.FW.TaxPeriod.fields.IsYear.id) == clu.cnst.checkbox.checked?true:false,
        bVatSettlementWasDone: false,
        naMonthsOfThePeriod: _L.naMonthsOfThePeriod,
        nStartDateMonth: _L.nStartDateMonth,
        nStartDateYear: _L.nStartDateYear,
        nMillisecondDate: _L.oStartdate.getTime()
      });
    }
  }

  // clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
  //                                          sLogMessage: 'Got UNORDERED oaTaxPeriodsOfTheYear: ' + JSON.stringify(_L.oaTaxPeriodsOfTheYear)});

  _L.oaTaxPeriodsOfTheYear.sort(function(a, b)
    {
      var saMember = ['nStartDateYear','nStartDateMonth'];
      for (var i = 0; i < saMember.length; i++)
      {
        var sMember = saMember[i];
        if (a[sMember] < b[sMember])
          return -1;
        if (a[sMember] > b[sMember])
          return 1;
      }
      return 0;
    }
  );

  // clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
  //                                          sLogMessage: 'Got ORDERED oaTaxPeriodsOfTheYear: ' + JSON.stringify(_L.oaTaxPeriodsOfTheYear)});

  return _L.oaTaxPeriodsOfTheYear;
}

//  =======================================================================================
//  Estrae tutti i tax period active della piattaforma e restituisce un array di Obj cosi' composto:
//  .nIdTaxPeriod = id del tax period
//  .isQuarter = id del tax period
//  .bIsQuarter = true se il period rappresenta un quarter
//  .bIsYear = true se il period rappresenta un year
//  =======================================================================================
clu.func.IL.ClientReports.getAccountingPeriodWhichStartsInThisYear = function(_P)
{
  var _L = {
    oaParDescr: [{id: 'nCurrentYear'},
                  {id: 'nIdSubsidiary'}]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getAccountingPeriodWhichStartsInThisYear',
                                           sLogMessage: 'Work on year _P.nCurrentYear: ' + _P.nCurrentYear + ' - _P.nIdSubsidiary: ' + _P.nIdSubsidiary});

  _L.oSearchColumns = [];

  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.AccountingPeriod.fields.id.id));
  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.AccountingPeriod.fields.StartDate.id));
  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.AccountingPeriod.fields.EndDate.id));
  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.AccountingPeriod.fields.IsQuarter.id));
  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.AccountingPeriod.fields.Isyear.id));
  _L.oSearchColumns.push(new nlobjSearchColumn(clu.tab.FW.AccountingPeriod.fields.PeriodName.id));

  _L.oaSearchFilters = [];
  _L.oaSearchFilters.push(new nlobjSearchFilter(clu.tab.FW.AccountingPeriod.fields.Inactive.id, null, 'is', clu.cnst.checkbox.unchecked));

  _L.sIdSubsidiaryFiscalCalendar = null;

  if (_P.nIdSubsidiary != clu.func.IL.ClientReports.vars.nSubsidiaryIdIfNotOneWorld)
  {
    _L.oRecSubsidiary = nlapiLoadRecord(clu.tab.FW.Subsidiary.id, _P.nIdSubsidiary);
    _L.sIdSubsidiaryFiscalCalendar = _L.oRecSubsidiary.getFieldValue(clu.tab.FW.Subsidiary.fields.FiscalCalendar.id);

    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getAccountingPeriodWhichStartsInThisYear',
                                             sLogMessage: 'Got _L.sIdSubsidiaryFiscalCalendar: ' + _L.sIdSubsidiaryFiscalCalendar});

    if (nlapiGetContext().getFeature('multiplecalendars'))
    {
      _L.oaSearchFilters.push(new nlobjSearchFilter(clu.tab.FW.AccountingPeriod.fields.FiscalCalendar.id, null, 'is', _L.sIdSubsidiaryFiscalCalendar));
    }
  }

  _L.oRstAP = nlapiSearchRecord(clu.tab.FW.AccountingPeriod.id,null,_L.oaSearchFilters,_L.oSearchColumns);

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getAccountingPeriodWhichStartsInThisYear',
                                           sLogMessage: 'Got _L.oRstAP (length): ' + _L.oRstAP.length});

  _L.oaTaxPeriodsOfTheYear = [];

  for (_L.iCountTaxPeriods = 0; _L.iCountTaxPeriods < _L.oRstAP.length; _L.iCountTaxPeriods++)
  {
    _L.oRecAP = _L.oRstAP[_L.iCountTaxPeriods];
    _L.oStartdate = nlapiStringToDate(_L.oRecAP.getValue(clu.tab.FW.AccountingPeriod.fields.StartDate.id))
    _L.oEnddate = nlapiStringToDate(_L.oRecAP.getValue(clu.tab.FW.AccountingPeriod.fields.EndDate.id))

    _L.nStartDateYear = _L.oStartdate.getFullYear();

    _L.nStartDateMonth = _L.oStartdate.getMonth();
    _L.nEndDateMonth = _L.oEnddate.getMonth();

    _L.nForcedEndingMonth = 11;

    _L.naMonthsOfThePeriod = [];

    _L.nIdTaxPeriod = clu.func.FW.number.safeParseInt(_L.oRecAP.getValue(clu.tab.FW.AccountingPeriod.fields.id.id));

    for(_L.iCountPeriodMonths = _L.nStartDateMonth; _L.iCountPeriodMonths <= _L.nEndDateMonth; _L.iCountPeriodMonths++)
    {
      _L.naMonthsOfThePeriod.push(_L.iCountPeriodMonths)
    }

    if (_P.nCurrentYear == _L.nStartDateYear
        && _L.nStartDateMonth <= _L.nForcedEndingMonth)
    {
      clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getAccountingPeriodWhichStartsInThisYear',
                                               sLogMessage: 'YES (' + _L.nIdTaxPeriod + ') _P.nCurrentYear (' + _P.nCurrentYear + ') == _L.nStartDateYear (' + _L.nStartDateYear + ') && _L.nStartDateMonth (' + _L.nStartDateMonth + ') <= _L.nForcedEndingMonth:' + _L.nForcedEndingMonth});

      _L.oaTaxPeriodsOfTheYear.push({
                                      nIdTaxPeriod: _L.nIdTaxPeriod,
                                      sTaxPeriodName: _L.oRecAP.getValue(clu.tab.FW.AccountingPeriod.fields.PeriodName.id),
                                      bIsQuarter: _L.oRecAP.getValue(clu.tab.FW.AccountingPeriod.fields.IsQuarter.id) == clu.cnst.checkbox.checked?true:false,
                                      bIsYear: _L.oRecAP.getValue(clu.tab.FW.AccountingPeriod.fields.Isyear.id) == clu.cnst.checkbox.checked?true:false,
                                      bVatSettlementWasDone: false,
                                      naMonthsOfThePeriod: _L.naMonthsOfThePeriod,
                                      nStartDateMonth: _L.nStartDateMonth,
                                      nStartDateYear: _L.nStartDateYear,
                                      nMillisecondDate: _L.oStartdate.getTime()
                                     });
    }
    else
    {
      clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getAccountingPeriodWhichStartsInThisYear',
                                               sLogMessage: 'NO (' + _L.nIdTaxPeriod + ') _P.nCurrentYear (' + _P.nCurrentYear + ') == _L.nStartDateYear (' + _L.nStartDateYear + ') && _L.nStartDateMonth (' + _L.nStartDateMonth + ') <= _L.nForcedEndingMonth:' + _L.nForcedEndingMonth});
    }
  }

  // clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getAccountingPeriodWhichStartsInThisYear',
  //                                          sLogMessage: 'Got UNORDERED oaTaxPeriodsOfTheYear: ' + JSON.stringify(_L.oaTaxPeriodsOfTheYear)});

  _L.oaTaxPeriodsOfTheYear.sort(function(a, b)
                                {
                                  var saMember = ['nStartDateYear','nStartDateMonth'];
                                  for (var i = 0; i < saMember.length; i++)
                                  {
                                    var sMember = saMember[i];
                                    if (a[sMember] < b[sMember])
                                      return -1;
                                    if (a[sMember] > b[sMember])
                                      return 1;
                                  }
                                  return 0;
                                }
                               );

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getAccountingPeriodWhichStartsInThisYear',
                                           sLogMessage: 'Got ORDERED oaPeriodsOfTheYear: ' + JSON.stringify(_L.oaTaxPeriodsOfTheYear)});

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getAccountingPeriodWhichStartsInThisYear',
                                           sLogMessage: 'END'});

  return _L.oaTaxPeriodsOfTheYear;
}

//  =======================================================================================
//  Estrae tutti i tax period active della piattaforma e restituisce un array di Obj cosi' composto:
//  .nIdTaxPeriod = id del tax period
//  .isQuarter = id del tax period
//  .bIsQuarter = true se il period rappresenta un quarter
//  .bIsYear = true se il period rappresenta un year
//  =======================================================================================
clu.func.IL.ClientReports.getTaxPeriodWhichStartsInThisFiscalYear = function(_P)
{
  var _L = {
    oaParDescr: [{id: 'sIdAccPeriod'},
                  {id: 'nIdFiscalCalendar', defVal: null}]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getTaxPeriodWhichStartsInThisFiscalYear',
                                           sLogMessage: 'Work on _P.sIdAccPeriod: ' + _P.sIdAccPeriod});

  _L.oMapIdColonneOrderBy = {};
  _L.oMapIdColonneOrderBy[clu.tab.FW.AccountingPeriod.fields.StartDate.id] = 'ASC';
  _L.oMapIdColonneOrderBy[clu.tab.FW.AccountingPeriod.fields.EndDate.id] = 'ASC';
  _L.oaRstAccountingPeriodsYears = clu.tab.FW.AccountingPeriod.proxy.getRecord({nIdRecord: _P.sIdAccPeriod,
                                                                                   oMapIdColonneOrderBy: _L.oMapIdColonneOrderBy});

  _L.sStartDate = _L.oaRstAccountingPeriodsYears[0].getValue(clu.tab.FW.AccountingPeriod.fields.StartDate.id);
  _L.sEndDate = _L.oaRstAccountingPeriodsYears[0].getValue(clu.tab.FW.AccountingPeriod.fields.EndDate.id);

  _L.nIdFiscalCalendar = _P.nIdFiscalCalendar;

  // se la feature non e' abilitata valorizzo a null nIdFiscalCalendar (che viene passata alla AccountingPeriod.proxy.getRecord
  // in questo modo, se la feature non e' abilitata non verra' utilizzato alcun filtro sul fiscal calendar
  if (!nlapiGetContext().getFeature('multiplecalendars'))
  {
    _L.nIdFiscalCalendar = null;
  }

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getTaxPeriodWhichStartsInThisFiscalYear',
                                          sLogMessage: 'Going to AccountingPeriod.proxy.getRecord: nIdFiscalCalendar' + _L.nIdFiscalCalendar + ' sStartDate_MaggUgualeA: ' + _L.sStartDate + ' sEndDate_MinUgualeA: ' + _L.sEndDate});

  _L.oRstAccPeriodsInFiscalYearRange = clu.tab.FW.AccountingPeriod.proxy.getRecord({sStartDate_MaggUgualeA: _L.sStartDate,
                                                                                      sEndDate_MinUgualeA: _L.sEndDate,
                                                                                      nIdFiscalCalendar: _L.nIdFiscalCalendar,
                                                                                      oMapIdColonneOrderBy: _L.oMapIdColonneOrderBy});
  _L.oaTaxPeriodsOfTheFiscalYear = [];


  for (_L.iCountTaxPeriods = 0; _L.iCountTaxPeriods < _L.oRstAccPeriodsInFiscalYearRange.length; _L.iCountTaxPeriods++)
  {
    _L.oRecAccPeriodsInFiscalYearRange = _L.oRstAccPeriodsInFiscalYearRange[_L.iCountTaxPeriods];
    _L.oStartdate = nlapiStringToDate(_L.oRecAccPeriodsInFiscalYearRange.getValue(clu.tab.FW.AccountingPeriod.fields.StartDate.id))
    _L.oEnddate = nlapiStringToDate(_L.oRecAccPeriodsInFiscalYearRange.getValue(clu.tab.FW.AccountingPeriod.fields.EndDate.id))

    _L.nStartDateYear = _L.oStartdate.getFullYear();

    _L.nStartDateMonth = _L.oStartdate.getMonth();

    _L.nEndDateMonth = _L.oEnddate.getMonth();

    _L.naMonthsOfThePeriod = [];

    for(_L.iCountPeriodMonths = _L.nStartDateMonth; _L.iCountPeriodMonths <= _L.nEndDateMonth; _L.iCountPeriodMonths++)
    {
      _L.naMonthsOfThePeriod.push(_L.iCountPeriodMonths)
    }

    _L.nIdTaxPeriod = clu.func.FW.number.safeParseInt(_L.oRecAccPeriodsInFiscalYearRange.getValue(clu.tab.FW.AccountingPeriod.fields.id.id));

    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getTaxPeriodWhichStartsInThisFiscalYear',
                                             sLogMessage: 'Got nIdTaxPeriod: ' + _L.nIdTaxPeriod});

    _L.sTaxPeriodName = _L.oRecAccPeriodsInFiscalYearRange.getValue(clu.tab.FW.AccountingPeriod.fields.PeriodName.id);

    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getTaxPeriodWhichStartsInThisFiscalYear',
                                             sLogMessage: 'Got sTaxPeriodName: ' + _L.sTaxPeriodName});

    _L.bIsQuarter = _L.oRecAccPeriodsInFiscalYearRange.getValue(clu.tab.FW.AccountingPeriod.fields.IsQuarter.id) == clu.cnst.checkbox.checked?true:false;

    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getTaxPeriodWhichStartsInThisFiscalYear',
                                             sLogMessage: 'Got bIsQuarter: ' + _L.bIsQuarter});

    _L.bIsYear = _L.oRecAccPeriodsInFiscalYearRange.getValue(clu.tab.FW.AccountingPeriod.fields.Isyear.id) == clu.cnst.checkbox.checked?true:false;

    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getTaxPeriodWhichStartsInThisFiscalYear',
                                             sLogMessage: 'Got bIsYear: ' + _L.bIsYear});

    _L.oaTaxPeriodsOfTheFiscalYear.push({
                                            nIdTaxPeriod: _L.nIdTaxPeriod,
                                            sTaxPeriodName: _L.sTaxPeriodName,
                                            bIsQuarter: _L.bIsQuarter,
                                            bIsYear: _L.bIsYear,
                                            bVatSettlementWasDone: false,
                                            naMonthsOfThePeriod: _L.naMonthsOfThePeriod,
                                            nStartDateMonth: _L.nStartDateMonth,
                                            nStartDateYear: _L.nStartDateYear,
                                            nMillisecondDate: _L.oStartdate.getTime()
                                   });
  }

  // clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
  //                                          sLogMessage: 'Got UNORDERED oaTaxPeriodsOfTheFiscalYear: ' + JSON.stringify(_L.oaTaxPeriodsOfTheFiscalYear)});

  _L.oaTaxPeriodsOfTheFiscalYear.sort(function(a, b)
                                {
                                  var saMember = ['nStartDateYear','nStartDateMonth'];
                                  for (var i = 0; i < saMember.length; i++)
                                  {
                                    var sMember = saMember[i];
                                    if (a[sMember] < b[sMember])
                                      return -1;
                                    if (a[sMember] > b[sMember])
                                      return 1;
                                  }
                                  return 0;
                                }
                               );

  // clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getYearFilterSubsidiaryFilteredValues',
  //                                          sLogMessage: 'Got ORDERED oaTaxPeriodsOfTheFiscalYear: ' + JSON.stringify(_L.oaTaxPeriodsOfTheFiscalYear)});

  return _L.oaTaxPeriodsOfTheFiscalYear;
}

clu.func.IL.ClientReports.getSubsidiaryFilterInitialValues = function()
{
  var _L = {};

  _L.oIALConfiguration = clu.func.IL.fwconfig.getIALConfiguration();

  _L.oaValues = [];

  if (_L.oIALConfiguration.bUseOneWorld)
  {

    _L.oaSearchFilters = new Array();
    _L.oaSearchFilters.push(new nlobjSearchFilter(clu.tab.FW.Subsidiary.fields.Inactive.id, null, 'is', clu.cnst.checkbox.unchecked));// TODO AR ABILITARE SUBS SOLO IAL, country = ITA
    _L.oaColums = [];

    _L.oaColums.push(new nlobjSearchColumn(clu.tab.FW.Subsidiary.fields.Country.id, null, null));
    _L.oaColums.push(new nlobjSearchColumn(clu.tab.FW.Subsidiary.fields.NameNoHierarchy.id, null, null));
    _L.oaColums.push(new nlobjSearchColumn(clu.tab.FW.Subsidiary.fields.id.id, null, null));

    _L.oaSearchSubsidiaries = nlapiSearchRecord(clu.tab.FW.Subsidiary.id,null,_L.oaSearchFilters,_L.oaColums);

    if (_L.oaSearchSubsidiaries == null)
    {
      _L.oaSearchSubsidiaries = [];
    }



    for(_L.iCountSubsidiaries = 0; _L.iCountSubsidiaries < _L.oaSearchSubsidiaries.length; _L.iCountSubsidiaries++)
    {
      _L.oaValues.push({
                          sValue: _L.oaSearchSubsidiaries[_L.iCountSubsidiaries].getValue(clu.tab.FW.Subsidiary.fields.id.id),
                          sLabel: _L.oaSearchSubsidiaries[_L.iCountSubsidiaries].getValue(clu.tab.FW.Subsidiary.fields.NameNoHierarchy.id),
                          bIsDefault: false,
                          bMustBeTranslated: false
                        })
    }
  }
  else
  {
    _L.oConfiguration = nlapiLoadConfiguration('companyinformation');
    _L.sCompanyName = _L.oConfiguration.getFieldValue('companyname');


    _L.oaValues.push({
                        sValue: clu.func.IL.ClientReports.vars.nSubsidiaryIdIfNotOneWorld,
                        sLabel: _L.sCompanyName,
                        bIsDefault: false,
                        bMustBeTranslated: false
                      });
  }

  _L.oaValues.push({sValue: 0,sLabel: 'form.InitialValues.Subsidiary.SelectSubsidiary', bIsDefault: true, bMustBeTranslated: true})

  _L.oCustomActionResults = {
                              oaValues: _L.oaValues,
                              bIsSuccess: true
                            }

  return _L.oCustomActionResults;
}

clu.func.IL.ClientReports.getMonthNameFromNumber = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'nMonthNumber'}); //javascript STD getMonth (from 0 to 11)

  _L.saMonthsNames = new Array();

  _L.saMonthsNames[0] = 'JAN';
  _L.saMonthsNames[1] = 'FEB';
  _L.saMonthsNames[2] = 'MAR';
  _L.saMonthsNames[3] = 'APR';
  _L.saMonthsNames[4] = 'MAY';
  _L.saMonthsNames[5] = 'JUN';
  _L.saMonthsNames[6] = 'JUL';
  _L.saMonthsNames[7] = 'AUG';
  _L.saMonthsNames[8] = 'SEP';
  _L.saMonthsNames[9] = 'OCT';
  _L.saMonthsNames[10] = 'NOV';
  _L.saMonthsNames[11] = 'DEC';

  return _L.saMonthsNames[_P.nMonthNumber]||'UND';
}

clu.func.IL.ClientReports.logOnServer = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'oRequest'});

  _L.oRequestBody = JSON.parse(_P.oRequest.getBody())

  try
  {
    _L.sLogMex = JSON.stringify(_L.oRequestBody)
  }
  catch(oExc)
  {
    _L.sLogMex = 'cannot stringify error'
  }

  clu.func.IL.ReportsDebugger._log_Error({sWhichMethod: 'clu.func.IL.ClientReports.logOnServer', sLogMessage: 'LogOnServer Message: ' + _L.sLogMex})
  //

  _L.oCustomActionResults = {
                              bIsSuccess: true
                            }

  return _L.oCustomActionResults;
}

clu.func.IL.ClientReports.getWorkStatusDetails = function(_P)
{
  var _L =
  {
    sFunctionName: 'clu.func.IL.ClientReports.getWorkStatusDetails',
    oaParDescr: [{id: 'nIdSubsidiary'},
                 {id: 'nIdTask'},
                 {id: 'nIdResultFile'},
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  // TODO_AR: non farlo ad ogni richiesta di workstatus ma cachare la configurazione se gia' estratta.
  // questo perche' temporaneamente il codice e' stato rifattorizzato per richiedere il work status poche volte
  // (infatti lo status e' solo legato alla schedulazione) ma in realta' il metodo potrebbe essere utilizzato per
  // svariate ragioni (ad esempio come era utilizzato prima della schedulazione dell'operazione di estrazione)
  _L.oIALConfiguration = clu.func.IL.fwconfig.getIALConfiguration({nIdSubsidiary: _P.nIdSubsidiary});

  // ---------------------------------------------------------------------------
  // loading scheduled task record and reading status
  // ---------------------------------------------------------------------------
  _L.oRecTask = nlapiLoadRecord(clu.tab.FW.ScheduledTask.id, _P.nIdTask);
  _L.sTaskStatus = _L.oRecTask.getFieldValue(clu.tab.FW.ScheduledTask.fields.Status.id);

  _L.sStatusKey = '';
  _L.sAdditionalInformation = '';
  _L.oResultPages = null;

  // ---------------------------------------------------------------------------
  // depending on the status, fill the other members to return to the client
  // ---------------------------------------------------------------------------
  switch (_L.sTaskStatus)
  {
    case clu.tab.FW.ScheduledTask.fields.Status.values.Waiting:
      _L.sStatusKey = 'blockUI.ServerStatusHandlerClass.waiting'
      _L.sAdditionalInformation = null;
      break;

    case clu.tab.FW.ScheduledTask.fields.Status.values.Running:
      _L.sStatusKey = 'blockUI.ServerStatusHandlerClass.running'
      _L.sAdditionalInformation = null;
      break;

    case clu.tab.FW.ScheduledTask.fields.Status.values.OK:
      _L.sStatusKey = 'blockUI.ServerStatusHandlerClass.done'
      _L.sAdditionalInformation = null;
      _L.oReportPages_ReturnObject = clu.func.IL.VatRegisterDataProxy.loadAndDeleteReportPages_FromFile({nIdTask: _P.nIdTask,
                                                                                                         nIdResultFile: _P.nIdResultFile,
                                                                                                         nVatReg_FolderId: _L.oIALConfiguration.nVatReg_FolderId,
                                                                                                         sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
      _L.oResultPages = _L.oReportPages_ReturnObject.oResultPages;
      break;

    case clu.tab.FW.ScheduledTask.fields.Status.values.Error:

      _L.sStatusKey = 'blockUI.ServerStatusHandlerClass.error'
      _L.sAdditionalInformation = _L.oRecTask.getFieldValue(clu.tab.FW.ScheduledTask.fields.LogMessage.id);
      break;

    default:
      break;
  }

  // ---------------------------------------------------------------------------
  // returning final object to the client
  // ---------------------------------------------------------------------------
  _L.oCustomActionResults =  {sStatusKey: _L.sStatusKey,
                              sAdditionalInformation: _L.sAdditionalInformation,
                              sTaskStatus: _L.sTaskStatus,
                              oResultPages: _L.oResultPages};

  return _L.oCustomActionResults;
}

clu.func.IL.ClientReports.getGLWorkStatusDetails = function(_P)
{
  var _L =
  {
    sFunctionName: 'clu.func.IL.ClientReports.getWorkStatusDetails',
    oaParDescr: [{id: 'nIdSubsidiary'},
                 {id: 'nIdTask'},
                 {id: 'nIdResultFile'},
                 {id: 'sVerboseDebug_UIDCaller', defVal: clu.func.FW.verbosedebug.cnst.UID_CALLER__NO_DEBUG}
                ]
  };
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  // TODO_AR: non farlo ad ogni richiesta di workstatus ma cachare la configurazione se gia' estratta.
  // questo perche' temporaneamente il codice e' stato rifattorizzato per richiedere il work status poche volte
  // (infatti lo status e' solo legato alla schedulazione) ma in realta' il metodo potrebbe essere utilizzato per
  // svariate ragioni (ad esempio come era utilizzato prima della schedulazione dell'operazione di estrazione)
  _L.oIALConfiguration = clu.func.IL.fwconfig.getIALConfiguration({nIdSubsidiary: _P.nIdSubsidiary});

  // ---------------------------------------------------------------------------
  // loading scheduled task record and reading status
  // ---------------------------------------------------------------------------
  _L.oRecTask = nlapiLoadRecord(clu.tab.FW.ScheduledTask.id, _P.nIdTask);
  _L.sTaskStatus = _L.oRecTask.getFieldValue(clu.tab.FW.ScheduledTask.fields.Status.id);

  _L.sStatusKey = '';
  _L.sAdditionalInformation = '';
  _L.oResultPages = null;

  // ---------------------------------------------------------------------------
  // depending on the status, fill the other members to return to the client
  // ---------------------------------------------------------------------------
  switch (_L.sTaskStatus)
  {
    case clu.tab.FW.ScheduledTask.fields.Status.values.Waiting:
      _L.sStatusKey = 'blockUI.ServerStatusHandlerClass.waiting'
      _L.sAdditionalInformation = null;
      break;

    case clu.tab.FW.ScheduledTask.fields.Status.values.Running:
      _L.sStatusKey = 'blockUI.ServerStatusHandlerClass.running'
      _L.sAdditionalInformation = null;
      break;

    case clu.tab.FW.ScheduledTask.fields.Status.values.OK:
      _L.sStatusKey = 'blockUI.ServerStatusHandlerClass.done'
      _L.sAdditionalInformation = null;
      _L.oReportPages_ReturnObject = clu.func.IL.GeneralLedgerDataProxy.loadAndDeleteReportPages_FromFile({nIdTask: _P.nIdTask,
                                                                                                             nIdResultFile: _P.nIdResultFile,
                                                                                                             nGenLedg_FolderId: _L.oIALConfiguration.nGenLedg_FolderId,
                                                                                                             sVerboseDebug_UIDCaller: _P.sVerboseDebug_UIDCaller});
      _L.oResultPages = _L.oReportPages_ReturnObject.oResultPages;
      break;

    case clu.tab.FW.ScheduledTask.fields.Status.values.Error:

      _L.sStatusKey = 'blockUI.ServerStatusHandlerClass.error'
      _L.sAdditionalInformation = _L.oRecTask.getFieldValue(clu.tab.FW.ScheduledTask.fields.LogMessage.id);
      break;

    default:
      break;
  }

  // ---------------------------------------------------------------------------
  // returning final object to the client
  // ---------------------------------------------------------------------------
  _L.oCustomActionResults =  {sStatusKey: _L.sStatusKey,
                              sAdditionalInformation: _L.sAdditionalInformation,
                              sTaskStatus: _L.sTaskStatus,
                              oResultPages: _L.oResultPages};

  return _L.oCustomActionResults;
}

clu.func.IL.ClientReports.setWorkStatusAdditionalInfo = function(_P)
{
  var _L = {};
  _L.oExecutionContext = nlapiGetContext();

  _L.sWorkStatus = _L.oExecutionContext.setSessionObject(clu.func.IL.ClientReports.getClientSessionId() + '_additional_info', _P.sAdditionalInformation);

  return _L.sWorkStatus;

}

clu.func.IL.ClientReports.manageSession = function()
{
  var _L = {};

  _L.oExecutionContext = nlapiGetContext();

  if (_L.oExecutionContext.getSessionObject('clientSessionContainer') == null)
  {
    clu.func.IL.ClientReports.setClientSessionId();

    _L.oExecutionContext.setSessionObject(clu.func.IL.ClientReports.getClientSessionId() + '_work_status',
                                          null);
  }
}

clu.func.IL.ClientReports.getClientSessionId = function()
{
  var _L = {};
  _L.oExecutionContext = nlapiGetContext();
  return _L.oExecutionContext.getSessionObject('clientSessionContainer');
}

clu.func.IL.ClientReports.getClientApplicationId = function()
{
  var _L = {};
  _L.oExecutionContext = nlapiGetContext();
  return _L.oExecutionContext.getSessionObject('clientApplicationContainer');
}

clu.func.IL.ClientReports.setClientApplicationId = function()
{
  var _L = {};
  _L.oExecutionContext = nlapiGetContext();
  _L.sClientSessionId = clu.func.IL.ClientReportsCommons._getRandomSixDigitsNumber();
  _L.oExecutionContext.setSessionObject('clientApplicationContainer',
                                        _L.sClientSessionId);
}

clu.func.IL.ClientReports.setClientSessionId = function()
{
  var _L = {};
  _L.oExecutionContext = nlapiGetContext();
  _L.sClientSessionId = clu.func.IL.ClientReportsCommons._getRandomSixDigitsNumber();
  _L.oExecutionContext.setSessionObject('clientSessionContainer',
                                        _L.sClientSessionId);
}

clu.func.IL.ClientReports.getUserContext = function()
{
  var _L = {};

  _L.oContext = nlapiGetContext();
  _L.oLogUserContext = {};

  _L.oLogUserContext.sIdCulture = _L.oContext.getPreference('LANGUAGE');
	_L.oLogUserContext.sTimeZone = _L.oContext.getPreference('TIMEZONE');
	_L.oLogUserContext.sIdUserAccount = _L.oContext.getCompany();
	_L.oLogUserContext.sUserEmail = _L.oContext.getEmail();
	_L.oLogUserContext.sIdUser = _L.oContext.getUser();
	_L.oLogUserContext.sUserName = _L.oContext.getName();
	_L.oLogUserContext.sIdUserRole = _L.oContext.getRole();

  return _L.oLogUserContext;
}

// =======================================================================================
// Inizia a misurare le performance di un metodo
// =======================================================================================
clu.func.IL.ClientReports.startMeasureMethodPerformance = function(_P)
{
  var _L = {};
  _L.oaParDescr = [{id: 'sMethodKey'}];

  _L.sFunctionName = 'clu.func.IL.ClientReports.startMeasureMethodPerformance';

  if (typeof(clu.func.IL.ClientReports.vars.oPerformanceMeter[_P.sMethodKey]) == 'undefined')
  {
    clu.func.IL.ClientReports.vars.oPerformanceMeter[_P.sMethodKey] = {};
    clu.func.IL.ClientReports.vars.oPerformanceMeter[_P.sMethodKey].oStartDate = new Date();
  }
}

// =======================================================================================
// Inizia a misurare le performance di un metodo
// =======================================================================================
clu.func.IL.ClientReports.getMethodsPerformancesMeter = function()
{
  var _L = {};

  return clu.func.IL.ClientReports.vars.oPerformanceMeter;
}

// =======================================================================================
// Finisce di misurare le performance di un metodo
// =======================================================================================
clu.func.IL.ClientReports.endMeasureMethodPerformance = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'sMethodKey'});

  _L.sFunctionName = 'clu.func.IL.ClientReports.endMeasureMethodPerformance';

  if (typeof(clu.func.IL.ClientReports.vars.oPerformanceMeter[_P.sMethodKey]) != 'undefined')
  {
    clu.func.IL.ClientReports.vars.oPerformanceMeter[_P.sMethodKey].oEndDate = new Date();
    clu.func.IL.ClientReports.vars.oPerformanceMeter[_P.sMethodKey].nMillisecondsTotalTime = clu.func.IL.ClientReports.vars.oPerformanceMeter[_P.sMethodKey].oEndDate - clu.func.IL.ClientReports.vars.oPerformanceMeter[_P.sMethodKey].oStartDate;
  }
  else
  {
    clu.func.IL.ClientReports.vars.oPerformanceMeter[_P.sMethodKey] = {};
    clu.func.IL.ClientReports.vars.oPerformanceMeter[_P.sMethodKey].oStartDate = null;
    clu.func.IL.ClientReports.vars.oPerformanceMeter[_P.sMethodKey].oEndDate = null;
    clu.func.IL.ClientReports.vars.oPerformanceMeter[_P.sMethodKey].nMillisecondsTotalTime = -1;
  }

}

// =======================================================================================
// Recupera le liquidazioni IVA on formato HTML di tutte le liquidazioni IVA
// =======================================================================================
clu.func.IL.ClientReports.getSubsidiaryMapOfPeriodVattSettlementsHTML = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'nIdSubsidiary'},
                             {id: 'oaMandatoryTaxPeriodsOfThisYear'});

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getSubsidiaryMapOfPeriodVattSettlementsHTML',
                                           sLogMessage: 'Begin'});

  _L.oMapReturnValue = {};

  _L.oMapVattSettlementsSavedData = clu.func.IL.ClientReports.getVattSettlementsSavedData({nIdSubsidiary: _P.nIdSubsidiary})

  for (_L.sPeriodId in _L.oMapVattSettlementsSavedData)
  {
    _L.oPeriodVattSettlementsSavedData = _L.oMapVattSettlementsSavedData[_L.sPeriodId];

    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getSubsidiaryMapOfPeriodVattSettlementsHTML',
                                             sLogMessage: 'Going to exclude from HTML creation basing on oaMandatoryTaxPeriodsOfThisYear If this period is mandatory I ll render the vat settlement: ' + _L.sPeriodId});


    for (_L.iCountMandatoryTaxPeriodsOfThisYear = 0; _L.iCountMandatoryTaxPeriodsOfThisYear < _P.oaMandatoryTaxPeriodsOfThisYear.length ; _L.iCountMandatoryTaxPeriodsOfThisYear++)
    {
      _L.oMandatoryTaxPeriod = _P.oaMandatoryTaxPeriodsOfThisYear[_L.iCountMandatoryTaxPeriodsOfThisYear];

      if(clu.func.FW.number.safeParseInt(_L.sPeriodId) == clu.func.FW.number.safeParseInt(_L.oMandatoryTaxPeriod.nIdTaxPeriod))
      {
        _L.sVattSettlementsHTML = clu.func.IL.ClientReports.getVatSettlementHtmlOutput({nIdVatStm_TemplateHtml: _L.oPeriodVattSettlementsSavedData.nIdTemplateHTML,
                                                                                         oPeriodVattSettlementsSavedData: _L.oPeriodVattSettlementsSavedData.oMarkers_HTML})
        _L.oMandatoryTaxPeriod.bVatSettlementWasDone = true;
      }
    }

    _L.oMapReturnValue[_L.sPeriodId] = _L.oPeriodVattSettlementsSavedData.oMarkers_HTML;
    _L.oMapReturnValue[_L.sPeriodId].sVattSettlementsHTML = _L.sVattSettlementsHTML;
  }

    clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getSubsidiaryMapOfPeriodVattSettlementsHTML',
                                             sLogMessage: 'End: _P.oaMandatoryTaxPeriodsOfThisYear (with vat settl infos): ' + JSON.stringify(_P.oaMandatoryTaxPeriodsOfThisYear)});

  return _L.oMapReturnValue;

}

// =======================================================================================
// Recupera i dati serializzati delle liquidazione IVA di una subsidiary
// =======================================================================================
clu.func.IL.ClientReports.getVattSettlementsSavedData = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'nIdSubsidiary'});

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getVattSettlementsSavedData',
                                           sLogMessage: 'Begin'});

  if (_P.nIdSubsidiary != clu.func.IL.ClientReports.vars.nSubsidiaryIdIfNotOneWorld)
  {
    _L.oaRstVatSettlement = clu.tab.IL.VATSettlement.proxy.getRecord({
                                                                        nIdSubsidiary: _P.nIdSubsidiary,
                                                                        saIdColonneEstrazione: [clu.tab.IL.VATSettlement.fields.TaxPeriod.id,
                                                                                                clu.tab.IL.VATSettlement.fields.SerializedData.id,
                                                                                                clu.tab.IL.VATSettlement.fields.Status.id,
                                                                                                clu.tab.IL.VATSettlement.fields.Operation.id,
                                                                                                clu.tab.IL.VATSettlement.fields.HTMLTemplate.id]
                                                                      });
  }
  else
  {
    _L.oaRstVatSettlement = clu.tab.IL.VATSettlement.proxy.getRecord({
                                                                        saIdColonneEstrazione: [clu.tab.IL.VATSettlement.fields.TaxPeriod.id,
                                                                                                clu.tab.IL.VATSettlement.fields.SerializedData.id,
                                                                                                clu.tab.IL.VATSettlement.fields.Status.id,
                                                                                                clu.tab.IL.VATSettlement.fields.Operation.id,
                                                                                                clu.tab.IL.VATSettlement.fields.HTMLTemplate.id]
                                                                      });

  }


  _L.oMapVattSettlementsSavedData = {};

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getVattSettlementsSavedData',
                                           sLogMessage: 'Going to loop _L.oaRstVatSettlement.length: ' + _L.oaRstVatSettlement.length});

  _L.sVATSettlementStatus="";
  _L.sVATSettlementOperation="";
  for (_L.iCountVatSettlements = 0; _L.iCountVatSettlements < _L.oaRstVatSettlement.length; _L.iCountVatSettlements ++)
  {
    _L.oRecVatSettlement = _L.oaRstVatSettlement[_L.iCountVatSettlements];

    _L.sVATSettlementStatus = _L.oRecVatSettlement.getText(clu.tab.IL.VATSettlement.fields.Status.id);
    _L.sVATSettlementOperation = _L.oRecVatSettlement.getText(clu.tab.IL.VATSettlement.fields.Operation.id);
    // Estraggo solo le liquidazioni IVA in stato "DEFINITIVE" e "REVISED" con l'operation settato a "DEFINITIVE"
    if((_L.sVATSettlementStatus == clu.tab.IL.VATSettlement.fields.Status.texts.Definitive || _L.sVATSettlementStatus == clu.tab.IL.VATSettlement.fields.Status.texts.Revised) && _L.sVATSettlementOperation == clu.tab.IL.VATSettlement.fields.Operation.texts.CalculateDefinitive)
    {
      _L.sIdVatSettlementPeriod = clu.func.FW.number.safeParseInt(_L.oRecVatSettlement.getValue(clu.tab.IL.VATSettlement.fields.TaxPeriod.id));

      _L.sSerializedData = _L.oRecVatSettlement.getValue(clu.tab.IL.VATSettlement.fields.SerializedData.id);

      // clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getVattSettlementsSavedData',
      //                                          sLogMessage: 'Going to unserialize: sSerializedData' + _L.sSerializedData});

      _L.oSavedData = clu.func.FW.serialization.unserialize(_L.sSerializedData);

      clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getVattSettlementsSavedData',
                                              sLogMessage: 'Got oSavedData for period ID: ' + _L.sIdVatSettlementPeriod});

      // Recupera i markers per la stampa HTML
      if (_L.oSavedData != null)
      {
        _L.oMapVattSettlementsSavedData[_L.sIdVatSettlementPeriod] = {oMarkers_HTML: _L.oSavedData.oMarkers_HTML,
                                                                      nIdTemplateHTML: clu.func.FW.number.safeParseInt(_L.oRecVatSettlement.getValue(clu.tab.IL.VATSettlement.fields.HTMLTemplate.id))};
      }
    }
  }

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getVattSettlementsSavedData',
                                           sLogMessage: 'Got oMapVattSettlementsSavedData'});

  return _L.oMapVattSettlementsSavedData;
}

// =======================================================================================
// Recupera l'HTML di una liquidazione IVA
// =======================================================================================
clu.func.IL.ClientReports.getVatSettlementHtmlOutput = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'nIdVatStm_TemplateHtml'},
                             {id: 'oPeriodVattSettlementsSavedData'});

  _L.sFunctionName = 'clu.func.IL.ClientReports.getVatSettlementHtmlOutput';

  clu.func.IL.ReportsDebugger._log_Debug({sWhichMethod: 'clu.func.IL.ClientReports.getVatSettlementHtmlOutput',
                                           sLogMessage: 'Begin, _P.nIdVatStm_TemplateHtml: ' + _P.nIdVatStm_TemplateHtml});

  _L.nIdFileTemplate = clu.func.FW.number.safeParseInt(nlapiLookupField(clu.tab.FW.TemplateXML.id,
                                                                        _P.nIdVatStm_TemplateHtml,
                                                                        clu.tab.FW.TemplateXML.fields.FileTemplate.id));
  _L.oFileTemplate = nlapiLoadFile(_L.nIdFileTemplate);
  _L.sXmlText = _L.oFileTemplate.getValue();
  // Merge del template
  _L.sRetHTML = clu.func.FW.xmltemplate.getMergedXml({sSourceXml: _L.sXmlText,
                                                      oMapMarkersValues: _P.oPeriodVattSettlementsSavedData.oMapMarkersValues,
                                                      oMapMarkerset_MarkersValues: _P.oPeriodVattSettlementsSavedData.oMapMarkerset_MarkersValues,
                                                      oCallback_VerboseDebug: function()
                                                                              {
                                                                              }
                                                     });
  // Rimuove i tag <clu_marker_set_wrapper> e </clu_marker_set_wrapper> dal XML
  _L.sRetHTML = clu.func.IL.ClientReports.removeAllExtraTagXml({sXml: _L.sRetHTML});

  return _L.sRetHTML;

}

// =======================================================================================
// Rimuove gli extra tag
// =======================================================================================
// PARAMETRI:
//   sXml: Xml restituito dalla clu.func.FW.xmltemplate.getMergedXml
// RETURN:
//   Stringa Xml senza gli extra tag (clu_marker_set_wrapper, clu_conditional_area_susp clu_conditional_area_cash)
// =======================================================================================
clu.func.IL.ClientReports.removeAllExtraTagXml = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'sXml'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sFunctionName = 'clu.func.IL.ClientReports.removeAllExtraTagXml';

  _L.sXml = clu.func.IL.ClientReports.removeExtraTagXml({sXml: _P.sXml,
                                                             sTagName: 'clu_marker_set_wrapper',
                                                             bRemoveAllTagChildNodes: false});



  return _L.sXml;
}

// =======================================================================================
// Rimuove un singolo tag
// =======================================================================================removeExtraTagXml
// PARAMETRI:
//   sXml: Xml nel quale rimuovere il tag
//   sTagName: Tag da rimuovere
//   bRemoveAllTagChildNodes: se true rimuove anche tutti i nodi figli del tag name specificato
// RETURN:
//   Stringa Xml senza l'extra tag specificato
// =======================================================================================
clu.func.IL.ClientReports.removeExtraTagXml = function(_P)
{
  var _L = {};
  _L.oaParDescr = new Array({id: 'sXml'},
                            {id: 'sTagName'},
                            {id: 'bRemoveAllTagChildNodes'});
  _P = clu.func.FW.common.buildParamStruct(_P, _L.oaParDescr);

  _L.sFunctionName = 'clu.func.IL.ClientReports.removeExtraTagXml';

  _L.sRetXml = _P.sXml;
  if (!_P.bRemoveAllTagChildNodes)
  {
    _L.sRetXml = clu.func.FW.string.replaceAll({sStringa: _L.sRetXml,
                                                sFind: '<' + _P.sTagName + '>',
                                                sReplace: ''});

    _L.sRetXml = clu.func.FW.string.replaceAll({sStringa: _L.sRetXml,
                                                sFind: '</' + _P.sTagName + '>',
                                                sReplace: ''});
  }
  else
  {
    _L.nStart = 0;
    _L.nEnd = 0;
    _L.sOutput = _P.sXml;
    _L.sStartToken = '<' + _P.sTagName + '>';
    _L.sEndToken = '</' + _P.sTagName + '>';

    while(_L.nStart >= 0)
    {
      _L.nStart = _L.sOutput.indexOf(_L.sStartToken);
      if(_L.nStart >= 0)
      {
        _L.nEnd = _L.sOutput.indexOf(_L.sEndToken);
        _L.sInner = _L.sOutput.substr(_L.nStart, _L.nEnd - _L.nStart + _L.sEndToken.length);
        _L.sOutput = _L.sOutput.replace(_L.sInner,'');
      }
    }
  }

  return _L.sRetXml;
}




clu.sui.IL.AppsRunner.run = function(request, response)
{
  clu.sui.IL.AppsRunner.manageAppRedererRequest({oRequest: request, 
                                                   oResponse: response})
}

clu.sui.IL.AppsRunner.manageAppRedererRequest = function(_P)
{
	var _L = {};
  
  
	clu.func.IL.ClientReports.manageSession();
  
	clu.func.IL.ClientReports.setClientApplicationId();
  
	_L.oLogRequest = {};
	
  _L.sApp = _P.oRequest.getParameter('appid')
  _L.bAppIsRunnable = true;
	
	// in base al parametro appid mandato alla suitelet
	// creo il form e decido quale index APP runnare
  
  _L.oaRstClientReports = clu.tab.IL.ClientReport.proxy.getRecord({sUrlKeyID: _L.sApp})
  
  if (_L.oaRstClientReports.length != 1)
  {
    _L.oForm = nlapiCreateForm('Error');
		_L.bAppIsRunnable = false
  }
  else
  {
     _L.oRecClientReport = _L.oaRstClientReports[0];
     
     _L.sAppName = _L.oRecClientReport.getValue(clu.tab.IL.ClientReport.fields.AppName.id)
     _L.sIndexPath = _L.oRecClientReport.getValue(clu.tab.IL.ClientReport.fields.IndexPath.id)
     _L.sFileProxyScriptId = _L.oRecClientReport.getValue(clu.tab.IL.ClientReport.fields.SuiteletFileProxyID.id)
     _L.sDataProxyScriptId = _L.oRecClientReport.getValue(clu.tab.IL.ClientReport.fields.SuiteletDataProxyID.id)
     _L.sIsDebugMode = _L.oRecClientReport.getValue(clu.tab.IL.ClientReport.fields.IsDebugMode.id)
     
     if (clu.func.FW.string.isEmptyString(_L.sIsDebugMode))_L.sIsDebugMode = clu.cnst.checkbox.unchecked;
     
     if (clu.func.FW.string.isEmptyString(_L.sAppName) || clu.func.FW.string.isEmptyString(_L.sIndexPath))
     {
        _L.oForm = nlapiCreateForm('Error');
        _L.bAppIsRunnable = false
        
        clu.func.IL.ReportsDebugger._log_Error({sWhichMethod: 'clu.sui.IL.AppsRunner.manageAppRedererRequest', sLogMessage: 'Mandatory parameters of [IL] Client Report are not setted for this APP (AppName OR IndexPath)'}) 
     }
     else
     {
       if (clu.func.FW.string.isEmptyString(_L.sFileProxyScriptId) || clu.func.FW.string.isEmptyString(_L.sDataProxyScriptId))
       {
          _L.oForm = nlapiCreateForm('Error');
          _L.bAppIsRunnable = false
          
          clu.func.IL.ReportsDebugger._log_Error({sWhichMethod: 'clu.sui.IL.AppsRunner.manageAppRedererRequest', sLogMessage: 'Mandatory parameters of [IL] Client Report are not setted for this APP (SuiteletFileProxyID OR SuiteletDataProxyID)'}) 
       }
       else
       {
         _L.oForm = nlapiCreateForm(_L.sAppName);
         _L.nIdAppIndexFile = _L.sIndexPath;
       }
     }

  }
	
	_L.oLogRequest.sApp = _L.sApp;
	_L.oLogRequest.nIdAppIndexFile = _L.nIdAppIndexFile;
	_L.oLogRequest.sFileProxyScriptId = _L.sFileProxyScriptId;
	_L.oLogRequest.sDataProxyScriptId = _L.sDataProxyScriptId;
	_L.oLogRequest.sIsDebugMode = _L.sIsDebugMode;
	_L.oLogRequest.sIdSession = clu.func.IL.ClientReports.getClientSessionId()
	
	_L.oContext = nlapiGetContext();
	
	_L.oLogUserContext = {};
	
	_L.oLogUserContext.sIdCulture = _L.oContext.getPreference('LANGUAGE');
	_L.oLogUserContext.sTimeZone = _L.oContext.getPreference('TIMEZONE');
	_L.oLogUserContext.sDateFormat = _L.oContext.getPreference('DATEFORMAT');
	_L.oLogUserContext.sTimeFormat = _L.oContext.getPreference('TIMEFORMAT');
	_L.oLogUserContext.sNumberFormat = _L.oContext.getPreference('NUMBERFORMAT');
	
	_L.oLogUserContext.sIdUserAccount = _L.oContext.getCompany();
	_L.oLogUserContext.sUserEmail = _L.oContext.getEmail();
	_L.oLogUserContext.sIdUser = _L.oContext.getUser();
	_L.oLogUserContext.sUserName = _L.oContext.getName();
	_L.oLogUserContext.sIdUserRole = _L.oContext.getRole();
	
	_L.oLogCompleteRequest = {oLogRequest: _L.oLogRequest, oLogUserContext: _L.oLogUserContext};
	
	clu.func.IL.ReportsDebugger._log_Audit({sWhichMethod: 'clu.sui.IL.AppsRunner.manageAppRedererRequest', sLogMessage: JSON.stringify(_L.oLogCompleteRequest)})
	
	// aggiungo un campo di tipo inlinehtml nel form
  _L.oInlineHtml = _L.oForm.addField(clu.sui.IL.AppsRunner.fields.AppRunnerIFrame, 'inlinehtml');
	
	_L.sHtmlLoadingStyles = '';
	_L.sHtmlLoadingStyles += '<style>'
	_L.sHtmlLoadingStyles += '#loading {'
  _L.sHtmlLoadingStyles += 'width: 100%;'
  _L.sHtmlLoadingStyles += 'height: 100%;'
 	_L.sHtmlLoadingStyles += ' top: 0px;'
  _L.sHtmlLoadingStyles += 'left: 0px;'
  _L.sHtmlLoadingStyles += 'position: fixed;'
  _L.sHtmlLoadingStyles += 'display: block;'
  _L.sHtmlLoadingStyles += 'opacity: 0.7;'
  _L.sHtmlLoadingStyles += 'background-color: #fff;'
  _L.sHtmlLoadingStyles += 'z-index: 99;'
  _L.sHtmlLoadingStyles += 'text-align: center;'
	_L.sHtmlLoadingStyles += '}'

	_L.sHtmlLoadingStyles += '#loading-image {'
	_L.sHtmlLoadingStyles += 'position: absolute;'
	_L.sHtmlLoadingStyles += 'top: 200px;'
	_L.sHtmlLoadingStyles += 'left: 200px;'
	_L.sHtmlLoadingStyles += 'z-index: 100;'
	_L.sHtmlLoadingStyles += '}'
	_L.sHtmlLoadingStyles += '</style>'
	
	if (_L.bAppIsRunnable)
	{
		_L.sHtml = '';
		
		_L.sHtml += _L.sHtmlLoadingStyles;
		
		_L.sHtml += '<div id="loading">'
		_L.sHtml += '<img id="loading-image" src="scriptlet.nl?script=' + _L.sFileProxyScriptId + '&deploy=1&fileId=Resources/ajax-loader.gif" alt="Loading..." />'
		_L.sHtml += '</div>'
		
		_L.sHtml += '<iframe id="AppInFrame" src="scriptlet.nl?script=' + _L.sFileProxyScriptId + '&deploy=1&fileId='+ _L.nIdAppIndexFile +'&dp='+ _L.sDataProxyScriptId +'&fp='+ _L.sFileProxyScriptId + '&dm='+ _L.sIsDebugMode + '&sid='+ clu.func.IL.ClientReports.getClientSessionId() + '" style="border:0px #FFFFFF none;" scrolling="no" frameborder="0" marginheight="0px" marginwidth="0px" heigth="400px" width="900px"></iframe>';
		_L.sHtml += '<script>';
		_L.sHtml += 'jQuery(document).ready(function(){';
		_L.sHtml += 'if (jQuery("#AppInFrame")){';
		_L.sHtml += ' var lastHeight = 0, curHeight = 0, lastWidth = 0, curWidth = 0; ';
		_L.sHtml += ' setInterval(function(){ ';
		_L.sHtml += '   try{ ';
		_L.sHtml += '   	curHeight = jQuery("#AppInFrame")[0].contentWindow.document.documentElement.scrollHeight; ';
		_L.sHtml += '   	curWidth = jQuery("#AppInFrame")[0].contentWindow.document.documentElement.scrollWidth; ';
		_L.sHtml += '   	if ( curHeight != lastHeight ) {';
		_L.sHtml += '     	jQuery("#AppInFrame")[0].style.height = (lastHeight = curHeight) + "px"; ' ;
		_L.sHtml += '   	}';
		_L.sHtml += '   	if ( curWidth != lastWidth ) {';
		_L.sHtml += '     	jQuery("#AppInFrame")[0].style.width = (lastWidth = curWidth) + "px"; ' ;
		_L.sHtml += '   	}';
		_L.sHtml += '   }catch(oExc){ '
		_L.sHtml += ' }' 
		// catch "muto" serve solo in caso iframe non sia ancora stato caricato, dato che 
		// tanto questo script non fa altro che regolare altezza e larghezza dell'iframe regolandosi
		// in base ad altezza larghezza contenuto, non puo causare problemi
		_L.sHtml += ' },500)}';;
		_L.sHtml += '})';
		_L.sHtml += '</script>';
  	
		// setto il valore di default del campo html aggiunto nella pagina
  	_L.oInlineHtml.setDefaultValue(_L.sHtml);
	}
  else
  {
    _L.oInlineHtml.setDefaultValue('An error occurred, please contact support');
  }
	
	// renderizzo il form
  _P.oResponse.writePage(_L.oForm);
	
}

