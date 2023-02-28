/**
 *@NApiVersion 2.0
 */
define(['N/record', 'N/log', 'N/search'], function (recordModule, log, search) {
    function enrichJSON(payload) {
        /**
         *   var payload = {
                customerId: customerId,
                transactionId:  transaction.transaction.Internalid,
                transactionType:  transaction.transaction.TipoDocumento,
                subsidiaryId:  transaction.transaction.subsidiaryId,
                tranObj: tranObj,
                enrichJsonTemplateId: enrichJsonTemplateId
            };
         */
        log.debug({
            title: 'enrichJSON payload in template',
            details: payload
        });
        var tranObj = payload.tranObj;
        var infoInvoice = search.lookupFields({
            type: search.Type.TRANSACTION,
            id: payload.transactionId,
            columns: ['memo', 'email', 'custcol_ccs_valuta_sapi'] // AA
        });
        var infoCustomer = search.lookupFields({
            type: search.Type.CUSTOMER,
            id: payload.customerId,
            columns: ['custentity_ccs_export_to_edicom', 'custentity_ccs_travel_agency']
        });
        var memo = infoInvoice.memo;
        var email = infoInvoice.email;
        var EdicomFlag = infoCustomer.custentity_ccs_export_to_edicom;
        var TAFlag = infoCustomer.custentity_ccs_travel_agency;
        log.debug('EdicomFlag', EdicomFlag);
        log.debug('TAFlag', TAFlag);
        tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale = [];
        log.debug('memo', memo);
        var memoSplitted = splitString(memo, 200);
        log.debug('memoSplitted', memoSplitted);
        tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale = tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale.concat(memoSplitted);
        if (email) {
            tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale.push('Mail Cliente: ' + email);
        }
        if (EdicomFlag === true) {
            tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale.push('Edicom: Yes');
        } else {
            tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale.push('Edicom: No');
        }
        if (TAFlag === true) {
            tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale.push('TA: Yes');
        } else {
            tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale.push('TA: No');
        }

        var CodEORI = tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica.CodEORI;
        if (!CodEORI) {
            delete tranObj.FatturaElettronicaHeader.CedentePrestatore.DatiAnagrafici.Anagrafica['CodEORI'];
        }
        var linesKeyList = [];
        tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee.forEach(function (element) {
            if (element.LineUniqueKey) {
                linesKeyList.push(element.LineUniqueKey)
            }
        });

        var linesKey;
        if (linesKeyList.length > 0) {
            linesKey = getLineValues(linesKeyList);
        }
        log.debug('linesKey', linesKey);
        tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee.forEach(function (element, index) {
            if (element.LineUniqueKey) {
                var description = linesKey[element.LineUniqueKey].salesdescription;
                var custcol_ccs_booking = linesKey[element.LineUniqueKey].custcol_ccs_booking;
                var custcolcustcol_ccs_group_id = linesKey[element.LineUniqueKey].custcolcustcol_ccs_group_id;
                var custcol_ccs_grp_agtref = linesKey[element.LineUniqueKey].custcol_ccs_grp_agtref;
                // AA aggiungo il campo di linea:
                var custcol_ccs_valuta_sapi = linesKey[element.LineUniqueKey].custcol_ccs_valuta_sapi;
                var custcol_ccs_orig_currency = linesKey[element.LineUniqueKey].custcol_ccs_orig_currency;
                if (custcol_ccs_booking) {
                    if (description) {
                        description = description + ', ';
                    }
                    description = description + 'Booking ID: ' + custcol_ccs_booking;
                }
                if (custcolcustcol_ccs_group_id) {
                    if (description) {
                        description = description + ', ';
                    }
                    description = description + 'Group ID: ' + custcolcustcol_ccs_group_id;
                }
                if (custcol_ccs_grp_agtref) {
                    if (description) {
                        description = description + ', ';
                    }
                    description = description + 'GRP AGTREF: ' + custcol_ccs_grp_agtref;
                }

                if (description) {
                    tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[index].Descrizione = description;
                }

                // AA   
                if (custcol_ccs_valuta_sapi) {
                    // tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[index].ValutaCalcolata = custcol_ccs_valuta_sapi;
                    
                    tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[index].AltriDatiGestionali = [];
                    var singleElement = {};
                    singleElement.TipoDato = 'FCURRENCY';
                    singleElement.RiferimentoTesto = custcol_ccs_orig_currency;
                    singleElement.RiferimentoNumero = parseFloat(custcol_ccs_valuta_sapi).toFixed(2);
                    tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[index].AltriDatiGestionali.push(singleElement);
                    
                    // tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[index].push(Linea);

                }else{
                    delete tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[index].AltriDatiGestionali;
                }
                // -------------------------------- //
            }
        });


        log.debug('tranObj enrich', tranObj);
        return tranObj;
    }

    // AA: AGGIUNGO UN CAMPO ALLA ss
    function getLineValues(linesKey) {
        var filters = [];
        linesKey.forEach(function (ele) {
            filters.push(['lineuniquekey', 'equalto', ele]);
            filters.push('OR');
        });
        filters.pop();
        filters.push('AND');
        filters.push(['mainline', 'is', 'F']);
        var transactionSearchObj = search.create({
            type: 'transaction',
            filters: filters,
            columns: [
                'lineuniquekey',
                'custcol_ccs_booking',
                'custcolcustcol_ccs_group_id',
                'custcol_ccs_grp_agtref',
                'memo',
                'custcol_ccs_valuta_sapi',
                'custcol_ccs_orig_currency'
            ]
        });
        var resultObj = {};
        transactionSearchObj.run().each(function (result) {
            var lineuniquekey = result.getValue('lineuniquekey');
            var custcol_ccs_booking = result.getValue('custcol_ccs_booking');
            var custcolcustcol_ccs_group_id = result.getValue('custcolcustcol_ccs_group_id');
            var custcol_ccs_grp_agtref = result.getValue('custcol_ccs_grp_agtref');
            var salesdescription = result.getValue('memo');
            var custcol_ccs_valuta_sapi = result.getValue('custcol_ccs_valuta_sapi'); // AA
            var custcol_ccs_orig_currency = result.getValue('custcol_ccs_orig_currency'); // AA
            resultObj[lineuniquekey] = {};
            resultObj[lineuniquekey].custcol_ccs_booking = custcol_ccs_booking;
            resultObj[lineuniquekey].custcolcustcol_ccs_group_id = custcolcustcol_ccs_group_id;
            resultObj[lineuniquekey].custcol_ccs_grp_agtref = custcol_ccs_grp_agtref;
            resultObj[lineuniquekey].salesdescription = salesdescription;
            resultObj[lineuniquekey].custcol_ccs_valuta_sapi = custcol_ccs_valuta_sapi; // AA
            resultObj[lineuniquekey].custcol_ccs_orig_currency = custcol_ccs_orig_currency; // AA
            return true;
        });
        return resultObj;
    }

    function splitString(string, lengthToSplit) {
        var chunks = [];
        for (var i = 0, charsLength = string.length; i < charsLength; i += lengthToSplit) {
            chunks.push(string.substring(i, i + lengthToSplit));
        }
        return chunks;
    }

    return {
        enrichJSON: enrichJSON
    };
});
