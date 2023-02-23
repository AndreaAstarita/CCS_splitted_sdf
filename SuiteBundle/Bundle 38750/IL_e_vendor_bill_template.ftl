{
    "exclude__documentType": "${xml.FatturaElettronica.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.TipoDocumento}",
    "trandate__nsdate": "${xml.FatturaElettronica.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Data}",
    "custbody_clu_il7__nsdate": "${xml.FatturaElettronica.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Data}",
    "custbody_clu_il8": "${xml.FatturaElettronica.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Numero}",
    "memo": "${xml.FatturaElettronica.FatturaElettronicaBody.DatiGenerali.DatiGeneraliDocumento.Causale}",
    "item__nssublist":[
        <#list xml.FatturaElettronica.FatturaElettronicaBody.DatiBeniServizi.DettaglioLinee as item>
        {
            "vendorcode": "${item.CodiceArticolo.CodiceValore}",
            "description": "${item.Descrizione}",
            "taxrate": "${item.AliquotaIVA}",
            "rate__nsnumber": "${item.PrezzoUnitario}",
            "quantity__nsnumber": "${item.Quantita}",
            "amount__nsnumber": "${item.PrezzoTotale}",
            "natura": "${item.Natura}"
        },
        <#if item.ScontoMaggiorazione>
        {
            "description": <%if item.ScontoMaggiorazione.Tipo == 'SC'>"SCONTO"<%else>"MAGGIORAZIONE"</%if>,
            "taxrate": "${item.AliquotaIVA}",
            "rate__nsnumber": "${item.ScontoMaggiorazione.Importo}",
            "quantity__nsnumber": "1",
            "amount__nsnumber": "${item.ScontoMaggiorazione.Importo}"
        },
        </#if>
        </#list>
    ],
}
