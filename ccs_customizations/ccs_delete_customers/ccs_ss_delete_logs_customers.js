/**
 * @NApiVersion 2.1
 * @NScriptType ScheduledScript
 */
define(['N/search', 'N/file', 'N/record', 'N/runtime', 'N/format'], function (search, file, record, runtime, format) {

    /**
     * Elimina una cartella e tutto il suo contenuto ricorsivamente
     * @param {number} folderId - ID della cartella da eliminare
     */
    function deleteFolderAndContents(folderId) {
        // Cerca tutti i file all'interno della cartella
        const fileSearchObj = search.create({
            type: 'file',
            filters: [
                ['folder', 'anyof', folderId]
            ],
            columns: ['internalid']
        });

        // Elimina tutti i file trovati
        fileSearchObj.run().each(function (result) {
            log.debug('File trovato', result.getValue('internalid'));
            try {
                file.delete({
                    id: result.getValue('internalid')
                });
            } catch (e) {
                log.error('Errore eliminazione file', e);
            }
            return true;
        });

        // Cerca le sottocartelle
        const folderSearchObj = search.create({
            type: 'folder',
            filters: [
                ['parent', 'anyof', folderId]
            ],
            columns: ['internalid']
        });

        // Elimina ricorsivamente le sottocartelle
        folderSearchObj.run().each(function (result) {
            log.debug('Sotto-cartella trovata', result.getValue('internalid'));
            const subFolderId = result.getValue('internalid');
            deleteFolderAndContents(subFolderId);
            return true;
        });

        // Elimina la cartella principale
        try {
            record.delete({
                type: record.Type.FOLDER,
                id: folderId
            });
            log.audit('Sotto-Cartella eliminata', 'Cartella ' + folderId + ' eliminata con successo');
        } catch (e) {
            log.error('Errore eliminazione sotto-cartella', e);
        }
    }

    /**
     * Verifica se il nome della cartella è in formato YYYY-MM-DD
     * @param {string} folderName - Nome della cartella
     * @returns {boolean} - True se il nome è in formato data, False altrimenti
     */
    function isValidDateFolderName(folderName) {
        // Espressione regolare per il formato YYYY-MM-DD
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        log.debug('dateRegex:', dateRegex);
        if (!dateRegex.test(folderName)) {
            return false;
        }
        log.debug('formato corretto');
        try {
            // Converte il nome della cartella in un oggetto data
            var folderDate = new Date(folderName)
            log.debug('folderDate:', folderDate);
            // Calcola la data di una settimana fa
            const oneWeekAgo = new Date();
            oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
            log.debug('oneWeekAgo:', oneWeekAgo);
            log.debug('folderDate < oneWeekAgo:', folderDate < oneWeekAgo);
            // Restituisce true se la data della cartella è precedente a una settimana fa
            return folderDate < oneWeekAgo;
        } catch (e) {
            return false;
        }
    }

    /**
     * Funzione execute dello Scheduled Script
     * @param {Object} context - Contesto di esecuzione dello script
     */
    function execute(context) {
        // Recupera i parametri personalizzati dallo script
        const scriptObj = runtime.getCurrentScript();
        const parentFolderId = scriptObj.getParameter({
            name: 'custscript_parent_folder'
        });

        if (!parentFolderId) {
            log.error('Errore', 'Nessun ID cartella padre specificato nei parametri dello script');
            return;
        }
        log.debug('parentFolderId:', parentFolderId);
        // Cerca le cartelle da eliminare
        const folderSearchObj = search.create({
            type: 'folder',
            filters: [
                ['parent', 'anyof', parentFolderId]
            ],
            columns: ['name', 'internalid']
        });

        // Elimina le cartelle che rispettano i criteri
        folderSearchObj.run().each(function (result) {
            const folderName = result.getValue('name');
            const folderId = result.getValue('internalid');
            log.debug('folderName:', folderName);
            log.debug('folderId:', folderId);
            if (isValidDateFolderName(folderName)) {
                try {
                    deleteFolderAndContents(folderId);
                } catch (e) {
                    log.error('Errore eliminazione cartella ' + folderId, e);
                }
            }

            return true;
        });

        log.audit('Eliminazione completata', 'Processo di eliminazione cartelle terminate');
    }

    return {
        execute: execute
    };
});
