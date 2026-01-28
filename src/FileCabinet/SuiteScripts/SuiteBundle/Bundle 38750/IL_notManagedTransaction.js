// -------------------------------------------------------------------------------
// source files tracked by: COMMIT="e87ba5b298bd88b75192f780041191eced661744", TAG="e87ba5b298bd88b75192f780041191eced661744"
//    js\raw\Framework\conf\FW_Constants.js
//    js\raw\ItalianAccountingLocalization\conf\IL_Constants.js
//    js\raw\ItalianAccountingLocalization\form\IL_notManagedTransaction.js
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

/**
 * Created by nb-abdelhamid on 16/06/2017.
 */


BeforeLoad = function(Type, Form, Request)
{

  nlapiLogExecution( "AUDIT","BeforeLoad", "begin");
  try {
    nlapiLogExecution("DEBUG","BeforeLoad","Record Type: "+nlapiGetRecordType());
    hideAllIALFields_BeforeLoad();
    hideAllIALSublit_BeforeLoad(Form);
  }
  catch (exc)
  {
    nlapiLogExecution("ERROR", "BeforeLoad", "Exc: " + exc.toString() + ' on line: ' + exc.lineNumber || 'unknown');
  }
  nlapiLogExecution( "AUDIT","BeforeLoad", "end");
}
hideAllIALFields_BeforeLoad = function()
{
  nlapiLogExecution( "AUDIT","hideAllIALFields_BeforeLoad", "begin");
  try {
    var fieldsId = [];
    var ctx = nlapiGetContext();
    var fieldsToHide = (ctx.getSetting('script', 'custscript_clu_il_fields_to_hide_nonial'));
    if (fieldsToHide) {
        var fieldsToHideObj = JSON.parse(fieldsToHide);
        fieldsId = fieldsToHideObj.fields;
        nlapiLogExecution("DEBUG", "SelfImpl_BeforeLoad hideAllIALFields_BeforeLoad", "get fields to hide from script param");
    }
    nlapiLogExecution("DEBUG", "hideAllIALFields_BeforeLoad", 'nascondo transaction body fields (' + fieldsId + ')');
    var field;
    for (var i = 0; i < fieldsId.length; i++) {
      nlapiLogExecution("DEBUG", "hideAllIALFields_BeforeLoad", 'campo con id: ' + fieldsId[i] + '...');
      field = nlapiGetField(fieldsId[i].fldid);
      if (field != null) {
        nlapiLogExecution("DEBUG", "hideAllIALFields_BeforeLoad", 'esiste: setto display type hidden');
        field.setDisplayType('hidden');
      }
    }

    fieldsId = [];
    for (var colIdx in clu.trancolfld.IL) {
      fieldsId.push(clu.trancolfld.IL[colIdx].id);
    }
    nlapiLogExecution("DEBUG", "hideAllIALFields_BeforeLoad", 'nascondo transaction column fields (' + fieldsId + ')');
    var sublistsIds = new Array('expense',
                                'expcost',
                                'item',
                                'description',
                                'itemcost',
                                'time',
                                'line');

    for (var i = 0; i < sublistsIds.length; i++) {
      var sublistId = sublistsIds[i];
      nlapiLogExecution("DEBUG", "hideAllIALFields_BeforeLoad", 'sublist: ' + sublistId);
      for (var j = 0; j < fieldsId.length; j++) {
        nlapiLogExecution("DEBUG", "hideAllIALFields_BeforeLoad", 'colonna con id: ' + fieldsId[j] + '...');
        field = nlapiGetLineItemField(sublistId, fieldsId[j]);
        if (field != null) {
          nlapiLogExecution("DEBUG", "hideAllIALFields_BeforeLoad", 'esiste: setto display type hidden');
          field.setDisplayType('hidden');
        }
      }
    }
  }
  catch (exc){
    nlapiLogExecution("ERROR", "hideAllIALFields_BeforeLoad catch", "Exc: " + exc.toString() + ' on line: ' + exc.lineNumber || 'unknown');
    return;
  }
  nlapiLogExecution( "AUDIT","hideAllIALFields_BeforeLoad", "end");
}
hideAllIALSublit_BeforeLoad = function(form)
{
  nlapiLogExecution( "AUDIT","hideAllIALSublit_BeforeLoad", "begin");

  try {
    var ialSublist = [];
    var ctx = nlapiGetContext();
    var fieldsToHide = (ctx.getSetting('script', 'custscript_clu_il_fields_to_hide_nonial'));
    if (fieldsToHide) {
        var fieldsToHideObj = JSON.parse(fieldsToHide);
        ialSublist = fieldsToHideObj.sublist;
        nlapiLogExecution("DEBUG", "SelfImpl_BeforeLoad hideAllIALSublit_BeforeLoad", "get fields to hide from script param");
    }
    for(var i = 0; i < ialSublist.length ;i++ )
    {
      if (form.getSubList(ialSublist[i])){
        nlapiLogExecution("DEBUG","hideAllIALSublit_BeforeLoad", "going to hide sublist: "+ialSublist[i]);
        form.getSubList(ialSublist[i]).setDisplayType('hidden');
      }
    }
  }
  catch(exc)
  {
    nlapiLogExecution("ERROR", "hideAllIALSublit_BeforeLoad catch", "Exc: " + exc.toString() + ' on line: ' + exc.lineNumber || 'unknown');
    return;
  }
  nlapiLogExecution( "AUDIT","hideAllIALSublit_BeforeLoad", "end");
}
