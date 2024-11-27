/**
 * @NApiVersion 2.x
 * @NScriptType MapReduceScript
 * @NModuleScope SameAccount
 */
define(['N/format', 'N/search', 'N/log', 'N/runtime', 'N/record', 'N/file', 'N/email'], function (format, search, log, runtime, record, file, email) {

    return {
        getInputData: getInputData,
        map: map,
        reduce: reduce
    }

    function getInputData() {

        try {

            var scriptObj = runtime.getCurrentScript();
            var internalidSavedSearch = scriptObj.getParameter({
                name: 'custscript_ss_list_customer' //todo creare parametro
            });

            //recupero customer da cancellare tramite saved search
            var aCustomers = getTransactionCustomer(internalidSavedSearch);
            log.debug({
                title: 'getInputData: customers: ',
                details: JSON.stringify(aCustomers)
            });

            return aCustomers;


        } catch (ex) {

            log.error({
                title: 'getInputData: error retrieving Customer to delete',
                details: ex
            });
        }

    }

    function getTransactionCustomer(internalidSavedSearch) {
        var ordersSearchObj = search.load({
            id: internalidSavedSearch
        });

        var start = 0;
        var partialResults = null;
        var srchResults = ordersSearchObj.run();
        var aResults = [];
        do {
            partialResults = srchResults.getRange({
                start: start,
                end: start + 1000
            });
            if (partialResults) {
                for (var i in partialResults) {
                    var oResult = {};
                    oResult.internalIdCustomer = partialResults[i].getValue({
                        name: 'internalid'
                        // ,summary: "GROUP"
                    });
                    aResults.push(oResult);
                }
                start += 1000;
            }
        } while (partialResults && partialResults.length >= 1000 && aResults.length < 30000); // parametro a 10000 da standard Deloitte. Ripristinarlo al valore iniziale!!

        return aResults;
    }

    function map(context) {
        var csvHead = "ID Customer;Eliminato;Errore\r\n";
        try {

            var data = JSON.parse(context.value); //read the data
            log.debug({
                title: 'map: data ',
                details: data
            });
            log.debug({
                title: 'map: delete Customer with ID ',
                details: data.internalIdCustomer
            });

            record.delete({
                type: record.Type.CUSTOMER,
                id: data.internalIdCustomer,
            });

            context.write({
                key: csvHead,
                value: data.internalIdCustomer + ';SI;nessuno'
            });

        }
        catch
        (ex) {
            errorLog = ex;
            log.error({
                title: 'map: error delete Customer with ID ' + data.internalIdCustomer,
                details: ex
            });
            context.write({
                key: csvHead,
                value: data.internalIdCustomer + ';NO;' + ex
            });
        }

    }
    function EmailRiepilogo(allegato) {
        // log.error('Stage: ' + stage + ' failed', e);
        var user = runtime.getCurrentUser();
        var user_id = user.id
        var recipient = user.email;
        log.debug({
            title: "Parametri User:",
            details: user
        });
        log.debug({
            title: user_id,
            details: recipient
        });
        var author = '1308042'; // Rappresenta l'InternalId dell'utente registrato in NetSuite. Meglio metterlo come parametro.
        var recipients = '';
        var subject = 'Pulizia Anagrafiche Clienti';
        var body = 'Resoconto della pulizia anagrafiche clienti eseguita dallo script "[CCS] Delete Customer".\n' +
            'In allegato i record eliminati e i record andati in errore.';
        try {
            email.send({
                author: author,
                recipients: recipients,
                subject: subject,
                body: body,
                attachments: [allegato]
            });
        } catch (error) {
            log.error({
                title: 'Invio Fallito: ',
                details: error
            });
        }

    }

    function reduce(context) {
        log.debug({
            title: 'SONO NEL REDUCE'
        });
        log.debug({
            title: context.key,
            details: context.values
        });

        var csv = context.key + context.values.join("\r\n");
        var today = new Date();
        
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');  // adds leading zero if needed
        const day = String(today.getDate()).padStart(2, '0');         // adds leading zero if needed
        
        // Example output: year = "2024", month = "01", day = "05"
        
        // Create the sub-folder of logs:
        var folderRecord  = record.create({
            type: record.Type.FOLDER
        });
        // Set folder name
        folderRecord.setValue({
            fieldId: 'name',
            value: year+'-'+month+'-'+day
        });

        // Set parent folder if specified

        folderRecord.setValue({
            fieldId: 'parent',
            value: TEMPFOLDER
        });


        // Save the folder
        const folderId = folderRecord.save();
        // Fine creazione sub-folder: ora ci inserisco il file di log

        var fileCSV = file.create({
            name: 'Rapporto_Pulizia_Anagrafiche_' + today + '.csv',
            fileType: file.Type.CSV,
            contents: csv
        });
        var scriptObj = runtime.getCurrentScript();
        var TEMPFOLDER = scriptObj.getParameter({ name: 'custscript_tempfolder' });

        fileCSV.folder = folderId;
        // Save the file
        var idFileCSV = fileCSV.save();
        log.audit({
            title: 'id file CSV: ',
            details: idFileCSV
        });
        // REcupero il pdf:
        /*
        var fileCSVLoad = file.load({
            id: idFileCSV
        });
        
        try{
            EmailRiepilogo(fileCSVLoad);
            log.audit({
                title: 'Email inviata al destinatario: ',
                details: runtime.getCurrentUser().email
            });
        }catch(e){
            log.error({
                title: 'Non riesco ad inviare la email di riepilogo: ',
                details: e
            });
        }
        */
    }

});