<#compress>
  <?xml version="1.0" encoding="UTF-8"?>
  <?xml-stylesheet type='text/xsl' href='datifattura_vDAT20.XSL'?>
<p:DatiFattura versione="DAT20"
               xmlns:p="http://ivaservizi.agenziaentrate.gov.it/docs/xsd/fatture/v2.0"
               xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
<DatiFatturaHeader>
  <ProgressivoInvio>${record.progressivoInvio}</ProgressivoInvio>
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
          <IdFiscaleIVA>
            <IdPaese>${transaction.CedentePrestatore_IdentificativiFiscali_IdFiscaleIVA_IdPaese_HEAD.value}</IdPaese>
            <IdCodice>${transaction.CedentePrestatore_IdentificativiFiscali_IdFiscaleIVA_IdCodice_HEAD.value}</IdCodice>
          </IdFiscaleIVA>
          <CodiceFiscale>${transaction.CedentePrestatore_IdentificativiFiscali_CodiceFiscale_HEAD.value}</CodiceFiscale>
        </IdentificativiFiscali>
        <AltriDatiIdentificativi>
          <#if isNotEmpty("")> <!--<Nome>${transaction.CedentePrestatore_AltriDatiIdentificativi_Nome_HEAD.value}</Nome>
          <Cognome>${transaction.CedentePrestatore_AltriDatiIdentificativi_Cognome_HEAD.value}</Cognome>--></#if>
          <Denominazione>${transaction.CedentePrestatore_AltriDatiIdentificativi_Denominazione_HEAD.value}</Denominazione>
          <Sede>
            <Indirizzo>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_Indirizzo_HEAD.value}</Indirizzo>
            <NumeroCivico>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_NumeroCivico_HEAD.value}</NumeroCivico>
            <CAP>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_CAP_HEAD.value}</CAP>
            <Comune>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_Comune_HEAD.value}</Comune>
            <Provincia>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_Provincia_HEAD.value}</CodiceFiscale>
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
        <IdFiscaleIVA>
          <IdPaese>${transaction.CessionarioCommittente_IdentificativiFiscali_IdFiscaleIVA_IdPaese_HEAD.value}</IdPaese>
          <IdCodice>${transaction.CessionarioCommittente_IdentificativiFiscali_IdFiscaleIVA_IdCodice_HEAD.value}</IdCodice>
        </IdFiscaleIVA>
        <CodiceFiscale>${transaction.CessionarioCommittente_IdentificativiFiscali_CodiceFiscale_HEAD.value}</CodiceFiscale>
      </IdentificativiFiscali>
      <AltriDatiIdentificativi>
        <#if transaction.isPersonal=="T">
          <Nome>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Nome_HEAD.value}</Nome>
          <Cognome>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Cognome_HEAD.value}</Cognome>
        <#else>
          <Denominazione>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Denominazione_HEAD.value}</Denominazione>
        </#if>
        <Sede>
          <Indirizzo>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_Indirizzo_HEAD.value}</Indirizzo>
          <NumeroCivico>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_NumeroCivico_HEAD.value}</NumeroCivico>
          <CAP>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_CAP_HEAD.value}</CAP>
          <Comune>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_Comune_HEAD.value}</Comune>
          <Nazione>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_Nazione_HEAD.value}</Nazione>
        </Sede>
      </AltriDatiIdentificativi>
      <DatiFatturaBodyDTE>
        <DatiGenerali>
          <TipoDocumento>${transaction.CessionarioCommittente_DatiFatturaBody_DatiGenerali_TipoDocumento_HEAD.value}</TipoDocumento>
          <Data>${transaction.CessionarioCommittente_DatiFatturaBody_DatiGenerali_Data_HEAD.value}</Data>
          <Numero>${transaction.CessionarioCommittente_DatiFatturaBody_DatiGenerali_Numero_HEAD.value}</Numero>
        </DatiGenerali>
        <#list transaction.lines as line>
        <DatiRiepilogo>
          <ImponibileImporto>${line.CessionarioCommittente_DatiFatturaBody_DatiRiepilogo_ImponibileImporto_LINE.value}</ImponibileImporto>
          <DatiIVA>
            <Imposta>${line.CessionarioCommittente_DatiFatturaBody_DatiRiepilogo_DatiIVA_Imposta_LINE.value}</Imposta>
            <Aliquota>${line.CessionarioCommittente_DatiFatturaBody_DatiRiepilogo_DatiIVA_Aliquota_LINE.value}</Aliquota>
          </DatiIVA>
          <#if isNotEmpty(line.CessionarioCommittente_DatiFatturaBody_DatiRiepilogo_Natura_LINE.value)><Natura>${line.CessionarioCommittente_DatiFatturaBody_DatiRiepilogo_Natura_LINE.value}</Natura></#if>
          <#if isNotEmpty(line.CessionarioCommittente_DatiFatturaBody_DatiRiepilogo_Natura_LINE.value)><EsigibilitaIVA>${line.CessionarioCommittente_DatiFatturaBody_DatiRiepilogo_EsigibilitaIVA_LINE.value}</EsigibilitaIVA></#if>
        </DatiRiepilogo>
    </#list>
      </DatiFatturaBodyDTE>
      </CessionarioCommittenteDTE>
    </#list>
  </DTE>
</#if>
<#if record.cycle == "P2P">
<DTR>
  <#list record.transactions as transaction>
  <#if transaction_index==0>
  <CessionarioCommittenteDTR>
    <IdentificativiFiscali>
      <IdFiscaleIVA>
        <IdPaese>${transaction.CedentePrestatore_IdentificativiFiscali_IdFiscaleIVA_IdPaese_HEAD.value}</IdPaese>
        <IdCodice>${transaction.CedentePrestatore_IdentificativiFiscali_IdFiscaleIVA_IdCodice_HEAD.value}</IdCodice>
      </IdFiscaleIVA>
      <CodiceFiscale>${transaction.CedentePrestatore_IdentificativiFiscali_CodiceFiscale_HEAD.value}</CodiceFiscale>
    </IdentificativiFiscali>
    <AltriDatiIdentificativi>
      <#if isNotEmpty("")> <!--<Nome>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Nome_HEAD.value}</Nome>
      <Cognome>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Cognome_HEAD.value}</Cognome>--></#if>
      <Denominazione>${transaction.CedentePrestatore_AltriDatiIdentificativi_Denominazione_HEAD.value}</Denominazione>
      <Sede>
        <Indirizzo>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_Indirizzo_HEAD.value}</Indirizzo>
        <NumeroCivico>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_NumeroCivico_HEAD.value}</NumeroCivico>
        <CAP>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_CAP_HEAD.value}</CAP>
        <Comune>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_Comune_HEAD.value}</Comune>
        <Provincia>${transaction.CedentePrestatore_AltriDatiIdentificativi_Sede_Provincia_HEAD.value}</CodiceFiscale>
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
      </RappresentanteFiscale>--></#if>
    </AltriDatiIdentificativi>
  </CessionarioCommittenteDTR>
  </#if>
  <CedentePrestatoreDTR>
    <IdentificativiFiscali>
      <IdFiscaleIVA>
        <IdPaese>${transaction.CessionarioCommittente_IdentificativiFiscali_IdFiscaleIVA_IdPaese_HEAD.value}</IdPaese>
        <IdCodice>${transaction.CessionarioCommittente_IdentificativiFiscali_IdFiscaleIVA_IdCodice_HEAD.value}</IdCodice>
      </IdFiscaleIVA>
      <CodiceFiscale>${transaction.CessionarioCommittente_IdentificativiFiscali_CodiceFiscale_HEAD.value}</CodiceFiscale>
    </IdentificativiFiscali>
    <AltriDatiIdentificativi>
      <#if transaction.isPersonal=="T">
        <Nome>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Nome_HEAD.value}</Nome>
        <Cognome>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Cognome_HEAD.value}</Cognome>
      <#else>
        <Denominazione>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Denominazione_HEAD.value}</Denominazione>
      </#if>
      <Sede>
        <Indirizzo>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_Indirizzo_HEAD.value}</Indirizzo>
        <NumeroCivico>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_NumeroCivico_HEAD.value}</NumeroCivico>
        <CAP>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_CAP_HEAD.value}</CAP>
        <Comune>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_Comune_HEAD.value}</Comune>
        <Nazione>${transaction.CessionarioCommittente_AltriDatiIdentificativi_Sede_Nazione_HEAD.value}</Nazione>
      </Sede>
    </AltriDatiIdentificativi>
    <DatiFatturaBodyDTR>
      <DatiGenerali>
        <TipoDocumento>${transaction.CessionarioCommittente_DatiFatturaBody_DatiGenerali_TipoDocumento_HEAD.value}</TipoDocumento>
        <Data>${transaction.CessionarioCommittente_DatiFatturaBody_DatiGenerali_Data_HEAD.value}</Data>
        <Numero>${transaction.CessionarioCommittente_DatiFatturaBody_DatiGenerali_Numero_HEAD.value}</Numero>
        <DataRegistrazione>${transaction.DatiFatturaBodyDTR-DatiGenerali-DataRegistrazione_HEAD}</DataRegistrazione>
      </DatiGenerali>
      <DatiRiepilogo>
        <ImponibileImporto>${line.CessionarioCommittente_DatiFatturaBody_DatiRiepilogo_ImponibileImporto_LINE.value}</ImponibileImporto>
        <DatiIVA>
          <Imposta>${line.CessionarioCommittente_DatiFatturaBody_DatiRiepilogo_DatiIVA_Imposta_LINE.value}</Imposta>
          <Aliquota>${line.CessionarioCommittente_DatiFatturaBody_DatiRiepilogo_DatiIVA_Aliquota_LINE.value}</Aliquota>
        </DatiIVA>
        <#if isNotEmpty(line.CessionarioCommittente_DatiFatturaBody_DatiRiepilogo_Natura_LINE.value)><Natura>${line.CessionarioCommittente_DatiFatturaBody_DatiRiepilogo_Natura_LINE.value}</Natura></#if>
        <#if isNotEmpty(line.CessionarioCommittente_DatiFatturaBody_DatiRiepilogo_Natura_LINE.value)><EsigibilitaIVA>${line.CessionarioCommittente_DatiFatturaBody_DatiRiepilogo_EsigibilitaIVA_LINE.value}</EsigibilitaIVA></#if>
      </DatiRiepilogo>
    </DatiFatturaBodyDTR>
  </CedentePrestatoreDTR>
  </#list>
</DTR>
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

