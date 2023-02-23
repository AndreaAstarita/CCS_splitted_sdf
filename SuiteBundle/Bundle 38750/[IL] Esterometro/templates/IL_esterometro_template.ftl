<#compress>
  <?xml version="1.0" encoding="UTF-8"?>
  <?xml-stylesheet type='text/xsl' href='datifattura_vDAT20.XSL'?>
<p:DatiFattura versione="DAT20"
               xmlns:p="http://ivaservizi.agenziaentrate.gov.it/docs/xsd/fatture/v2.0"
               xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
<DatiFatturaHeader>
  <ProgressivoInvio>${record.progressivoInvio?left_pad(10, "0")}</ProgressivoInvio>
  <#if isNotEmpty("")> <!--<DatiDichiarante>
  <CodiceFiscale>xxxxx</CodiceFiscale>
  <Carica>xxxxx</Carica>
  </DatiDichiarante>
  <IdSistema>xxxxx</IdSistema>
  <SpazioDatiFattura>xxxx</SpazioDatiFattura>--></#if>
</DatiFatturaHeader>
<#if record.cycle == "O2C">
  <#list record.transactions as transaction>
  <#if transaction_index==0>
  <DTE>
      <CedentePrestatoreDTE>
        <IdentificativiFiscali>
        <#if isNotEmpty(transaction.CedentePrestatore_IdentificativiFiscali_IdFiscaleIVA_IdPaese_HEAD.value) && isNotEmpty(transaction.CedentePrestatore_IdentificativiFiscali_IdFiscaleIVA_IdCodice_HEAD.value)>
          <IdFiscaleIVA>
            <IdPaese>${transaction.CedentePrestatore_IdentificativiFiscali_IdFiscaleIVA_IdPaese_HEAD.value}</IdPaese>
            <IdCodice>${transaction.CedentePrestatore_IdentificativiFiscali_IdFiscaleIVA_IdCodice_HEAD.value}</IdCodice>
          </IdFiscaleIVA>
             </#if>
          <#if isNotEmpty(transaction.CedentePrestatore_IdentificativiFiscali_CodiceFiscale_HEAD.value)>
            <CodiceFiscale>${transaction.CedentePrestatore_IdentificativiFiscali_CodiceFiscale_HEAD.value}</CodiceFiscale>
          </#if>
        </IdentificativiFiscali>
        <AltriDatiIdentificativi>
          <#if isNotEmpty("")> <!--<Nome>${transaction.CedentePrestatore_AltriDatiIdentificativi_Nome_HEAD.value}</Nome>
          <Cognome>${transaction.CedentePrestatore_AltriDatiIdentificativi_Cognome_HEAD.value}</Cognome>--></#if>
          <Denominazione>${transaction.CedentePrestatore_AltriDatiIdentificativi_Denominazione_HEAD.value}</Denominazione>
          <Sede>
            <Indirizzo>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_Indirizzo_HEAD.value}</Indirizzo>
            <#if isNotEmpty(transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_NumeroCivico_HEAD.value)>
              <NumeroCivico>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_NumeroCivico_HEAD.value}</NumeroCivico>
            </#if>
            <CAP>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_CAP_HEAD.value}</CAP>
            <Comune>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_Comune_HEAD.value}</Comune>
            <Provincia>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_Provincia_HEAD.value}</Provincia>
            <Nazione>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_Nazione_HEAD.value}</Nazione>
          </Sede>
        <#if isNotEmpty("")> <!--<StabileOrganizzazione>
              <Indirizzo>${transaction.xxx.value}</Indirizzo>
              <NumeroCivico>${transaction.xxx.value}</NumeroCivico>
              <CAP>${transaction.xxx.value}</CAP>
              <Comune>${transaction.xxx.value}</Comune>
              <Provincia>${transaction.xxx.value}</Provincia>
              <Nazione>${transaction.xxx.value}</Nazione>
          </StabileOrganizzazione>
          <RappresentanteFiscale>
              <IdFiscaleIVA>
                  <IdPaese>${transaction.xxx.value}</IdPaese>
                  <IdCodice>${transaction.xxx.value}</IdCodice>
              </IdFiscaleIVA>
              <Nome>${transaction.xxx.value}</Nome>
              <Cognome>${transaction.xxx.value}</Cognome>
              <Denominazione>${transaction.xxx.value}</Denominazione>
          </RappresentanteFiscale>-->
        </#if>
        </AltriDatiIdentificativi>
      </CedentePrestatoreDTE>
    </#if>
    <CessionarioCommittenteDTE>
      <IdentificativiFiscali>
      <#if isNotEmpty(transaction.CessionarioCommittente_IdentificativiFiscali_IdFiscaleIVA_IdPaese_HEAD.value) && isNotEmpty(transaction.CessionarioCommittente_IdentificativiFiscali_IdFiscaleIVA_IdCodice_HEAD.value)>
        <IdFiscaleIVA>
          <IdPaese>${transaction.CessionarioCommittente_IdentificativiFiscali_IdFiscaleIVA_IdPaese_HEAD.value}</IdPaese>
          <IdCodice>${transaction.CessionarioCommittente_IdentificativiFiscali_IdFiscaleIVA_IdCodice_HEAD.value}</IdCodice>
        </IdFiscaleIVA>
      </#if>
      <#if isNotEmpty(transaction.CessionarioCommittente_IdentificativiFiscali_CodiceFiscale_HEAD.value)>
        <CodiceFiscale>${transaction.CessionarioCommittente_IdentificativiFiscali_CodiceFiscale_HEAD.value}</CodiceFiscale>
      </#if>
      </IdentificativiFiscali>
      <AltriDatiIdentificativi>
        <#if transaction.isPersonal_HEAD.value=="T">
          <Nome>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Nome_HEAD.value}</Nome>
          <Cognome>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Cognome_HEAD.value}</Cognome>
        <#else>
          <Denominazione>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Denominazione_HEAD.value}</Denominazione>
        </#if>
        <Sede>
          <Indirizzo>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_Indirizzo_HEAD.value}</Indirizzo>
            <#if isNotEmpty(transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_NumeroCivico_HEAD.value)>
            <NumeroCivico>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_NumeroCivico_HEAD.value}</NumeroCivico>
            </#if>
          <CAP>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_CAP_HEAD.value}</CAP>
          <Comune>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_Comune_HEAD.value}</Comune>
          <Nazione>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_Nazione_HEAD.value}</Nazione>
        </Sede>
      </AltriDatiIdentificativi>
      <DatiFatturaBodyDTE>
        <DatiGenerali>
          <TipoDocumento>${transaction.DatiFatturaBody_DatiGenerali_TipoDocumento_HEAD.value}</TipoDocumento>
          <Data>${transaction.DatiFatturaBody_DatiGenerali_Data_HEAD.value}</Data>
          <Numero>${transaction.DatiFatturaBody_DatiGenerali_Numero_HEAD.value}</Numero>
        </DatiGenerali>
        <#list transaction.lines as line>
        <DatiRiepilogo>
          <ImponibileImporto>${line.DatiFatturaBody_DatiRiepilogo_ImponibileImporto_LINE.value?number?string("0.00")}</ImponibileImporto>
          <DatiIVA>
            <Imposta>${line.DatiFatturaBody_DatiRiepilogo_DatiIVA_Imposta_LINE.value?number?string("0.00")}</Imposta>
            <Aliquota>${line.DatiFatturaBody_DatiRiepilogo_DatiIVA_Aliquota_LINE.value?number?string("0.00")}</Aliquota>
          </DatiIVA>
          <#if isNotEmpty(line.DatiFatturaBody_DatiRiepilogo_Natura_LINE.value)><Natura>${line.DatiFatturaBody_DatiRiepilogo_Natura_LINE.value}</Natura></#if>
          <#if isNotEmpty(line.DatiFatturaBody_DatiRiepilogo_EsigibilitaIVA_LINE.value)><EsigibilitaIVA>${line.DatiFatturaBody_DatiRiepilogo_EsigibilitaIVA_LINE.value}</EsigibilitaIVA></#if>
        </DatiRiepilogo>
    </#list>
      </DatiFatturaBodyDTE>
      </CessionarioCommittenteDTE>
    </#list>
  
	<#if isNotEmpty(record.substitution.file) && isNotEmpty(record.substitution.position)>
		<Rettifica>	
			<IdFile>${record.substitution.file}</IdFile>
			<Posizione>${record.substitution.position}</Posizione>
		</Rettifica>	
	</#if>
  </DTE>
</#if>
<#if record.cycle == "P2P">
<DTR>
  <#list record.transactions as transaction>
  <#if transaction_index==0>
  <CessionarioCommittenteDTR>
    <IdentificativiFiscali>
      <#if isNotEmpty(transaction.CessionarioCommittente_IdentificativiFiscali_IdFiscaleIVA_IdPaese_HEAD.value) &&  isNotEmpty(transaction.CessionarioCommittente_IdentificativiFiscali_IdFiscaleIVA_IdCodice_HEAD.value)>
      <IdFiscaleIVA>
        <IdPaese>${transaction.CessionarioCommittente_IdentificativiFiscali_IdFiscaleIVA_IdPaese_HEAD.value}</IdPaese>
        <IdCodice>${transaction.CessionarioCommittente_IdentificativiFiscali_IdFiscaleIVA_IdCodice_HEAD.value}</IdCodice>
      </IdFiscaleIVA>
      </#if>
      <#if isNotEmpty(transaction.CessionarioCommittente_IdentificativiFiscali_CodiceFiscale_HEAD.value)>
        <CodiceFiscale>${transaction.CessionarioCommittente_IdentificativiFiscali_CodiceFiscale_HEAD.value}</CodiceFiscale>
      </#if>
    </IdentificativiFiscali>
    <AltriDatiIdentificativi>
      <#if isNotEmpty("")> <!--<Nome>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Nome_HEAD.value}</Nome>
      <Cognome>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Cognome_HEAD.value}</Cognome>--></#if>
      <Denominazione>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Denominazione_HEAD.value}</Denominazione>
      <Sede>
        <Indirizzo>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_Indirizzo_HEAD.value}</Indirizzo>
        <#if isNotEmpty(transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_NumeroCivico_HEAD.value)>
          <NumeroCivico>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_NumeroCivico_HEAD.value}</NumeroCivico>
        </#if>
        <CAP>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_CAP_HEAD.value}</CAP>
        <Comune>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_Comune_HEAD.value}</Comune>
        <Provincia>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_Provincia_HEAD.value}</Provincia>
        <Nazione>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_Nazione_HEAD.value}</Nazione>
      </Sede>
      <#if isNotEmpty("")> <!--<StabileOrganizzazione>
        <Indirizzo>${transaction.xxx.value}</Indirizzo>
        <NumeroCivico>${transaction.xxx.value}</NumeroCivico>
        <CAP>${transaction.xxx.value}</CAP>
        <Comune>${transaction.xxx.value}</Comune>
        <Provincia>${transaction.xxx.value}</Provincia>
        <Nazione>${transaction.xxx.value}</Nazione>
      </StabileOrganizzazione>
      <RappresentanteFiscale>
        <IdFiscaleIVA>
          <IdPaese>${transaction.xxx.value}</IdPaese>
          <IdCodice>${transaction.xxx.value}</IdCodice>
        </IdFiscaleIVA>
        <Nome>${transaction.xxx.value}</Nome>
        <Cognome>${transaction.xxx.value}</Cognome>
        <Denominazione>${transaction.xxx.value}</Denominazione>
      </RappresentanteFiscale>--></#if>
    </AltriDatiIdentificativi>
  </CessionarioCommittenteDTR>
  </#if>
  <CedentePrestatoreDTR>
    <IdentificativiFiscali>
      <#if isNotEmpty(transaction.CedentePrestatore_IdentificativiFiscali_IdFiscaleIVA_IdPaese_HEAD.value) && isNotEmpty(transaction.CedentePrestatore_IdentificativiFiscali_IdFiscaleIVA_IdCodice_HEAD.value)>
      <IdFiscaleIVA>
        <IdPaese>${transaction.CedentePrestatore_IdentificativiFiscali_IdFiscaleIVA_IdPaese_HEAD.value}</IdPaese>
        <IdCodice>${transaction.CedentePrestatore_IdentificativiFiscali_IdFiscaleIVA_IdCodice_HEAD.value}</IdCodice>
      </IdFiscaleIVA>
      </#if>
       <#if isNotEmpty(transaction.CedentePrestatore_IdentificativiFiscali_CodiceFiscale_HEAD.value)>
       <CodiceFiscale>${transaction.CedentePrestatore_IdentificativiFiscali_CodiceFiscale_HEAD.value}</CodiceFiscale>
       </#if>
    </IdentificativiFiscali>
    <AltriDatiIdentificativi>
      <#if transaction.isPersonal_HEAD.value=="T">
        <Nome>${transaction.CedentePrestatore_AltriDatiIdentificativi_Nome_HEAD.value}</Nome>
        <Cognome>${transaction.CedentePrestatore_AltriDatiIdentificativi_Cognome_HEAD.value}</Cognome>
      <#else>
        <Denominazione>${transaction.CedentePrestatore_AltriDatiIdentificativi_Denominazione_HEAD.value}</Denominazione>
      </#if>
      <Sede>
        <Indirizzo>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_Indirizzo_HEAD.value}</Indirizzo>
        <#if isNotEmpty(transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_NumeroCivico_HEAD.value)>
          <NumeroCivico>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_NumeroCivico_HEAD.value}</NumeroCivico>
        </#if>
        <CAP>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_CAP_HEAD.value}</CAP>
        <Comune>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_Comune_HEAD.value}</Comune>
        <Nazione>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_Nazione_HEAD.value}</Nazione>
      </Sede>
    </AltriDatiIdentificativi>
    <DatiFatturaBodyDTR>
      <DatiGenerali>
        <TipoDocumento>${transaction.DatiFatturaBody_DatiGenerali_TipoDocumento_HEAD.value}</TipoDocumento>
        <Data>${transaction.DatiFatturaBody_DatiGenerali_Data_HEAD.value}</Data>
        <Numero>${transaction.DatiFatturaBody_DatiGenerali_Numero_HEAD.value}</Numero>
        <DataRegistrazione>${transaction.DatiFatturaBodyDTR_DatiGenerali_DataRegistrazione_HEAD.value}</DataRegistrazione>
      </DatiGenerali>
       <#list transaction.lines as line>
        <DatiRiepilogo>
          <ImponibileImporto>${line.DatiFatturaBody_DatiRiepilogo_ImponibileImporto_LINE.value?number?string("0.00")}</ImponibileImporto>
          <DatiIVA>
            <Imposta>${line.DatiFatturaBody_DatiRiepilogo_DatiIVA_Imposta_LINE.value?number?string("0.00")}</Imposta>
            <Aliquota>${line.DatiFatturaBody_DatiRiepilogo_DatiIVA_Aliquota_LINE.value?number?string("0.00")}</Aliquota>
          </DatiIVA>
          <#if isNotEmpty(line.DatiFatturaBody_DatiRiepilogo_Natura_LINE.value)><Natura>${line.DatiFatturaBody_DatiRiepilogo_Natura_LINE.value}</Natura></#if>
          <#if isNotEmpty(line.DatiFatturaBody_DatiRiepilogo_EsigibilitaIVA_LINE.value)><EsigibilitaIVA>${line.DatiFatturaBody_DatiRiepilogo_EsigibilitaIVA_LINE.value}</EsigibilitaIVA></#if>
        </DatiRiepilogo>
    </#list>
    </DatiFatturaBodyDTR>
  </CedentePrestatoreDTR>
  </#list>
	<#if isNotEmpty(record.substitution.file) && isNotEmpty(record.substitution.position)>
		<Rettifica>	
			<IdFile>${record.substitution.file}</IdFile>
			<Posizione>${record.substitution.position}</Posizione>
		</Rettifica>	
	</#if>		
</DTR>
</#if>
<#if record.cycle == "ANN">  
  <#list record.transactions as transaction>
  <ANN>
    	<#if isNotEmpty(transaction.fileDelete)><IdFile>${transaction.fileDelete}</IdFile></#if>
    	<#if isNotEmpty(transaction.positionDelete) && transaction.positionDelete != 'null'><Posizione>${transaction.positionDelete}</Posizione></#if>
  </ANN>  
  </#list>
</#if>
</p:DatiFattura>
</#compress>
<#function isNotEmpty param>
  <#if param?? && param!= "">
    <#return true>
  <#else>
    <#return false>
  </#if>
</#function>

