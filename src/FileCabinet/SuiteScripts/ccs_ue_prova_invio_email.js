/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(['N/log', 'N/runtime','N/email'],
    /**
     * @param {log} log
     */
    (log, runtime, email) => {
        /**
         * Defines the function definition that is executed before record is loaded.
         * @param {Object} scriptContext
         * @param {Record} scriptContext.newRecord - New record
         * @param {string} scriptContext.type - Trigger type; use values from the context.UserEventType enum
         * @param {Form} scriptContext.form - Current form
         * @param {ServletRequest} scriptContext.request - HTTP request information sent from the browser for a client action only.
         * @since 2015.2
         */
        const beforeLoad = (scriptContext) => {
            var user = runtime.getCurrentUser();
            var user_id = user.id;
            var recipients = user.email;
            log.debug({
                title: 'Test: ',
                details: user + '<br>' + user_id + '<br>' + recipients
            });
            var author = user_id; // Rappresenta l'InternalId dell'utente registrato in NetSuite. Meglio metterlo come parametro.
            // var recipients = 'andrea.astarita@m3gcons.it';
            var subject = 'Pulizia Anagrafiche Clienti';
            var body = 'Resoconto della pulizia anagrafiche clienti eseguita dallo script "[CCS] Delete Customer".\n' +
                'In allegato i record eliminati e i record andati in errore.';
            try {
                email.send({
                    author: author,
                    recipients: recipients,
                    subject: subject,
                    body: body
                });
                log.debug({
                    title: 'Invio Riuscito: ',
                    details: author + '<br>' + recipients + '<br>' + subject + '<br>' + body
                });
            } catch (error) {
                log.error({
                    title: 'Invio Fallito: ',
                    details: error
                });
            }
        };

        /**
         * Defines the function definition that is executed before record is submitted.
         * @param {Object} scriptContext
         * @param {Record} scriptContext.newRecord - New record
         * @param {Record} scriptContext.oldRecord - Old record
         * @param {string} scriptContext.type - Trigger type; use values from the context.UserEventType enum
         * @since 2015.2
         */
        const beforeSubmit = (scriptContext) => {

        };

        /**
         * Defines the function definition that is executed after record is submitted.
         * @param {Object} scriptContext
         * @param {Record} scriptContext.newRecord - New record
         * @param {Record} scriptContext.oldRecord - Old record
         * @param {string} scriptContext.type - Trigger type; use values from the context.UserEventType enum
         * @since 2015.2
         */
        const afterSubmit = (scriptContext) => {

        };

        return {
            beforeLoad,
            beforeSubmit,
            afterSubmit
        };
    });
