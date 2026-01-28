/**
 * @NApiVersion 2.0
 * @NScriptType ScheduledScript
 */
define(['N/log', 'N/email','N/runtime'],
    /**
     * @param {log} log
     */
    function (log, email, runtime) {
        /**
         * Defines the Scheduled script trigger point.
         * @param {Object} scriptContext
         * @param {string} scriptContext.type - Script execution context. Use values from the scriptContext.InvocationType enum.
         * @since 2015.2
         */
        function execute(scriptContext) {
            var user = runtime.getCurrentUser();
            var user_id = user.id
            var recipients = user.email;
            log.debug({
                title: "Parametri User:",
                details: user
            });
            var author = '1308042'; // Rappresenta l'InternalId dell'utente registrato in NetSuite. Meglio metterlo come parametro.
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
                    details: author +'<br>'+ recipients + '<br>' + subject + '<br>' + body
                });
            } catch (error) {
                log.error({
                    title: 'Invio Fallito: ',
                    details: error
                });
            }
        }

        return {
            execute: execute
        };
    });
