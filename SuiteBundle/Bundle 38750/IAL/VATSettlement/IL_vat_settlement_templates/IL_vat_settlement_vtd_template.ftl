<?xml version="1.0"?><!DOCTYPE pdf PUBLIC "-//big.faceless.org//report" "report-1.1.dtd">
<pdf>	
<head> 
    <#setting locale="it_IT">
    <!--
    scriptid = CUSTTMPL_IL_VTD_VAT_TELEMATIC_DECLARATION
	<#setting number_format="#,##0.00; groupingSeparator=. decimalSeparator=,"> -->
	<link name="NotoSans" type="font" subtype="truetype" src="${nsfont.NotoSans_Regular}" src-bold="${nsfont.NotoSans_Bold}" src-italic="${nsfont.NotoSans_Italic}" src-bolditalic="${nsfont.NotoSans_BoldItalic}" bytes="2" />
	<#if .locale == "zh_CN">
		<link name="NotoSansCJKsc" type="font" subtype="opentype" src="${nsfont.NotoSansCJKsc_Regular}" src-bold="${nsfont.NotoSansCJKsc_Bold}" bytes="2" />
	<#elseif .locale == "zh_TW">
		<link name="NotoSansCJKtc" type="font" subtype="opentype" src="${nsfont.NotoSansCJKtc_Regular}" src-bold="${nsfont.NotoSansCJKtc_Bold}" bytes="2" />
	<#elseif .locale == "ja_JP">
		<link name="NotoSansCJKjp" type="font" subtype="opentype" src="${nsfont.NotoSansCJKjp_Regular}" src-bold="${nsfont.NotoSansCJKjp_Bold}" bytes="2" />
	<#elseif .locale == "ko_KR">
		<link name="NotoSansCJKkr" type="font" subtype="opentype" src="${nsfont.NotoSansCJKkr_Regular}" src-bold="${nsfont.NotoSansCJKkr_Bold}" bytes="2" />
	<#elseif .locale == "th_TH">
		<link name="NotoSansThai" type="font" subtype="opentype" src="${nsfont.NotoSansThai_Regular}" src-bold="${nsfont.NotoSansThai_Bold}" bytes="2" />
	</#if>
    <style type="text/css">* {
		<#if .locale == "zh_CN">
			font-family: NotoSans, NotoSansCJKsc, sans-serif;
		<#elseif .locale == "zh_TW">
			font-family: NotoSans, NotoSansCJKtc, sans-serif;
		<#elseif .locale == "ja_JP">
			font-family: NotoSans, NotoSansCJKjp, sans-serif;
		<#elseif .locale == "ko_KR">
			font-family: NotoSans, NotoSansCJKkr, sans-serif;
		<#elseif .locale == "th_TH">
			font-family: NotoSans, NotoSansThai, sans-serif;
		<#else>
			font-family: NotoSans, sans-serif;
		</#if>
		}

		a {
			text-decoration: none !important;
			color:#000000;
			font-style:normal;
            font-size:8pt;
            letter-spacing: 2px;
			font-family:monospace;
		}
</style>
</head>
<body padding="0 0 0 0" size="Letter">
    <table>
        <tr>
            <td>
                <img  style="z-index:-1" width="8.5in" height="11.00in" src="https://tstdrv1191966.app.netsuite.com/core/media/media.nl?id=44571013&amp;c=TSTDRV1191966&amp;h=a0a2525a1f3da76e660a"/>
                <!-- CodiceFiscale -->
                <p style="position:absolute;top:0.73in;left:3.73in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;">
                    ${(record.Fornitura.Comunicazione.Frontespizio.CodiceFiscale!"")?j_string}
                </p>
                <!-- AnnoImposta -->
                <p style="position:absolute;top:1.84in;left:2.50in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;">
                    ${(record.Fornitura.Comunicazione.Frontespizio.AnnoImposta!"")?j_string}
                </p>
                <!-- PartitaIVA -->
                <p style="position:absolute;top:2.33in;left:3.03in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;">
                    ${(record.Fornitura.Comunicazione.Frontespizio.PartitaIVA!"")?j_string}
                </p>
                <!-- PartitaIVAControllante -->
                <p style="position:absolute;top:2.65in;left:3.03in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;">
                    ${(record.Fornitura.Comunicazione.Frontespizio.PartitaIVAControllante!"")?j_string}
                </p>
                <!-- UltimoMese -->
                <p style="position:absolute;top:2.65in;left:6.23in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;">
                    ${(record.Fornitura.Comunicazione.Frontespizio.UltimoMese!"")?j_string?left_pad(2,"0")}
                </p>
                <!-- LiquidazioneGruppo -->
                <p style="position:absolute;top:2.65in;left:7.88in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;">
                    ${(record.Fornitura.Comunicazione.Frontespizio.LiquidazioneGruppo!"")?j_string?replace("0","&nbsp;")?replace("1","X")}
                </p>
                <!-- CFDichiarante -->
                <p style="position:absolute;top:3.10in;left:2.75in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;">
                    ${(record.Fornitura.Comunicazione.Frontespizio.CFDichiarante!"")?j_string}
                </p>
                <!-- CodiceCaricaDichiarante -->
                <p style="position:absolute;top:3.10in;left:7.88in;z-index:4;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                    ${(record.Fornitura.Comunicazione.Frontespizio.CodiceCaricaDichiarante!"")?j_string}
                </p>
                <!-- CodiceFiscaleSocieta -->
                <p style="position:absolute;top:3.42in;left:2.75in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;">
                    ${(record.Fornitura.Comunicazione.Frontespizio.CodiceFiscaleSocieta!"")?j_string}
                </p>
                <!-- FirmaDichiarazione  NON ESISTE-->
                <p style="position:absolute;top:3.42in;left:2.75in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;"></p>
                <!-- CFIntermediario -->
                <p style="position:absolute;top:4.22in;left:3.14in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;">
                    ${(record.Fornitura.Comunicazione.Frontespizio.CFIntermediario!"")?j_string}
                </p>
                <!-- ImpegnoPresentazione -->
                <p style="position:absolute;top:4.55in;left:2.89in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;">
                    ${(record.Fornitura.Comunicazione.Frontespizio.ImpegnoPresentazione!"")?j_string}
                </p>
                <!-- DataImpegno format <iv:DataImpegno>31032019</iv:DataImpegno> -->
                <#if record.Fornitura.Comunicazione.Frontespizio.DataImpegno?has_content>
                    <p style="position:absolute;top:5.15in;left:2.58in;z-index:4;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                        ${record.Fornitura.Comunicazione.Frontespizio.DataImpegno?substring(0, 2)}
                    </p>
                    <p style="position:absolute;top:5.15in;left:2.90in;z-index:4;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                        ${record.Fornitura.Comunicazione.Frontespizio.DataImpegno?substring(2, 4)}
                    </p>
                    <p style="position:absolute;top:5.15in;left:3.24in;z-index:4;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                        ${record.Fornitura.Comunicazione.Frontespizio.DataImpegno?substring(4, 8)}
                    </p>
                </#if>
            </td>
        </tr>
    </table>
</body>

<#list record.Fornitura.Comunicazione.DatiContabili.Modulo as modulo>
    <body padding="0 0 0 0" size="Letter">
        <table>
            <tr>
                <td>
                    <img  style="z-index:-1" width="8.5in" height="11.00in" src="https://tstdrv1191966.app.netsuite.com/core/media/media.nl?id=44571014&amp;c=TSTDRV1191966&amp;h=b1c73a5ad00f8f6cf8e2"/>
                    <!-- CodiceFiscale -->
                    <p style="position:absolute;top:0.73in;left:3.73in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;">
                        ${(record.Fornitura.Comunicazione.Frontespizio.CodiceFiscale!"")?j_string}
                    </p>
                    <!-- NumeroModulo -->
                    <p style="position:absolute;top:1.40in;left:6.60in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;">
                        ${modulo?counter?string.number?left_pad(2,"0")}
                    </p>
                    <!-- Mese -->
                    <p style="position:absolute;top:2.02in;left:2.23in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;">
                        ${(modulo.Mese!"")?j_string?left_pad(2,"0")}
                    </p>
                    <!-- Trimestre -->
                    <p style="position:absolute;top:2.02in;left:3.48in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;">
                        ${(modulo.Trimestre!"")?j_string}
                    </p>
                    <!-- Subfornitura -->
                    <p style="position:absolute;top:2.02in;left:4.60in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;">
                        ${(modulo.Subfornitura!"")?j_string?j_string?replace("0","&nbsp;")?replace("1","X")}
                    </p>
                    <!-- EventiEccezionali -->
                    <p style="position:absolute;top:2.02in;left:6.12in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;">
                        ${(modulo.EventiEccezionali!"")?j_string}
                    </p>
                    <!-- OperazioniStraordinarie -->
                    <p style="position:absolute;top:2.02in;left:7.89in;z-index:4;color:#000000;font-style:normal;font-weight:bold;letter-spacing: 10px;font-size:11pt;font-family:monospace;"></p>

                    <!-- VP2 TotaleOperazioniAttive -->
                    <#if modulo.TotaleOperazioniAttive?has_content && modulo.TotaleOperazioniAttive != "0,00">
                        <p style="position:absolute;top:2.36in;left:4.73in;z-index:5;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                            ${(modulo.TotaleOperazioniAttive!"")?j_string?left_pad(13,"*")?replace("*","&nbsp;")}
                        </p>
                    </#if>
                    <!-- VP3 TotaleOperazioniPassive -->
                    <#if modulo.TotaleOperazioniPassive?has_content && modulo.TotaleOperazioniPassive != "0,00">
                        <p style="position:absolute;top:2.67in;left:6.79in;z-index:5;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                            ${(modulo.TotaleOperazioniPassive!"")?j_string?left_pad(13,"*")?replace("*","&nbsp;")}
                        </p>
                    </#if>
                    <!-- VP4 IvaEsigibile -->
                    <#if modulo.IvaEsigibile?has_content && modulo.IvaEsigibile != "0,00">
                        <p style="position:absolute;top:2.98in;left:4.73in;z-index:5;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                            ${(modulo.IvaEsigibile!"")?j_string?left_pad(13,"*")?replace("*","&nbsp;")}
                        </p>
                    </#if>
                    <!-- VP5 IvaDetratta -->
                    <#if modulo.IvaDetratta?has_content && modulo.IvaDetratta != "0,00">
                        <p style="position:absolute;top:3.30in;left:6.79in;z-index:5;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                            ${(modulo.IvaDetratta!"")?j_string?left_pad(13,"*")?replace("*","&nbsp;")}
                        </p>                 
                    </#if>
                    <!-- VP6 IvaDovuta -->
                    <#if modulo.IvaDovuta?has_content && modulo.IvaDovuta != "0,00">
                        <p style="position:absolute;top:3.62in;left:4.73in;z-index:5;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                            ${(modulo.IvaDovuta!"")?j_string?left_pad(13,"*")?replace("*","&nbsp;")}
                        </p>
                    </#if>
                    <!-- VP6 IvaCredito -->
                    <#if modulo.IvaCredito?has_content && modulo.IvaCredito != "0,00">
                        <p style="position:absolute;top:3.62in;left:6.79in;z-index:5;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                            ${(modulo.IvaCredito!"")?j_string?left_pad(13,"*")?replace("*","&nbsp;")}
                        </p>
                    </#if>
                    <!-- VP7 DebitoPrecedente -->
                    <#if modulo.DebitoPrecedente?has_content && modulo.DebitoPrecedente != "0,00">
                        <p style="position:absolute;top:3.92in;left:4.73in;z-index:5;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                            ${(modulo.DebitoPrecedente!"")?j_string?left_pad(13,"*")?replace("*","&nbsp;")}
                        </p>
                    </#if>
                    <!-- VP8 CreditoPeriodoPrecedente -->
                    <#if modulo.CreditoPeriodoPrecedente?has_content && modulo.CreditoPeriodoPrecedente != "0,00">
                        <p style="position:absolute;top:4.24in;left:6.79in;z-index:5;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                            ${(modulo.CreditoPeriodoPrecedente!"")?j_string?left_pad(13,"*")?replace("*","&nbsp;")}
                        </p>
                    </#if>
                    <!-- VP9 CreditoAnnoPrecedente -->
                    <#if modulo.CreditoAnnoPrecedente?has_content && modulo.CreditoAnnoPrecedente != "0,00">
                        <p style="position:absolute;top:4.55in;left:6.79in;z-index:5;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                            ${(modulo.CreditoAnnoPrecedente!"")?j_string?left_pad(13,"*")?replace("*","&nbsp;")}
                        </p>
                    </#if>
                    <!-- VP10 VersamentiAutoUE -->
                    <#if modulo.VersamentiAutoUE?has_content && modulo.VersamentiAutoUE != "0,00">
                        <p style="position:absolute;top:4.88in;left:6.79in;z-index:5;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                            ${(modulo.VersamentiAutoUE!"")?j_string?left_pad(13,"*")?replace("*","&nbsp;")}
                        </p>
                    </#if>
                    <!-- VP11 CreditiImposta -->
                    <#if modulo.CreditiImposta?has_content && modulo.CreditiImposta != "0,00">
                        <p style="position:absolute;top:5.19in;left:6.79in;z-index:5;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                            ${(modulo.CreditiImposta!"")?j_string?left_pad(13,"*")?replace("*","&nbsp;")}
                        </p>
                    </#if>
                    <!-- VP12 InteressiDovuti -->
                    <#if modulo.InteressiDovuti?has_content && modulo.InteressiDovuti != "0,00">
                        <p style="position:absolute;top:5.50in;left:4.73in;z-index:5;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                            ${(modulo.InteressiDovuti!"")?j_string?left_pad(13,"*")?replace("*","&nbsp;")}
                        </p>
                    </#if>
                    <!-- VP13 Metodo -->
                    <p style="position:absolute;top:5.81in;left:5.82in;z-index:5;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                        ${(modulo.Metodo!"")?j_string}
                    </p>
                    <!-- VP13 Acconto -->
                    <#if modulo.Acconto?has_content && modulo.Acconto != "0,00">
                        <p style="position:absolute;top:5.81in;left:6.79in;z-index:5;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                            ${(modulo.Acconto!"")?j_string?left_pad(13,"*")?replace("*","&nbsp;")}
                        </p>
                    </#if>
                    <!-- VP14 ImportoDaVersare -->
                    <#if modulo.ImportoDaVersare?has_content && modulo.ImportoDaVersare != "0,00">
                        <p style="position:absolute;top:6.13in;left:4.73in;z-index:5;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                            ${(modulo.ImportoDaVersare!"")?j_string?left_pad(13,"*")?replace("*","&nbsp;")}
                        </p>
                    </#if>
                    <!-- VP14 ImportoACredito -->
                    <#if modulo.ImportoACredito?has_content && modulo.ImportoACredito != "0,00">
                        <p style="position:absolute;top:6.13in;left:6.79in;z-index:5;color:#000000;font-style:normal;font-weight:bold;font-size:11pt;font-family:monospace;">
                            ${(modulo.ImportoACredito!"")?j_string?left_pad(13,"*")?replace("*","&nbsp;")}
                        </p>
                    </#if>
                  
                </td>
            </tr>
        </table>
    </body>
</#list>
</pdf>