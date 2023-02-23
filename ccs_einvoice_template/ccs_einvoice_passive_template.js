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
        var tranObj = payload.tranObj;
        var transactionType = payload.transactionType;
        log.debug({
            title: 'enrichJSON payload in template',
            details: payload
        });

        if (transactionType === 'VendBill' || transactionType === 'VendCred') {
            var infoObj = search.lookupFields({
                type: search.Type.TRANSACTION,
                id: payload.transactionId,
                columns: ['memo', 'custbody_dlt_ccs_ufficio_rea', 'custbody_dlt_ccs_numero_rea', 'custbody_dlt_ccs_stato_liquidazione']
            });
            var infoVendor = search.lookupFields({
                type: search.Type.VENDOR,
                id: payload.customerId,
                columns: ['email']
            });
            var memo = infoObj.memo;
            var email = infoVendor.email;
            var ufficioREA = infoObj.custbody_dlt_ccs_ufficio_rea;
            var numberREA = infoObj.custbody_dlt_ccs_numero_rea;
            var statoLiquidazione = infoObj.custbody_dlt_ccs_stato_liquidazione;
            if (ufficioREA && numberREA && statoLiquidazione) {
                tranObj.FatturaElettronicaHeader.CedentePrestatore.IscrizioneREA = {};
                tranObj.FatturaElettronicaHeader.CedentePrestatore.IscrizioneREA.Ufficio = ufficioREA;
                tranObj.FatturaElettronicaHeader.CedentePrestatore.IscrizioneREA.NumeroREA = numberREA;
                tranObj.FatturaElettronicaHeader.CedentePrestatore.IscrizioneREA.StatoLiquidazione = statoLiquidazione;
            }
            var RiferimentoAmministrazione = 'AUN';
            tranObj.FatturaElettronicaHeader.CedentePrestatore.RiferimentoAmministrazione = RiferimentoAmministrazione;


            var soggettoEmittente = 'CC';
            tranObj.FatturaElettronicaHeader.SoggettoEmittente = soggettoEmittente;

            var tipoDocumento = (transactionType === 'VendBill' ? 'TD01' : 'TD04');
            tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.TipoDocumento = tipoDocumento;

            tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale = [];
            log.debug('memo', memo);
            var memoSplitted = splitString(memo, 63);
            log.debug('memoSplitted', memoSplitted);
            tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale = tranObj
                .FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale.concat(memoSplitted);
            if (email) {
                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale.push('Mail TA: ' + email);
            }
            log.debug('tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale',
                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale);

            if (tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale.length <= 0) {
                delete tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento['Causale'];
            }

            var linesKeyList = [];
            tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee.forEach(function (element) {
                if (element.LineUniqueKey) {
                    linesKeyList.push(element.LineUniqueKey);
                }
            });

            var amountNoEU = 0;
            var linesKey;
            var isSubjectToStamp = false;
            if (linesKeyList.length > 0) {
                amountNoEU = getAmountNoEU(linesKeyList);
                linesKey = getLineValues(linesKeyList);
            }

            if (amountNoEU > 77.47) {
                isSubjectToStamp = true;
            }

            log.debug({
                title: 'enrichJSON linesKey',
                details: linesKey
            });
            log.debug({
                title: 'enrichJSON amountNoEU test',
                details: amountNoEU
            });
            if (isSubjectToStamp) {
                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiBollo = {};
                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiBollo.BolloVirtuale = 'SI';
                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.DatiBollo.ImportoBollo = '2.00';
                var orderKeys = [
                    'TipoDocumento',
                    'Divisa',
                    'Data',
                    'Numero',
                    'DatiBollo',
                    'ImportoTotaleDocumento',
                    'Causale'
                ];
                var datiGeneraliDocumentoObj = JSON.parse(JSON.stringify(tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento));
                var datiGeneraliDocumentoKeys = Object.keys(tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento);
                log.debug('datiGeneraliDocumentoKeys', datiGeneraliDocumentoKeys);
                datiGeneraliDocumentoKeys.forEach(function (key) {
                    if (orderKeys.indexOf(key) === -1) {
                        log.debug('key', key);
                        orderKeys.push(key);
                    }
                });

                tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento = {};
                orderKeys.forEach(function (keyName) {
                    tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento[keyName] = datiGeneraliDocumentoObj[keyName];
                });
            }


            tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee.forEach(function (element, index) {
                if (element.LineUniqueKey) {
                    var description = linesKey[element.LineUniqueKey].salesdescription;
                    var itemDescrizione = linesKey[element.LineUniqueKey].itemDescrizione;
                    var custcol_ccs_booking = linesKey[element.LineUniqueKey].custcol_ccs_booking;
                    var custcolcustcol_ccs_group_id = linesKey[element.LineUniqueKey].custcolcustcol_ccs_group_id;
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
                    if (description) {
                        tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[index].Descrizione = description;
                    }

                    if (itemDescrizione === 'Excursion EU') {
                        var orderItemsKeys = [
                            'NumeroLinea',
                            'Descrizione',
                            'Quantita',
                            'PrezzoUnitario',
                            'PrezzoTotale',
                            'AliquotaIVA',
                            'Natura',
                            'AltriDatiGestionali'
                        ];
                        tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[index].AliquotaIVA = '0.00';
                        tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[index].Natura = 'N6.9';
                        var newItemLine = {}
                        var amountEU = tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[index].PrezzoTotale;
                        orderItemsKeys.forEach(function (key) {
                            var keyValue = tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[index][key];
                            if (keyValue) {
                                newItemLine[key] = keyValue;
                            }
                        });
                        tranObj.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee[index] = newItemLine;
                        log.debug('amountNoEU', amountNoEU);
                        log.debug('amountEU', amountEU);
                        log.debug('parseFloat(amountNoEU)  + parseFloat(amountEU', parseFloat(amountNoEU) + parseFloat(amountEU));
                        var totalAmount = parseFloat(amountNoEU) + parseFloat(amountEU);
                        tranObj.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.ImportoTotaleDocumento = totalAmount.toFixed(2);
                        var orderDatiRiepilogo = [
                            'AliquotaIVA',
                            'Natura',
                            'SpeseAccessorie',
                            'Arrotondamento',
                            'ImponibileImporto',
                            'Imposta',
                            'EsigibilitaIVA',
                            'RiferimentoNormativo'
                        ];

                        tranObj.FatturaElettronicaBody.DatiBeniServizi.DatiRiepilogo[index].AliquotaIVA = '0.00';
                        tranObj.FatturaElettronicaBody.DatiBeniServizi.DatiRiepilogo[index].Natura = 'N6.9';
                        tranObj.FatturaElettronicaBody.DatiBeniServizi.DatiRiepilogo[index].RiferimentoNormativo = 'Imponibili 74ter EU';
                        tranObj.FatturaElettronicaBody.DatiBeniServizi.DatiRiepilogo[index].Imposta = '0.00';



                        var newDatiRiepilogo = {}
                        orderDatiRiepilogo.forEach(function (key) {
                            var keyValue = tranObj.FatturaElettronicaBody.DatiBeniServizi.DatiRiepilogo[index][key];
                            if (keyValue) {
                                newDatiRiepilogo[key] = keyValue;
                            }
                        });
                        tranObj.FatturaElettronicaBody.DatiBeniServizi.DatiRiepilogo[index] = newDatiRiepilogo;


                    }
                }
            });


        }

        log.debug({
            title: 'enrichJSON new tranObj',
            details: tranObj
        });
        return tranObj;
    }

    function getAmountNoEU(linesKey) {
        var filters = [
            ['mainline', 'is', 'F'],
            'AND',
            ['item.name', 'startswith', 'Excursion No EU'],
            'AND'
        ];
        var linesKeyFilter = [];
        linesKey.forEach(function (ele) {
            linesKeyFilter.push(['lineuniquekey', 'equalto', ele]);
            linesKeyFilter.push('OR');
        });
        linesKeyFilter.pop();
        filters.push(linesKeyFilter);
        var transactionSearchObj = search.create({
            type: 'transaction',
            filters: filters,
            columns: [
                search.createColumn({
                    name: 'item',
                    summary: 'GROUP',
                    label: 'Item'
                }),
                search.createColumn({
                    name: 'fxamount',
                    summary: 'SUM',
                    label: 'Amount'
                })
            ]
        });
        var amountNoEU = 0;
        transactionSearchObj.run().each(function (result) {
            var amount = +result.getValue({
                name: 'fxamount',
                summary: 'SUM',
                label: 'Amount'
            });
            amountNoEU += amount;
            return true;
        });
        return amountNoEU;
    }

    function splitString(string, lengthToSplit) {
        var chunks = [];
        for (var i = 0, charsLength = string.length; i < charsLength; i += lengthToSplit) {
            chunks.push(string.substring(i, i + lengthToSplit));
        }
        return chunks;
    }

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
                'item',
                'custcol_ccs_booking',
                'custcolcustcol_ccs_group_id',
                'memo'
            ]
        });
        var resultObj = {};
        transactionSearchObj.run().each(function (result) {

            var lineuniquekey = result.getValue('lineuniquekey');
            var salesdescription = result.getValue('memo');
            resultObj[lineuniquekey] = {};
            resultObj[lineuniquekey].itemDescrizione = result.getText('item');
            resultObj[lineuniquekey].custcol_ccs_booking = result.getValue('custcol_ccs_booking');
            resultObj[lineuniquekey].custcolcustcol_ccs_group_id = result.getValue('custcolcustcol_ccs_group_id');
            resultObj[lineuniquekey].salesdescription = salesdescription;


            return true;
        });
        return resultObj;
    }


    return {
        enrichJSON: enrichJSON
    };
});






