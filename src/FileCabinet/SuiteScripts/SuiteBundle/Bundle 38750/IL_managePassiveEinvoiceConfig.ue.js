var Search = require('CLU_Searches_v3');

var managePassiveEinvConfig_befLoad = function(type,form, request){
	nlapiLogExecution('DEBUG', 'managePassiveEinvConfig_befLoad', 'START');
	var config = nlapiLoadConfiguration('accountingpreferences');

	var locationFeature = config.getFieldValue('LOCMANDATORY') == 'T';
	var classFeature = config.getFieldValue('CLASSMANDATORY') == 'T';
	var departmentFeature = config.getFieldValue('DEPTMANDATORY') == 'T';

	nlapiLogExecution('DEBUG', 'managePassiveEinvConfig_befLoad', 'locationFeature: ' + locationFeature);
	nlapiLogExecution('DEBUG', 'managePassiveEinvConfig_befLoad', 'classFeature: ' + classFeature);
	nlapiLogExecution('DEBUG', 'managePassiveEinvConfig_befLoad', 'departmentFeature: ' + departmentFeature);

	var locationFld = form.getField('custrecord_il_passiveeinv_location');
	var classFld = form.getField('custrecord_il_passiveeinv_class');
	var departmentFld = form.getField('custrecord_il_passiveeinv_department');

	if(locationFeature){
		locationFld.setMandatory(true);
	}
	if(classFeature){
		classFld.setMandatory(true);
	}
	if(departmentFeature){
		departmentFld.setMandatory(true);
	}
	nlapiLogExecution('DEBUG', 'managePassiveEinvConfig_befLoad', 'END');
};

var managePassiveEinvConfig_befSubmit = function(type, form){
	nlapiLogExecution('DEBUG', 'managePassiveEinvConfig_befSubmit', 'START');
	if(type == 'create'){
		var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');
		var subsidiaryId = nlapiGetFieldValue('custrecord_passiveeinv_subsidiary');
		var subsidiaryName = '';
		if(isOW) {
			subsidiaryName = nlapiLookupField('subsidiary', subsidiaryId, 'name');
			subsidiaryName = getNameWithoutHierarchy(subsidiaryName);
		}else{
			subsidiaryName = 'Parent Company'
		}

		var parentFolderId = _getFolderIdOrCreateIt('[IL] E-Vendor Bill Folder');

		var subsidiaryFolderId = _getFolderIdOrCreateIt(subsidiaryName, parentFolderId);

		var daProcessareFolderName = '[IL] EVB Files da processare - ' + subsidiaryName;
		var processabiliFolderName = '[IL] EVB Files processabili - ' + subsidiaryName;
		var nonProcessabiliFolderName = '[IL] EVB Files non processabili - ' + subsidiaryName;
		var processatiFolderName = '[IL] EVB Files processati - ' + subsidiaryName;

		var daProcessareFolderId = _getFolderIdOrCreateIt(daProcessareFolderName, subsidiaryFolderId);
		var processabiliFolderId = _getFolderIdOrCreateIt(processabiliFolderName, subsidiaryFolderId);
		var nonProcessabiliFolderId = _getFolderIdOrCreateIt(nonProcessabiliFolderName, subsidiaryFolderId);
		var processatiFolderId = _getFolderIdOrCreateIt(processatiFolderName, subsidiaryFolderId);

		nlapiSetFieldValue('custrecord_passiveeinv_tobeprocessed', daProcessareFolderName);
		nlapiSetFieldValue('custrecord_passiveeinv_procesablefldr', processabiliFolderName);
		nlapiSetFieldValue('custrecord_passiveeinv_notprocesablefld', nonProcessabiliFolderName);
		nlapiSetFieldValue('custrecord_passiveeinv_procesed_fls_fldr', processatiFolderName);
	}
  nlapiLogExecution('DEBUG', 'managePassiveEinvConfig_befSubmit', 'END');
};

function getNameWithoutHierarchy(itemName){
	var itemNameMatched = itemName.match(/: [^:]+$/g)
	var itemNameWithoutHierarchy  = itemNameMatched ? (itemNameMatched[0]).replace(': ', '') : itemName;
	return itemNameWithoutHierarchy;
}

function _getFolderIdOrCreateIt(folderName, parentFolderId) {
	if(typeof folderName == 'undefined'){
		throw 'Please check "[IL] E-VendBill Config" record and configure all folders'
	}

	nlapiLogExecution('DEBUG', 'managePassiveEinvConfig_befLoad', 'folderName: ' + folderName);

	//$SSHCHECK$
	var folderSrch = Search.getResults({
		rectype: 'folder',
		filters: [new nlobjSearchFilter('name', null, 'is', folderName)],
		cols: [{name: 'internalid'}]
	});
	nlapiLogExecution('DEBUG', 'managePassiveEinvConfig_befLoad', 'folderSrch lngth: ' + folderSrch.length);

	if (folderSrch && folderSrch.length == 1) {
		return folderSrch[0].id;
	} else {
		if (folderSrch.length == 0) {
			nlapiLogExecution('DEBUG', 'managePassiveEinvConfig_befLoad', 'Going to create the folder');
			var folder = nlapiCreateRecord('folder');
			if(parentFolderId){
				folder.setFieldValue('parent', parentFolderId);
			}else{
				folder.setFieldValue('parent', -15);
			}

			folder.setFieldValue('name', folderName);
			var tranFolderId = nlapiSubmitRecord(folder);
			return tranFolderId;

		} else if(folderSrch.length > 1){
			throw 'Found more than one folder with name: ' + folderName;
		}
	}
}