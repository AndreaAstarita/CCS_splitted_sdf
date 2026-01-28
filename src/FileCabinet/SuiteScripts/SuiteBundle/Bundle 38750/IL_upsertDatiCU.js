
var ProgressHandler = {
    progress: 0,
    vendors: {}
};
var isOW = (nlapiGetContext().getSetting('FEATURE', 'SUBSIDIARIES') == 'T');

var upsertDatiCU = function(subsidiary_id,
                            vendor_id,
                            year,
                            amm_lordo_corrisposto,
                            imponibile,
                            altre_somme_non_rit,
                            ritenute_acconto,
                            spese_rimborsate,
                            escludi_da_cu,
                            is_definitive,
                            StatusFileName,
                            allowUpdate,
                            tipologiaReddituale,
                            codice,
                            vendor_custentity_clu_il_tipologiareddwht,
                            vendor_email,
                            vendor_isperson,
                            codiceCU) {

    var allowUpdateLocal = true;

    if (typeof allowUpdate != 'undefined'){
        allowUpdateLocal = allowUpdate;
    }

    var TrackProgress = false;
    if (StatusFileName){
        TrackProgress = true;
    }

    var cols = [];
    if (isOW){
        cols.push(new nlobjSearchColumn('custrecord_il_cu_subsidiary'));
    }
    cols.push(new nlobjSearchColumn('custrecord_il_cu_vendor'));
    cols.push(new nlobjSearchColumn('custrecord_il_cu_anno_cu'));

    var sf = [];
    if (isOW) {
        sf.push(['custrecord_il_cu_subsidiary', 'is', subsidiary_id]);
        sf.push('AND');
    }
    sf.push(['custrecord_il_cu_vendor', 'is', vendor_id]);
    sf.push('AND');
    sf.push(['custrecord_il_cu_anno_cu', 'equalto', year]);
    if(codiceCU == ''){
        sf.push('AND');
        sf.push(['custrecord_il_cu_codice', 'isempty', null]);
    }else{
        sf.push('AND');
        sf.push(['custrecord_il_cu_codice', 'is', codiceCU]);
    }

    if (TrackProgress){
        if (typeof ProgressHandler.vendors[vendor_id] == 'undefined'){
            ProgressHandler.vendors[vendor_id] = {};
            ProgressHandler.vendors[vendor_id].success = false;
            ProgressHandler.vendors[vendor_id].action = 'UNKNOWN';
            ProgressHandler.vendors[vendor_id].error = '';
        }
    }

    var certificazioneUnicaRecords = nlapiSearchRecord('customrecord_il_cu_certificazione_unica', null, sf, cols);

    if(!certificazioneUnicaRecords){
        //bisogna creare il record
        nlapiLogExecution('DEBUG', 'Creazione', 'Creazione...');
        try {
            //throw 'Eccezione in caso di creazione...';

            var newRecord = nlapiCreateRecord('customrecord_il_cu_certificazione_unica');
            if (isOW) {
                newRecord.setFieldValue('custrecord_il_cu_subsidiary', subsidiary_id);
            }
            var vendorFiels = getVendorFields(vendor_id);
            newRecord.setFieldValue('custrecord_il_cu_vendor', vendor_id);
            nlapiLogExecution('DEBUG', 'vendorFiels.isPerson', vendorFiels.isPerson);
            if(vendorFiels.isPerson == false || vendorFiels.isPerson == 'F'){
                newRecord.setFieldValue('custrecord_il_cu_lastname', vendorFiels.companyName);
            }
            newRecord.setFieldValue('custrecord_il_cu_country', vendorFiels.country);
            newRecord.setFieldValue('custrecord_il_cu_address', vendorFiels.address);
            newRecord.setFieldValue('custrecord_il_cu_city', vendorFiels.city);
            newRecord.setFieldValue('custrecord_il_cu_state', vendorFiels.billstate);
            newRecord.setFieldValue('custrecord_il_cu_no_resident_schumacker', vendorFiels.no_resident_schumacker);
            nlapiLogExecution('DEBUG', 'vendorFiels.codiceStatoEstero', '##'+vendorFiels.codiceStatoEstero+'##');
            newRecord.setFieldValue('custrecord_il_cu_codice_stato_estero', vendorFiels.codiceStatoEstero);
            newRecord.setFieldValue('custrecord_il_cu_anno_cu', year);
            newRecord.setFieldValue('custrecord_il_cu_amm_lordo_corrisposto', amm_lordo_corrisposto);
            newRecord.setFieldValue('custrecord_il_cu_imponibile', imponibile);
            newRecord.setFieldValue('custrecord_il_cu_altre_somme_non_rit', altre_somme_non_rit);
            newRecord.setFieldValue('custrecord_il_cu_ritenute_acconto', ritenute_acconto);
            newRecord.setFieldValue('custrecord_il_cu_spese_rimborsate', spese_rimborsate);
           //newRecord.setFieldValue('custrecord_il_cu_escludi_da_cu', escludi_da_cu||'F');
            if (is_definitive){
                newRecord.setFieldValue('custrecord_il_cu_datidefinitivi', is_definitive);
            }


            if (tipologiaReddituale){
                newRecord.setFieldValue('custrecord_il_cu_causale', tipologiaReddituale);
            }
            if (codice){
                newRecord.setFieldValue('custrecord_il_cu_codice', codice);
            }
            if (vendor_custentity_clu_il_tipologiareddwht){
                newRecord.setFieldValue('custrecord_il_cu_causale_vendor', vendor_custentity_clu_il_tipologiareddwht);
            }
            if (vendor_email){
                newRecord.setFieldValue('custrecord_il_cu_email', vendor_email);
            }
            if (vendor_isperson){
                newRecord.setFieldValue('custrecord_il_cu_isindividual', vendor_isperson);
            }

            var esitoCreazione = nlapiSubmitRecord(newRecord);

            if (TrackProgress){
                ProgressHandler.vendors[vendor_id].success = true;
                ProgressHandler.vendors[vendor_id].action = 'CREATE';
            }

            nlapiLogExecution('DEBUG', 'Creato', 'Creato record con ID=', esitoCreazione);
        } catch(exc) {
            nlapiLogExecution('DEBUG', 'Eccezione', exc.toString());
            nlapiLogExecution('DEBUG', 'TrackProgress', JSON.stringify(TrackProgress));

            if (TrackProgress){
                ProgressHandler.vendors[vendor_id].success = false;
                ProgressHandler.vendors[vendor_id].action = 'UPDATE';
                ProgressHandler.vendors[vendor_id].error = exc.toString();
            }
        }
    }
    else if(certificazioneUnicaRecords.length == 1 && allowUpdateLocal){
        //bisogna aggiornare il record
        nlapiLogExecution('DEBUG', 'Aggiornamento', 'Aggiornamento...');
        try {
            //throw 'Eccezione in caso di aggiornamento...';

            var foundRecord = nlapiLoadRecord('customrecord_il_cu_certificazione_unica', certificazioneUnicaRecords[0].id);
            if (isOW) {
                foundRecord.setFieldValue('custrecord_il_cu_subsidiary', subsidiary_id);
            }
            var vendorFiels = getVendorFields(vendor_id);
            foundRecord.setFieldValue('custrecord_il_cu_vendor', vendor_id);
            nlapiLogExecution('DEBUG', 'vendorFiels.isPerson', vendorFiels.isPerson);
            if(vendorFiels.isPerson == false || vendorFiels.isPerson == 'F'){
                foundRecord.setFieldValue('custrecord_il_cu_lastname', vendorFiels.companyName);
            }
            foundRecord.setFieldValue('custrecord_il_cu_country', vendorFiels.country);
            foundRecord.setFieldValue('custrecord_il_cu_address', vendorFiels.address);
            foundRecord.setFieldValue('custrecord_il_cu_city', vendorFiels.city);
            foundRecord.setFieldValue('custrecord_il_cu_state', vendorFiels.billstate);
            foundRecord.setFieldValue('custrecord_il_cu_no_resident_schumacker', vendorFiels.no_resident_schumacker);
            nlapiLogExecution('DEBUG', 'vendorFiels.codiceStatoEstero', '##'+vendorFiels.codiceStatoEstero+'##');
            foundRecord.setFieldValue('custrecord_il_cu_codice_stato_estero', vendorFiels.codiceStatoEstero);
            foundRecord.setFieldValue('custrecord_il_cu_anno_cu', year);
            foundRecord.setFieldValue('custrecord_il_cu_amm_lordo_corrisposto', amm_lordo_corrisposto);
            foundRecord.setFieldValue('custrecord_il_cu_imponibile', imponibile);
            foundRecord.setFieldValue('custrecord_il_cu_altre_somme_non_rit', altre_somme_non_rit);
            foundRecord.setFieldValue('custrecord_il_cu_ritenute_acconto', ritenute_acconto);
            foundRecord.setFieldValue('custrecord_il_cu_spese_rimborsate', spese_rimborsate);
            //foundRecord.setFieldValue('custrecord_il_cu_escludi_da_cu', escludi_da_cu);
            if (is_definitive){
                foundRecord.setFieldValue('custrecord_il_cu_datidefinitivi', is_definitive);
            }

  
            if (tipologiaReddituale){
                foundRecord.setFieldValue('custrecord_il_cu_causale', tipologiaReddituale);
            }
            if (codice){
                var lunghezzacodice = 0;
                if (codice){
                    lunghezzacodice = codice.toString().length;
                }
                nlapiLogExecution('DEBUG', 'Aggiornamento custrecord_il_cu_codice', 'codice: ' + codice + ' lunghezza campo: ' + lunghezzacodice);
                foundRecord.setFieldValue('custrecord_il_cu_codice', codice);
            }
            if (vendor_custentity_clu_il_tipologiareddwht){
                foundRecord.setFieldValue('custrecord_il_cu_causale_vendor', vendor_custentity_clu_il_tipologiareddwht);
            }
            if (vendor_email){
                foundRecord.setFieldValue('custrecord_il_cu_email', vendor_email);
            }
            if (vendor_isperson){
                foundRecord.setFieldValue('custrecord_il_cu_isindividual', vendor_isperson);
            }


            var esitoAggiornamento = nlapiSubmitRecord(foundRecord);
            nlapiLogExecution('DEBUG', 'Aggiornato', 'Aggiornato record con ID=' + esitoAggiornamento);

            if (TrackProgress){
                ProgressHandler.vendors[vendor_id].success = true;
                ProgressHandler.vendors[vendor_id].action = 'UPDATE';
            }

        } catch(exc) {
            nlapiLogExecution('DEBUG', 'Eccezione', exc.toString());

            if (TrackProgress){
                ProgressHandler.vendors[vendor_id].success = false;
                ProgressHandler.vendors[vendor_id].action = 'CREATE';
                ProgressHandler.vendors[vendor_id].error = exc.toString();
            }
        }
    }
    else if (certificazioneUnicaRecords.length > 1) {
        //more then one result
        nlapiLogExecution('ERROR', 'More then one result!', 'More then one result!');

        if (TrackProgress){
            ProgressHandler.vendors[vendor_id].success = false;
            ProgressHandler.vendors[vendor_id].action = 'DUPLICATE';
        }
    }

    if (TrackProgress){
        var ProgressFileContent = JSON.stringify(ProgressHandler);

        var File = nlapiCreateFile(StatusFileName, 'PLAINTEXT', ProgressFileContent);
        File.setFolder(-15);

        return nlapiSubmitFile(File);

        // scrivere questo contenuto sul file con id StatusIdFile
    }


};



var executeUpsert = function(){

    nlapiLogExecution('DEBUG', 'executeUpsert', 'executeUpsert');

    //Dal contesto recupero i riferimenti dei 2 scipts che stanno runnando per poi recuperare da essi i loro parametri (che contengono i riferimenti ai files del Cabinet)
    var ToProcessVendorsIdFile = nlapiGetContext().getSetting('SCRIPT', 'custscript_il_cu_file_vendors_to_process');
    var StatusFileName = nlapiGetContext().getSetting('SCRIPT', 'custscript_il_cu_statusfilename');
    // ad esempio, crea un file status3139823198.json vuoto in folder suitescript e mettitelo come parametro dello script deployment



    var result;
    if (ToProcessVendorsIdFile){
        var errorFile = nlapiLoadFile(ToProcessVendorsIdFile); //recupero il riferimento al file nel Cabinet
        var errorFileContent = errorFile.getValue(); //recupero il contenuto dello stesso file
        if (errorFileContent) {
            result = JSON.parse(errorFileContent);
        }
    }
    nlapiLogExecution('DEBUG', 'result', JSON.stringify(result));

    _.each(result.vendors, function(vendor){
        nlapiLogExecution('DEBUG', 'executeUpsert', 'upsertDatiCU');

        //imposto un recovery point all'interno del ciclo, perché é facile terminare le unità a disposizione durante le iterazioni.
        if (nlapiGetContext().getRemainingUsage()<1000){
            nlapiYieldScript();
        }

        if (!result.allowUpdate){
            result.allowUpdate = true;
        }

        upsertDatiCU(
            result.subsidiary_id,
            vendor.vendor_id,
            result.year,
            vendor.amm_lordo_corrisposto,
            vendor.imponibile,
            vendor.altre_somme_non_rit,
            vendor.ritenute_acconto,
            vendor.spese_rimborsate,
            vendor.escludi_da_cu,
            vendor.is_definitive,
            StatusFileName,
            result.allowUpdate,
            vendor.tipologiaReddituale,
            vendor.codice,
            vendor.vendor_custentity_clu_il_tipologiareddwht,
            vendor.vendor_email,
            vendor.vendor_isperson,
            vendor.codice
        );
    });

};


function getVendorFields(vendor_id){
    var vendorRecord = nlapiLoadRecord('vendor',vendor_id);
    var result = {};
    result.country = vendorRecord.getFieldValue('billcountry');
    result.address = vendorRecord.getFieldValue('billaddr1');
    result.city = vendorRecord.getFieldValue('billcity');
    result.billstate = vendorRecord.getFieldValue('billstate');
    result.isPerson = vendorRecord.getFieldValue('isperson');
    if(result.isPerson == false || result.isPerson == 'F'){
        result.companyName = vendorRecord.getFieldValue('companyname');
    }
    result.no_resident_schumacker = vendorRecord.getFieldValue('custentity_il_no_resident_schumacker');
    result.codiceStatoEstero = searchCountryCode(result.country)
    return result;
}

var searchCountryCode = function(nsCountry) {
    var countryCodeSearch = nlapiCreateSearch(
        'customrecord_clu_fw10',
        [
            ["custrecord_clu_fw10_2", "is", nsCountry]
        ],
        [
            new nlobjSearchColumn("custrecord_clu_fw10_4")
        ]);
    resultSet = countryCodeSearch.runSearch();
    resultSearch = resultSet.getResults(0, 1);

    var countryCode = '000';
    if(nsCountry && nsCountry != 'IT'){
        resultSearch.forEach(function (el) {
            countryCode = el.getValue('custrecord_clu_fw10_4');
            return false;
        });
        countryCode = (!countryCode || countryCode == '000'? 'NaN' : countryCode)
    }

    return countryCode;
}
