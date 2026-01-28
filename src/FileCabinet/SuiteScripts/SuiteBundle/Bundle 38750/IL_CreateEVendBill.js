define('IL_EVendBill_Creator', ['CLU_Searches_v3', 'module'],
	function (Search, module){


		var _formatDate = function (DatePartString) {
			if (DatePartString) {
				var DateParts = DatePartString.split('-');

				if (DateParts.length > 0) {
					var year = parseInt(DateParts[0], 10);
					var month = parseInt(DateParts[1], 10);
					var day = parseInt(DateParts[2], 10);

					return new Date(year, month - 1, day);
				} else {
					return null;
				}
			} else {
				return null;
			}
		}

		var _getCurrencyIdByDivisa = function (divisa) {
			var SearchFilters = [];
			SearchFilters.push(new nlobjSearchFilter('symbol', null, 'is', divisa));
			var currencies = Search.getResults({
				rectype: 'currency',
				filters: SearchFilters,
				cols: [{"name": "name"}, {"name": "symbol"}]
			});
			return currencies[0].id;
		};

		var _getDocumentTypeRecord = function (documentType) {
			var SearchFilters = [];
			SearchFilters.push(new nlobjSearchFilter('name', null, 'contains', documentType));
			var documentTypes = Search.getResults({
				rectype: 'customrecord_clu_il_document_type',
				filters: SearchFilters,
				cols: [{"name": "name"}, {"name": "custrecord_clu_il_documenttype_trantype"}]
			});
			if (documentTypes.length > 0) {
				return documentTypes[0].id;
			} else {
				throw 'Missing [IL] Document Type with name ' + documentType;
			}
		};

		var _getDefaultFormForCurrentVendor = function (configRecordId, vendorId, recordType) {
			var filters = [];
			filters.push(new nlobjSearchFilter('custrecord_il_evendbill_config_rec', null, 'is', configRecordId));
			filters.push(new nlobjSearchFilter('custrecord_il_evendbill_form_vendor', null, 'anyof', [vendorId]));

			var recordSrch = Search.getResults({
				rectype: 'customrecord_il_evendbill_def_vend_forms',
				filters: filters,
				cols: [{name: 'custrecord_il_evendbill_form'}, {name: 'custrecord_il_evendbill_vendcred_form'}]
			});

			if (recordSrch.length > 0) {
				if (recordType == 'vendorbill') {
					return recordSrch[0].custrecord_il_evendbill_form;
				} else if (recordType == 'vendorcredit') {
					return recordSrch[0].custrecord_il_evendbill_vendcred_form;
				} else {
					throw '[_getDefaultFormForCurrentVendor] Record Type not recognised - ' + recordType;
				}
			} else {
				return '';
			}
		};

		var _getPaymentMethodFromCode = function (EbillPaymentMethod) {
			//TODO!! dividere in due funzioni oppure commentare meglio e modificare nome delle variabili
			// GETTING EbillPaymentMethodId from record  customrecord_clu_il_etranpymntcode because I need the id to filter in the record customrecord_clu_il53
			var EbillPaymentMethodId = '';
			var filters = [];
			filters.push(new nlobjSearchFilter('name', null, 'is', EbillPaymentMethod));

			var recordSrch = Search.getResults({
				rectype: 'customrecord_clu_il_etranpymntcode',
				filters: filters,
				cols: [{name: 'internalid'}]
			});

			if (recordSrch.length > 0) {
				EbillPaymentMethodId = recordSrch[0].id;
			} else {
				throw 'Cannot find EVendor Bill Payment Method code - ' + EbillPaymentMethod
			}


			filters = [];
			filters.push(new nlobjSearchFilter('custrecord_clu_il_etranpmntmethodcode', null, 'anyof', EbillPaymentMethodId));
			filters.push(new nlobjSearchFilter('custrecord_clu_il53_4', null, 'is', 'F'));
			filters.push(new nlobjSearchFilter('isinactive', null, 'is', 'F'));

			recordSrch = Search.getResults({
				rectype: 'customrecord_clu_il53',
				filters: filters,
				cols: [{name: 'custrecord_clu_il53_1'}]
			});


			if (recordSrch.length > 0) {
				nlapiLogExecution('DEBUG', 'payment method', 'recordSrch[0].id: ' + recordSrch[0].id);
				return recordSrch[0].id;
			} else {
				nlapiLogExecution('DEBUG', 'payment method', 'recordSrch[0].id: null');
				return '';
			}
		};

		var _getNaturaId = function (natura) {
			if (natura) {
				var srch = Search.getResults({
					rectype: 'customlist_clu_il_natura',
					cols: [{name: 'name'}, {name: 'internalid'}],
					filters: [new nlobjSearchFilter('name', null, 'contains', natura)]
				});

				if (srch.length > 0) {
					return srch[0].id
				}
			}
		};

		var _getTaxCodeExpenseAccountToSet = function (configRecId, vendorId, aliquotaIva, natura) {

			var naturaId = _getNaturaId(natura);

			nlapiLogExecution('DEBUG', '_getTaxCodeExpenseAccountToSet', 'vendorId: ' + vendorId);
			nlapiLogExecution('DEBUG', '_getTaxCodeExpenseAccountToSet', 'configRecordId: ' + configRecId);
			nlapiLogExecution('DEBUG', '_getTaxCodeExpenseAccountToSet', 'aliquotaIva: ' + aliquotaIva);
			var expenseAccFound = false;
			var taxCodeFound = false;

			var msgError = '';

			var retObj = {};
			retObj.success = true;


			if (aliquotaIva == 0) {
				if (typeof naturaId == 'undefined') {
					nlapiLogExecution('ERROR', '_getDefaultFormForCurrentVendor', 'Cannot find Natura ' + natura + ' on netsuite (customlist_clu_il_natura)');
					msgError = 'Nessuna Natura con nome |' + natura + '| trovata su Netsuite (customlist_clu_il_natura)';
					retObj.success = false;
					retObj.msgError = msgError;
				}
			}

			if(retObj.success) {

				//1°
				var filters = [];
				filters.push(new nlobjSearchFilter('custrecord_il_evendbill_tax_rate', null, 'equalto', aliquotaIva));
				filters.push(new nlobjSearchFilter('custrecord_il_evendbill_config_record', null, 'is', configRecId));
				filters.push(new nlobjSearchFilter('custrecord_il_evendbill_vendor', null, 'is', vendorId));
				if (aliquotaIva == 0) {
					filters.push(new nlobjSearchFilter('custrecord_il_evendbill_natura', null, 'is', naturaId));
				}

				var recordSrch = Search.getResults({
					rectype: 'customrecord_il_evendbill_def_tax_codes',
					filters: filters,
					cols: [{name: 'custrecord_il_evendbill_tax_code'}, {name: 'custrecord_il_evendbill_expense_account'}, {name: 'custrecord_il_evendbill_natura'}]
				});

				if (recordSrch.length == 1) {
					if (recordSrch[0].custrecord_il_evendbill_tax_code) {
						retObj.taxCode = recordSrch[0].custrecord_il_evendbill_tax_code;
						taxCodeFound = true;
						nlapiLogExecution('DEBUG', '_getDefaultFormForCurrentVendor', 'TaxCode: ' + retObj.taxCode);
					}
					if (recordSrch[0].custrecord_il_evendbill_expense_account) {
						retObj.expenseAccount = recordSrch[0].custrecord_il_evendbill_expense_account;
						expenseAccFound = true;
						nlapiLogExecution('DEBUG', '_getDefaultFormForCurrentVendor', 'ExpenseAcc: ' + retObj.expenseAccount);
					}
				} else if (recordSrch.length > 1) {
					msgError = 'Trovato più di un record di configurazione tax code/expense legato all\'aliquota iva/vendor';
				}

				if (expenseAccFound == false) {

					//2°
					nlapiLogExecution('DEBUG', '_getTaxCodeExpenseAccountToSet', '//2°');
					var filters = [];
					filters.push(new nlobjSearchFilter('custrecord_il_evendbill_config_record', null, 'is', configRecId));
					filters.push(new nlobjSearchFilter('custrecord_il_evendbill_vendor', null, 'is', vendorId));
					filters.push(new nlobjSearchFilter('custrecord_il_evendbill_tax_rate', null, 'isempty', null));
					if (aliquotaIva == 0) {
						filters.push(new nlobjSearchFilter('custrecord_il_evendbill_natura', null, 'is', naturaId));
					}

					recordSrch = Search.getResults({
						rectype: 'customrecord_il_evendbill_def_tax_codes',
						filters: filters,
						cols: [{name: 'custrecord_il_evendbill_tax_code'}, {name: 'custrecord_il_evendbill_expense_account'}, {name: 'custrecord_il_evendbill_natura'}]
					});
					nlapiLogExecution('DEBUG', '_getTaxCodeExpenseAccountToSet', 'recordSrch: ' + JSON.stringify(recordSrch));


					if (recordSrch.length == 1) {
						if (taxCodeFound == false) {
							if (recordSrch[0].custrecord_il_evendbill_tax_code) {
								retObj.taxCode = recordSrch[0].custrecord_il_evendbill_tax_code;
								taxCodeFound = true;
								nlapiLogExecution('DEBUG', '_getDefaultFormForCurrentVendor', 'TaxCode: ' + retObj.taxCode);
							}
						}
						if (recordSrch[0].custrecord_il_evendbill_expense_account) {
							retObj.expenseAccount = recordSrch[0].custrecord_il_evendbill_expense_account;
							expenseAccFound = true;
							nlapiLogExecution('DEBUG', '_getDefaultFormForCurrentVendor', 'ExpenseAcc: ' + retObj.expenseAccount);
						}

						retObj.natura = recordSrch[0].custrecord_il_evendbill_natura;

					} else if (recordSrch.length > 1) {
						msgError = 'Trovato più di un record di configurazione tax code/expense legato al vendor';
					}

				}

				if (taxCodeFound == false) {
					//2°
					var filters = [];
					filters.push(new nlobjSearchFilter('custrecord_il_evendbill_config_record', null, 'is', configRecId));
					filters.push(new nlobjSearchFilter('custrecord_il_evendbill_tax_rate', null, 'equalto', aliquotaIva));
					filters.push(new nlobjSearchFilter('custrecord_il_evendbill_vendor', null, 'anyof', ['@NONE@']));
					if (aliquotaIva == 0) {
						filters.push(new nlobjSearchFilter('custrecord_il_evendbill_natura', null, 'is', naturaId));
					}

					recordSrch = Search.getResults({
						rectype: 'customrecord_il_evendbill_def_tax_codes',
						filters: filters,
						cols: [{name: 'custrecord_il_evendbill_tax_code'}, {name: 'custrecord_il_evendbill_expense_account'}, {name: 'custrecord_il_evendbill_natura'}]
					});


					if (recordSrch.length == 1) {
						if (recordSrch[0].custrecord_il_evendbill_tax_code) {
							retObj.taxCode = recordSrch[0].custrecord_il_evendbill_tax_code;
							taxCodeFound = true;
							nlapiLogExecution('DEBUG', '_getDefaultFormForCurrentVendor', 'TaxCode: ' + retObj.taxCode);
						}
						if (expenseAccFound == false) {
							if (recordSrch[0].custrecord_il_evendbill_expense_account) {
								retObj.expenseAccount = recordSrch[0].custrecord_il_evendbill_expense_account;
								expenseAccFound = true;
								nlapiLogExecution('DEBUG', '_getDefaultFormForCurrentVendor', 'ExpenseAcc: ' + retObj.expenseAccount);
							}
						}
					} else if (recordSrch.length > 1) {
						msgError = 'Trovato più di un record di configurazione tax code/expense legato all"aliquota iva=' + aliquotaIva;
					}

				}

				if (expenseAccFound == false) {
					//3°
					var defaultExpenseAcc = nlapiLookupField('vendor', vendorId, 'expenseaccount');

					if (defaultExpenseAcc) {
						retObj.expenseAccount = defaultExpenseAcc;
						expenseAccFound = true;
						nlapiLogExecution('DEBUG', '_getDefaultFormForCurrentVendor', 'ExpenseAcc: ' + retObj.expenseAccount);
					}
				}


				if (expenseAccFound == false) {
					if(msgError=='') {
						msgError = 'Nessun Expense Account trovato per il vendor con Id ' + vendorId + 'e con aliquota = ' + aliquotaIva;
						if (aliquotaIva == 0) {
							msgError += ' e Natura = ' + natura;
						}
					}
					nlapiLogExecution('ERROR', '_getDefaultFormForCurrentVendor', msgError);
				}
				if (taxCodeFound == false) {
					if(msgError=='') {
						msgError = 'Nessun Tax Code trovato per il vendor con Id ' + vendorId + ' e con aliquota = ' + aliquotaIva;
						if (aliquotaIva == 0) {
							msgError += ' e Natura = ' + natura;
						}
					}
					nlapiLogExecution('ERROR', '_getDefaultFormForCurrentVendor', msgError);
				}

				retObj.msgError = msgError;
			}
			nlapiLogExecution('DEBUG', 'ImportEinvoice', 'retObj: ' + JSON.stringify(retObj));

			return retObj;
		};


		var _createTransaction = function(configuration, FileData, transactionData){

			var retObj = {};
			retObj.success = true;
			retObj.error = '';
			retObj.exceptionFileType = '';

			var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

			nlapiLogExecution('DEBUG', 'ImportEinvoice', 'FileData: ' + JSON.stringify(FileData));
			var documentType = FileData.FatturaElettronica.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.TipoDocumento;

			if (!Array.isArray(FileData.FatturaElettronica.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee)) {
				FileData.FatturaElettronica.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee = [FileData.FatturaElettronica.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee];
			}
			
			var transactionType = '';
			var transactionTypeIdList = getTransactionTypeByDocumentType(documentType);
			transactionType = getTransactionType(transactionTypeIdList, documentType);

			var transRecord = nlapiCreateRecord(transactionType, {recordmode: 'dynamic'});

			var idProcessRecord = transactionData.recordId;
			var subsidiary = transactionData.subsidiaryId;
			var vendorId = transactionData.vendorId;
			var fileId = transactionData.fileId;

			var idLocation = '';
			if (configuration.custrecord_il_passiveeinv_location) {
				idLocation = configuration.custrecord_il_passiveeinv_location;
			}

			var defaultSubSectional = '';
			if (configuration.custrecord_il_passiveeinv_sub_sectional) {
				//QA4 303
				defaultSubSectional = configuration.custrecord_il_passiveeinv_sub_sectional;
			}
			var defaultRegister = '';
			if (configuration.custrecord_il_passiveeinv_register) {
				defaultRegister = configuration.custrecord_il_passiveeinv_register;
			}
			var defaultItem = '';
			if (configuration.custrecord_il_passiveeinv_item) {
				//QA4/DEV11 906
				defaultItem = configuration.custrecord_il_passiveeinv_item;
			}


			var formattedData = _formatDate(FileData.FatturaElettronica.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Data);
			var dataDocumentoFornitoreString = nlapiDateToString(formattedData);

			//dati da recuperare dal JSON invoice

			var idDefaultForm = '';
			idDefaultForm = _getDefaultFormForCurrentVendor(configuration.id, vendorId, transRecord.getRecordType());
			if (idDefaultForm == '') {
				if(transRecord.getRecordType() == 'vendorbill') {
					if (configuration.custrecord_passiveeinv_default_form) {
						idDefaultForm = configuration.custrecord_passiveeinv_default_form;
					}
				}else{
					if (configuration.custrecord_il_evendbill_def_cred_form) {
						idDefaultForm = configuration.custrecord_il_evendbill_def_cred_form;
					}
				}
			}

			if (idDefaultForm != '') {
				transRecord.setFieldValue('customform', idDefaultForm);
			}

			//transRecord.setFieldValue('tranid', FileData.FatturaElettronica.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Numero); //numero fattura

			transRecord.setFieldValue('entity', vendorId);

			transRecord.setFieldValue('custbody_il_data_ricez_sdi', transactionData.dataRicezioneSDI||'');
			transRecord.setFieldValue('custbody_clu_il_vateffectivedate', transactionData.vatEffectiveDate||'');

			//DATE
			var tranDate;
			if(transactionData.dataRegistrazioneFattura) {
				tranDate = transactionData.dataRegistrazioneFattura;
			}else{
				tranDate = nlapiDateToString(new Date());
			}
			transRecord.setFieldValue('trandate', tranDate);

			//[IL] REFERENCE DATE
			transRecord.setFieldValue('custbody_clu_il7', dataDocumentoFornitoreString);

			var isTransVATOnPrevMonth = false;
			if(transactionData.dataRicezioneSDI && transactionData.dataRegistrazioneFattura) {
				isTransVATOnPrevMonth = _checkIfTransVATIsOnPrevMonth(transactionData.dataRicezioneSDI, transactionData.dataRegistrazioneFattura, dataDocumentoFornitoreString);
				nlapiLogExecution('DEBUG', 'PrevMonth', 'isTransVATOnPrevMonth: ' + isTransVATOnPrevMonth);
			}

			var isTransVATOnPrevYear = false;
			if(transactionData.vatEffectiveDate && tranDate) {
				isTransVATOnPrevYear = CLU_syncPreviousYearVat(transactionData.vatEffectiveDate, tranDate);
				nlapiLogExecution('DEBUG', 'PrevMonth', 'isTransVATOnPrevYear: ' + isTransVATOnPrevYear);
			}

			if(isTransVATOnPrevMonth){
				transRecord.setFieldValue('approvalstatus', '2');
				transRecord.setFieldValue('custbody_clu_il_vatpostonpreviousmonth', 'T');
				// transRecord.setFieldValue('custbody_clu_il_register', 303); //'Default
				// transRecord.setFieldValue('custbody_clu_il_subsectional_dim', 303); //'Default
				// transRecord.setFieldValue('custbody_clu_il_sequence_numbersect', 24); //'Vendor Bills/Credits (Previous Month)');
				// transRecord.setFieldValue('custbody_clu_il_sectional', 984); //'Vendor Bills/Credits (Previous Month) Default
			}

			if(isTransVATOnPrevYear){
				transRecord.setFieldValue('custbody_clu_il_vatpostonpreviousyear', 'T');
			}
			//transRecord.setFieldValue('trandate', nlapiDateToString(new Date()));
			//transRecord.setFieldValue('trandate', '31/12/2019');
			//[IL] reference #
			transRecord.setFieldValue('custbody_clu_il8', FileData.FatturaElettronica.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Numero);

			if(isOW) {
				transRecord.setFieldValue('subsidiary', subsidiary);
			}

			transRecord.setFieldValue('custbody_il_passiveeinv_processid', idProcessRecord);

			var documentTypeId = _getDocumentTypeRecord(documentType);
			transRecord.setFieldValue('custbody_clu_il_document_type', documentTypeId);

			var settedTerms = transRecord.getFieldValue('terms');
			if (settedTerms == '') {
				if (configuration.custrecord_il_passiveeinv_payment_term) {
					transRecord.setFieldValue('terms', configuration.custrecord_il_passiveeinv_payment_term);
				}
			}

			if (!Array.isArray(FileData.FatturaElettronica.FatturaElettronicaBody.DatiPagamento)) {
				FileData.FatturaElettronica.FatturaElettronicaBody.DatiPagamento = [FileData.FatturaElettronica.FatturaElettronicaBody.DatiPagamento];
			}
			FileData.FatturaElettronica.FatturaElettronicaBody.DatiPagamento = FileData.FatturaElettronica.FatturaElettronicaBody.DatiPagamento[0];
			if(FileData.FatturaElettronica.FatturaElettronicaBody.DatiPagamento) {
              	var paymentMethodId;
                if (!Array.isArray(FileData.FatturaElettronica.FatturaElettronicaBody.DatiPagamento.DettaglioPagamento)) {
                    FileData.FatturaElettronica.FatturaElettronicaBody.DatiPagamento.DettaglioPagamento = [FileData.FatturaElettronica.FatturaElettronicaBody.DatiPagamento.DettaglioPagamento];
                }
				paymentMethodId = _getPaymentMethodFromCode(FileData.FatturaElettronica.FatturaElettronicaBody.DatiPagamento.DettaglioPagamento[0].ModalitaPagamento);
				if (paymentMethodId) {
					transRecord.setFieldValue('custbody_clu_il59', paymentMethodId);
				} else if (configuration.custrecord_il_evendbill_payment_method) {
					nlapiLogExecution('DEBUG', 'configuration.custrecord_il_evendbill_payment_method', configuration.custrecord_il_evendbill_payment_method);
					transRecord.setFieldValue('custbody_clu_il59', configuration.custrecord_il_evendbill_payment_method);
				}
			}

			//[IL] E-Invoices Attachments  recmachcustrecord_il_transaction_attach <Allegati>

			var filesTypes = {
				'TXT': 'PLAINTEXT',
				'PDF': 'PDF',
				'XML': 'XMLDOC',
				'XLS': 'EXCEL',
				'DOC': 'WORD',
				'JPG': 'JPGIMAGE',
				'PNG': 'PNGIMAGE',
				'CSV': 'CSV',
				'ZIP': 'ZIP'
			};
			//var createdFiles = [];
			var folderId = _getFolderIdOrCreateIt('[IL] E-Vendor Bill Attachment');
			if(FileData.FatturaElettronica.FatturaElettronicaBody.Allegati && typeof FileData.FatturaElettronica.FatturaElettronicaBody.Allegati != "undefined") {			
				if (!Array.isArray(FileData.FatturaElettronica.FatturaElettronicaBody.Allegati)) {
					FileData.FatturaElettronica.FatturaElettronicaBody.Allegati = [FileData.FatturaElettronica.FatturaElettronicaBody.Allegati];
				}
				for(var k = 0; k < FileData.FatturaElettronica.FatturaElettronicaBody.Allegati.length; k++){
					try {
						var extension = FileData.FatturaElettronica.FatturaElettronicaBody.Allegati[k].FormatoAttachment;
						if(FileData.FatturaElettronica.FatturaElettronicaBody.Allegati[k].AlgoritmoCompressione
							&& typeof FileData.FatturaElettronica.FatturaElettronicaBody.Allegati[k].AlgoritmoCompressione != "undefined") {
							extension = FileData.FatturaElettronica.FatturaElettronicaBody.Allegati[k].AlgoritmoCompressione;	
						}
						extension = extension.toUpperCase();
						if(filesTypes[extension] && typeof filesTypes[extension] != "undefined"){
							var fileName = FileData.FatturaElettronica.FatturaElettronicaBody.Allegati[k].NomeAttachment +'.'+ extension.toLowerCase();
							var attachmentBase64 = FileData.FatturaElettronica.FatturaElettronicaBody.Allegati[k].Attachment;
							var file = nlapiCreateFile(fileName, filesTypes[extension], attachmentBase64);
							file.setFolder(folderId);
							var fileID = nlapiSubmitFile(file);
							transRecord.selectNewLineItem('recmachcustrecord_il_transaction_attach');
							transRecord.setCurrentLineItemValue('recmachcustrecord_il_transaction_attach', 'name', fileName);
							transRecord.setCurrentLineItemValue('recmachcustrecord_il_transaction_attach', 'custrecord_il_einvoice_attachment', fileID);
							transRecord.commitLineItem('recmachcustrecord_il_transaction_attach');
							//createdFiles.push(fileID);
						} else {
							nlapiLogExecution('DEBUG', 'ATTACH_ERROR', 'ATTACH_ERROR: '+extension+' estensione non è soportata.');
							retObj.exceptionFileType = retObj.exceptionFileType +' | ATTACH_ERROR: '+extension+' estensione non è soportata.';
						}
					} catch (error) {
						nlapiLogExecution('DEBUG', 'ATTACH_ERROR', error.toString());
						retObj.exceptionFileType = retObj.exceptionFileType +' | ATTACH_ERROR: '+ error.toString();
					}
				}
			}

			if (idLocation) {
				transRecord.setFieldValue('location', idLocation);
			}

			if (defaultRegister) {
				nlapiLogExecution('DEBUG', 'TrackProgress', 'defaultRegister: ' + defaultRegister);
				//QA4 303
				transRecord.setFieldValue('custbody_clu_il_register', defaultRegister);
			}

			if (defaultSubSectional) {
				nlapiLogExecution('DEBUG', 'TrackProgress', 'defaultSubSectional: ' + defaultSubSectional);
				//QA4 303
				transRecord.setFieldValue('custbody_clu_il_subsectional_dim', defaultSubSectional);
			}


			var currencyId = _getCurrencyIdByDivisa(FileData.FatturaElettronica.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Divisa);
			transRecord.setFieldValue('currency', currencyId); //Divisaq
			transRecord.setFieldValue('memo', FileData.FatturaElettronica.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale); //MEMO

			var arrDatiRiepilogo = FileData.FatturaElettronica.FatturaElettronicaBody.DatiBeniServizi.DatiRiepilogo;
			if (!Array.isArray(arrDatiRiepilogo)) {
				arrDatiRiepilogo = [arrDatiRiepilogo];
			}

			var taxCodeExpensesErrors = [];

			_.each(arrDatiRiepilogo, function (datiRiepilogo) {
				if(retObj.success) {
					var AliquotaIVA = parseInt(datiRiepilogo.AliquotaIVA, 10);
					var SpeseAccessorie = parseFloat(datiRiepilogo.SpeseAccessorie, 10);
					var Arrotondamento = parseFloat(datiRiepilogo.Arrotondamento, 10);
					var ImponibileImporto = parseFloat(datiRiepilogo.ImponibileImporto, 10);
					var Imposta = parseFloat(datiRiepilogo.Imposta, 10);
					var EsigibilitaIVA = datiRiepilogo.EsigibilitaIVA;
					var Natura = datiRiepilogo.Natura;

					var taxCodeToSetObj = _getTaxCodeExpenseAccountToSet(configuration.id, vendorId, AliquotaIVA, Natura);

					if(taxCodeToSetObj.msgError!=''){
						taxCodeExpensesErrors.push(taxCodeToSetObj.msgError);
					}else{
						transRecord.selectNewLineItem('expense');
						transRecord.setCurrentLineItemValue('expense', 'account', taxCodeToSetObj.expenseAccount);
						transRecord.setCurrentLineItemValue('expense', 'taxcode', taxCodeToSetObj.taxCode);
						transRecord.setCurrentLineItemValue('expense', 'amount', ImponibileImporto);
						if (configuration.custrecord_il_passiveeinv_class) {
							transRecord.setCurrentLineItemValue('expense', 'class', configuration.custrecord_il_passiveeinv_class);
						}
						if (configuration.custrecord_il_passiveeinv_department) {
							transRecord.setCurrentLineItemValue('expense', 'department', configuration.custrecord_il_passiveeinv_department);
						}
						transRecord.commitLineItem('expense');
					}

				}
			});

			if(taxCodeExpensesErrors.length > 0){
				retObj.success = false;
				retObj.error = taxCodeExpensesErrors.join('<br/>');
			}

			nlapiLogExecution('DEBUG', 'TrackProgress', 'Going to submit transaction');
			var tranId;
			if(retObj.success) {
				try {
					tranId = nlapiSubmitRecord(transRecord);
					// edit e salva per generare taxsummary
					//var AfterSavedRecordSafe = nlapiLoadRecord(transactionType, tranId);
					//nlapiSubmitRecord(AfterSavedRecordSafe);
					retObj.tranId = tranId;
				} catch (exc) {
					retObj.success = false;
					retObj.error = exc.toString();
				}
			}

			nlapiLogExecution('DEBUG', 'TrackProgress', 'tranId: ' + tranId);

			nlapiLogExecution('DEBUG', 'TrackProgress', 'retObj: ' + JSON.stringify(retObj));

			nlapiLogExecution('DEBUG', 'TrackProgress', 'END');

			return retObj;
		};

		var _checkIfTransVATIsOnPrevMonth = function(dataRicezioneSDI, dataRegistrazioneFattura, dataDocumentoFornitore){
			var formattedRicezioneSDI = nlapiStringToDate(dataRicezioneSDI);
			var formattedDocFornitore = nlapiStringToDate(dataDocumentoFornitore);
			var currentMonth = nlapiStringToDate(dataRegistrazioneFattura).getMonth();

			var isTransVATOnPrevMonth = false;

			var haveToRun = true;  // non girare se si è a gennaio
			if(formattedRicezioneSDI) {
				if(formattedDocFornitore.getMonth() == 11 && formattedRicezioneSDI.getMonth() == 0){
					haveToRun = false;
				}
				if(formattedRicezioneSDI.getMonth() == formattedDocFornitore.getMonth()){
					haveToRun = false;
				}
			}
			nlapiLogExecution('DEBUG', 'PrevMonth', 'dataRicezioneSDI: ' + dataRicezioneSDI + ' - dataDocumentoFornitore: ' + dataDocumentoFornitore + ' - dataRegistrazioneFattura: ' + dataRegistrazioneFattura);
			nlapiLogExecution('DEBUG', 'PrevMonth', 'haveToRun: ' + haveToRun);
			if(haveToRun) {
				if (formattedRicezioneSDI.getDate() <= 15) {
					var yearDocFornitore = formattedDocFornitore.getFullYear();
					var monthDocFornitore = formattedDocFornitore.getMonth();
					var dayDocFornitore = formattedDocFornitore.getDate();

					var lastDayOfMonthDocFornitore = nlapiDateToString(new Date(yearDocFornitore, monthDocFornitore + 1, 0));
					nlapiLogExecution('DEBUG', 'PrevMonth', 'lastDayOfMonthDocFornitore: ' + lastDayOfMonthDocFornitore);

					if (dataRegistrazioneFattura == lastDayOfMonthDocFornitore) {
						isTransVATOnPrevMonth = true;
					}
				}
			}
			return isTransVATOnPrevMonth;
		};


		var CLU_syncPreviousYearVat = function(vatEffectiveDate, tranDate){
			var isPrevYear = false;
			var currentDate = nlapiStringToDate(tranDate);
			var currentDateYear = currentDate.getFullYear();

			var currentVatEffectiveDate = nlapiStringToDate(vatEffectiveDate);
			var currentVatEffectiveDateYear = currentVatEffectiveDate.getFullYear();

			if (currentVatEffectiveDateYear < currentDateYear){
				isPrevYear = true;
			}

			return isPrevYear;
		};

		function getTransactionTypeByDocumentType(documentType) {
			var customrecord_clu_il_document_typeSearch = nlapiSearchRecord("customrecord_clu_il_document_type", null,
			   [
				  ["name", "contains", documentType],
				  "AND",
				  ["isinactive", "is", "F"]
			   ],
			   [
				  new nlobjSearchColumn("custrecord_clu_il_documenttype_trantype"),
			   ]
			);
			if (!customrecord_clu_il_document_typeSearch || customrecord_clu_il_document_typeSearch.length == 0) {
			   throw "NS_ERROR: Il tipo documento: "+documentType+", non è previso, contattare l’amministratore del sistema e controllare la configurazione."
			} else if (customrecord_clu_il_document_typeSearch.length > 1) {
			   throw "NS_ERROR: Il tipo documento: "+documentType+", è configurato più di una volta, contattare l’amministratore del sistema e controllare la configurazione."
			}
			var transactionType = customrecord_clu_il_document_typeSearch[0].getValue(new nlobjSearchColumn("custrecord_clu_il_documenttype_trantype"));
			return transactionType ? transactionType.split(',') : false;
		}
		 
		function getTransactionType(transactionTypeIdList, documentType) {
			// https://netsuite.custhelp.com/app/answers/detail/a_id/29451/kw/Transaction%20Type%20list%20id
			var BILL_INTERNALID = "17";
			var BILL_CREDIT_INTERNALID = "20";
		 
			var transType = '';
			if (transactionTypeIdList.indexOf(BILL_INTERNALID) == -1 && transactionTypeIdList.indexOf(BILL_CREDIT_INTERNALID) == -1) {
			   throw "NS_ERROR: Il tipo di transazione "+documentType+" non è configurato per il ciclo passivo, né come “Bill”, né come “Bill Credit”, perciò non può essere importata, contattare l’amministratore del sistema e controllare la configurazione."
			} else if (transactionTypeIdList.indexOf(BILL_INTERNALID) != -1 && transactionTypeIdList.indexOf(BILL_CREDIT_INTERNALID) != -1) {
			   throw "NS_ERROR: Il tipo di transazione "+documentType+" è: “Bill” e “Bill Credit” in contemporanea, contattare l’amministratore del sistema e controllare la configurazione."
			} else if (transactionTypeIdList.indexOf(BILL_INTERNALID) != -1) {
				transType = 'vendorbill';
			} else if (transactionTypeIdList.indexOf(BILL_CREDIT_INTERNALID) != -1) {
				transType = 'vendorcredit';
			}
			return transType;
		}

		var _getFolderIdOrCreateIt = function (folderName) {
			var filters = [];
			filters.push(new nlobjSearchFilter('name', null, 'contains', folderName));
		
			var columns = [];
			columns.push(new nlobjSearchColumn('internalid'));
		
			var FolderSrch = nlapiSearchRecord('folder', null, filters, columns);
		
			if (FolderSrch) {
				nlapiLogExecution('DEBUG', '_getFolderIdOrCreateIt', 'FolderSrch.length: '+FolderSrch.length);
				if (FolderSrch.length == 1) {
					return FolderSrch[0].getId();
				} else {
					return 0;
				}
			} else {
				var folder = nlapiCreateRecord('folder');
				folder.setFieldValue('parent', '');  //  create root level folder
				folder.setFieldValue('name', folderName);
				var tranFolderId = nlapiSubmitRecord(folder);
				nlapiLogExecution('DEBUG', '_getFolderIdOrCreateIt', 'Folder with name : '+folderName + ' created. Id: ' + tranFolderId);
				return tranFolderId;
			}
		};
		 

		return{
			createTransaction: _createTransaction
		}
	}
);