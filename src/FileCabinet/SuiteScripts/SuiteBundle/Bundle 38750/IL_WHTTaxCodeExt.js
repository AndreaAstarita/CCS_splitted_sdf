// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="e87ba5b298bd88b75192f780041191eced661744", TAG="e87ba5b298bd88b75192f780041191eced661744"
//    js\raw\ItalianAccountingLocalization\form\IL_WHTTaxCodeExt.js
// -------------------------------------------------------------------------------

var DrawVirtualFieldsBeforeLoad = function(type,form, request){

  nlapiLogExecution('AUDIT','DrawVirtualFieldsBeforeLoad','Begin, type: ' + type);

  var nameFld = form.getField('name');
  nameFld.setDisplayType('disabled');
  nameFld.setMandatory(false);

  var custrecord_clu_il_whttaxcode_idFld = form.getField('custrecord_clu_il_whttaxcode_id');
  custrecord_clu_il_whttaxcode_idFld.setDisplayType('hidden');

  if (type != 'view'){
    nlapiLogExecution('AUDIT','DrawVirtualFieldsBeforeLoad','Going to get wht tax code id');
    var CurrentWHTTaxCodeId = nlapiGetFieldValue('custrecord_clu_il_whttaxcode_id');
    nlapiLogExecution('AUDIT','DrawVirtualFieldsBeforeLoad','CurrentWHTTaxCodeId: ' + CurrentWHTTaxCodeId);

    nlapiLogExecution('AUDIT','DrawVirtualFieldsBeforeLoad','Going to add virtual tax code select field');
    form.addFieldGroup('custpage_fldgrp_taxcodeestedo', 'WHT Tax Code esteso');
    var VirtualWHTTaxCodeSelect = form.addField('custpage_clu_il_virtualwhttaxcodes', 'select', 'WHT Tax Code',null,'custpage_fldgrp_taxcodeestedo');
    VirtualWHTTaxCodeSelect.setMandatory(true);

    form.addFieldGroup('custpage_fldgrp_legenda', 'Legenda tipologie reddituali');

    var VirtualHTMLLegend = form.addField('custpage_cluil_htmllegend', 'inlinehtml', '',null,'custpage_fldgrp_legenda');
    VirtualHTMLLegend.setDefaultValue(getTipRedditHTMLLegenda());

    if (type != 'create'){
      VirtualWHTTaxCodeSelect.setDisplayType('disabled');
    }

    var Columns = [
      new nlobjSearchColumn('custrecord_4601_wtc_name'),
      new nlobjSearchColumn('custrecord_4601_wtc_istaxgroup'),
      new nlobjSearchColumn('internalid')
    ];

    var WHTTaxCodeSrch = nlapiSearchRecord('customrecord_4601_witaxcode',null,null,Columns)

    if (!WHTTaxCodeSrch){
      WHTTaxCodeSrch = [];
    }
    var WHTTaxCodes = [];

    for (var i=0; i < WHTTaxCodeSrch.length; i++){
      WHTTaxCodes.push({
        id: WHTTaxCodeSrch[i].getValue('internalid'),
        label: WHTTaxCodeSrch[i].getValue('custrecord_4601_wtc_name'),
        isGroup: WHTTaxCodeSrch[i].getValue('custrecord_4601_wtc_istaxgroup')
      });
    }

    nlapiLogExecution('DEBUG','DrawVirtualFieldsBeforeLoad','WHTTaxCodeSrch: ' + JSON.stringify(WHTTaxCodeSrch));
    nlapiLogExecution('AUDIT','DrawVirtualFieldsBeforeLoad','WHTTaxCodeSrch.length: ' + WHTTaxCodeSrch.length);

    var WHTTaxCodeId,WHTTaxCodeName;
    var selected;

    for (var i=0; i< WHTTaxCodes.length; i++){
      WHTTaxCodeId = WHTTaxCodes[i].id;
      WHTTaxCodeName = WHTTaxCodes[i].label;
      selected = false;

      nlapiLogExecution('DEBUG','DrawVirtualFieldsBeforeLoad','GOing to add select option with ID : ' + WHTTaxCodeId + ' name: ' +WHTTaxCodeName);

      if (CurrentWHTTaxCodeId)
      {
        if (parseInt(CurrentWHTTaxCodeId,10) == parseInt(WHTTaxCodeId,10)){
          nlapiLogExecution('DEBUG','DrawVirtualFieldsBeforeLoad','Option is current value, this is selected value');
          selected = true
        }
      }

      VirtualWHTTaxCodeSelect.addSelectOption(WHTTaxCodeId, WHTTaxCodeName, selected)

    }
  }



  nlapiLogExecution('AUDIT','DrawVirtualFieldsBeforeLoad','End');

};

var syncWhtTaxCodeBeforeSubmit = function(type){

  nlapiLogExecution('AUDIT','syncWhtTaxCodeBeforeSubmit','Begin');



  var NewRecord = nlapiGetNewRecord();
  var currentVirtualWHTTaxCodeId = NewRecord.getFieldValue('custpage_clu_il_virtualwhttaxcodes');
  var currentVirtualWHTTaxCodeName = NewRecord.getFieldValue('inpt_custpage_clu_il_virtualwhttaxcodes');

  var currentRealWHTTaxCodeId = NewRecord.getFieldValue('custrecord_clu_il_whttaxcode_id');
  var currentRealWHTTaxCodeTitle = NewRecord.getFieldText('custrecord_clu_il_whttaxcode_titolo');
  var currentRealWHTTaxCodeIdEntePrev = NewRecord.getFieldValue('custrecord_clu_il_whttaxcode_ente_previd');

  nlapiLogExecution('DEBUG','syncWhtTaxCodeBeforeSubmit','currentRealWHTTaxCodeId: ' + currentRealWHTTaxCodeId);
  nlapiLogExecution('DEBUG','syncWhtTaxCodeBeforeSubmit','currentVirtualWHTTaxCodeName: ' + currentVirtualWHTTaxCodeName);
  nlapiLogExecution('DEBUG','syncWhtTaxCodeBeforeSubmit','currentVirtualWHTTaxCodeId: ' + currentVirtualWHTTaxCodeId);

    var WHTTitleMap = {};

    WHTTitleMap['Contributo Previdenziale a carico percipiente'] = 'C';
    WHTTitleMap['Ritenuta a titolo di acconto'] = 'A';
    WHTTitleMap['Ritenuta a titolo di imposta'] = 'I';

  //Controllo obbligatorieta
  if(currentRealWHTTaxCodeTitle.toLowerCase() == "contributo previdenziale a carico percipiente" && currentRealWHTTaxCodeIdEntePrev == "") {
      throw "Per i TITOLO  'Contributo Previdenziale a carico percipiente' è obbligatorio specificare anche l'Ente Previdenziale";
  }
  //Controllo duplicati
  if (type == 'create'){

    var Filters = [
      new nlobjSearchFilter('custrecord_clu_il_whttaxcode_id',null,'equalTo',currentVirtualWHTTaxCodeId)
    ];
    var Columns = [
      new nlobjSearchColumn('internalid')
    ];

    var WHTTaxCodeExtSrch = nlapiSearchRecord(nlapiGetRecordType(),null,Filters,Columns);

    if (!WHTTaxCodeExtSrch){
      WHTTaxCodeExtSrch = [];
    }

    if (WHTTaxCodeExtSrch.length > 0){
        nlapiLogExecution('AUDIT','syncWhtTaxCodeBeforeSubmit','WHTTaxCodeExtSrch: ' + JSON.stringify(WHTTaxCodeExtSrch));

        throw 'WHT Tax Code già esistente; impossibile estendere più volte lo stesso tax code. ID Tax Code esistente: ' + WHTTaxCodeExtSrch[0].getId();
    }
      NewRecord.setFieldValue('custrecord_clu_il_whttaxcode_id',currentVirtualWHTTaxCodeId);
      NewRecord.setFieldValue('name',currentVirtualWHTTaxCodeName);
      NewRecord.setFieldValue('custrecord_clu_il_whttaxcode_isgroup', nlapiLookupField('customrecord_4601_witaxcode', currentVirtualWHTTaxCodeId, 'custrecord_4601_wtc_istaxgroup'));
  }

  nlapiLogExecution('AUDIT','syncWhtTaxCodeBeforeSubmit','Setting new WHT Tax Code id in real field: ' + currentVirtualWHTTaxCodeId);


  nlapiLogExecution('AUDIT','syncWhtTaxCodeBeforeSubmit','End');

}

var getTipRedditHTMLLegenda = function(){
    var TipRedditHTMLLegenda = "<div align='justify'><b style='margin-top: 20px; align='justify'>Tipologie reddituali da indicare nel modello 730\/REDDITI Persone Fisiche 2017</b></br></br>" +
        "B – utilizzazione economica, da parte dell’autore o dell’inventore, di opere dell’ingegno, di brevetti industriali e di processi, formule o informazioni relativi ad esperienze acquisite in campo industriale, commerciale o scientifico;</br>" +
        "C – utili derivanti da contratti di associazione in partecipazione e da contratti di cointeressenza, quando l’apporto è costituito esclusivamente dalla prestazione di lavoro;</br>" +
        "D – utili spettanti ai soci promotori ed ai soci fondatori delle società di capitali;</br>E – levata di protesti cambiari da parte dei segretari comunali;</br>L – redditi derivanti dall’utilizzazione economica di opere dell’ingegno, di brevetti industriali e di processi, formule e informazioni relativi a esperienze acquisite in campo industriale, commerciale o scientifico, che sono percepiti dagli aventi causa a titolo gratuito (ad es. eredi e legatari dell’autore e inventore);</br>L1 – redditi derivanti dall’utilizzazione economica di opere dell’ingegno, di brevetti industriali e di processi, formule e informazioni relativi a esperienze acquisite in campo industriale, commerciale o scientifico, che sono percepiti da soggetti che abbiano acquistato a titolo oneroso i diritti alla loro utilizzazione;</br>M – prestazioni di lavoro autonomo non esercitate abitualmente;</br>M1 – redditi derivanti dall’assunzione di obblighi di fare, di non fare o permettere;</br>M2 – prestazioni di lavoro autonomo non esercitate abitualmente per le quali sussiste l’obbligo di iscrizione alla Gestione Separata ENPAPI;</br>N – indennità di trasferta, rimborso forfetario di spese, premi e compensi erogati:</br>– nell’esercizio diretto di attività sportive dilettantistiche;</br>– in relazione a rapporti di collaborazione coordinata e continuativa di carattere amministrativo-gestionale di natura non professionale resi a favore di società e associazioni sportive dilettantistiche e di cori, bande e filodrammatiche da parte del direttore e dei collaboratori tecnici;</br>O – prestazioni di lavoro autonomo non esercitate abitualmente, per le quali non sussiste l’obbligo di iscrizione alla gestione separata (Circ. INPS n. 104\/2001);</br>O1 – redditi derivanti dall’assunzione di obblighi di fare, di non fare o permettere, per le quali non sussiste l’obbligo di iscrizione alla gestione separata (Circ. INPS n. 104\/2001);</br>V1 – redditi derivanti da attività commerciali non esercitate abitualmente (ad esempio, provvigioni corrisposte per prestazioni occasionali ad agente o rappresentante di commercio, mediatore, procacciatore d’affari);</br></br>Tipologie reddituali da indicare esclusivamente nel modello REDDITI Persone Fisiche 2017 in quanto assoggettate a ritenutaa titolo d’acconto ovvero tipologie reddituali da non indicare in nessun modello di dichiarazione in quanto la tassazione</br>si è resa già definitiva</br>A – prestazioni di lavoro autonomo rientranti nell’esercizio di arte o professione abituale;</br>G – indennità corrisposte per la cessazione di attività sportiva professionale;</br>H – indennità corrisposte per la cessazione dei rapporti di agenzia delle persone fisiche e delle società di persone con esclusione</br>delle somme maturate entro il 31 dicembre 2003, già imputate per competenza e tassate come reddito d’impresa;</br>I – indennità corrisposte per la cessazione da funzioni notarili;</br>P – compensi corrisposti a soggetti non residenti privi di stabile organizzazione per l’uso o la concessione in uso di</br>attrezzature industriali, commerciali o scientifiche che si trovano nel territorio dello Stato ovvero a società svizzere</br>o stabili organizzazioni di società svizzere che possiedono i requisiti di cui all’art. 15, comma 2 dell’Accordo tra</br>la Comunità europea e la Confederazione svizzera del 26 ottobre 2004 (pubblicato in G.U.C.E. del 29 dicembre</br>2004 n. L385\/30);</br>Q – provvigioni corrisposte ad agente o rappresentante di commercio monomandatario;</br>R – provvigioni corrisposte ad agente o rappresentante di commercio plurimandatario;</br>S – provvigioni corrisposte a commissionario;</br>T – provvigioni corrisposte a mediatore;</br>U – provvigioni corrisposte a procacciatore di affari;</br>V – provvigioni corrisposte a incaricato per le vendite a domicilio; provvigioni corrisposte a incaricato per la vendita</br>porta a porta e per la vendita ambulante di giornali quotidiani e periodici (L. 25 febbraio 1987, n. 67);</br>V2 – redditi derivanti dalle prestazioni non esercitate abitualmente rese dagli incaricati alla vendita diretta a domicilio;</br>W – corrispettivi erogati nel 2016 per prestazioni relative a contratti d’appalto cui si sono resi applicabili le disposizioni</br>contenute nell’art. 25-ter del D.P.R. n. 600 del 29 settembre 1973;</br>X – canoni corrisposti nel 2004 da società o enti residenti ovvero da stabili organizzazioni di società estere di cui all’art. 26-quater, comma 1, lett. a) e b) del D.P.R. 600 del 29 settembre 1973, a società o stabili organizzazioni di società, situate in altro stato membro dell’Unione Europea in presenza dei requisiti di cui al citato art. 26-quater,</div>";

  return TipRedditHTMLLegenda;
}
