define('IL_PEI_Config', ['CLU_Searches_v3', 'module'],
	function (Search, module) {
		var Search = require('CLU_Searches_v3');

		//fare una funzione:

		// La _getConfig
		// Che ha come parametri (Vendor, Subsidiary)
		// Controllare che ambiente sia OW, se si usare subsidiary come filtro, altrimenti ignorare parametro
		// Controllare che vendor sia passato

		// ricerca salvata su [IL] Passive EInvoices Config  (customrecord_il_passive_einvoice_config) usando parametri corretti

		// Normalizzare risultato ricerca salvata ( con msg di errore se manca record o se ce n'è + di 1 )
		// Estrarre id delle cartelle tramite ricerca salvata

		// ritornare json risposta

		function _getFolderId(folderName) {
			if(typeof folderName == 'undefined'){
				throw 'Please check "[IL] E-VendBill Config" record and configure all folders'
			}

			//$SSHCHECK$
			var folderSrch = Search.getResults({
				rectype: 'folder',
				filters: [new nlobjSearchFilter('name', null, 'is', folderName)],
				cols: [{name: 'internalid'}]
			});

			if (folderSrch && folderSrch.length == 1) {
				return folderSrch[0].id;
			} else {
				if (folderSrch.length == 0) {
					throw 'No folder find with name: ' + folderName;
				} else {
					throw 'Found more than one folder with name: ' + folderName;
				}
			}
		}

		var _getConfig = function(subsidiary){
			var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

			var filters = [];
			filters.push(new nlobjSearchFilter('isinactive', null, 'is', 'F'));
			if(isOW && subsidiary){
				filters.push(new nlobjSearchFilter('custrecord_passiveeinv_subsidiary', null, 'is', subsidiary));
			}

			var configRecords = Search.getResults({
				ssid: 'customsearch_passiveeinv_config_search',
				filters: filters,
				cols: [{name: 'custrecord_passiveeinv_subsidiary'}, {name: 'custrecord_il_passiveeinv_excl_autom_las'}]
			});

			if (configRecords.length==0) {
				throw 'No Configuration Record ([IL] E-VendBill Config) has been found. Please complete the configuration';
			}else if(isOW && subsidiary && configRecords.length > 1){
				throw 'Found more than one Configuration Record ([IL] E-VendBill Config) for subsidiary with ID: '+subsidiary+'. Please complete the configuration';
			}

			_.each(configRecords, function(configRecord){
				var notProcessableFolder = configRecord.custrecord_passiveeinv_notprocesablefld;
				var processableFolder = configRecord.custrecord_passiveeinv_procesablefldr;
				var processedFolder = configRecord.custrecord_passiveeinv_procesed_fls_fldr;
				var toBeProcessedFolder = configRecord.custrecord_passiveeinv_tobeprocessed;

				configRecord.notProcessableFolderId = _getFolderId(notProcessableFolder);
				configRecord.processableFolderId = _getFolderId(processableFolder);
				configRecord.processedFolderId = _getFolderId(processedFolder);
				configRecord.toBeProcessedFolderId = _getFolderId(toBeProcessedFolder);
			});

			if(configRecords.length == 1){
				configRecords = configRecords[0]; //QUESTO PER RITORNARE OGGETTO INVECE DI ARRAY
			}
			return configRecords;
		};

		return{
			getConfig: _getConfig,
			getFolderId: _getFolderId
		}


	}
);