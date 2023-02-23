/**
 *@NApiVersion 2.0
 *@NScriptType Suitelet
 */
define(['N/render', 'N/file'], function(render, file) {

    function onRequest(context) {
        var xml_id = context.request.parameters.xml_id;
        var xmlContent = file.load(xml_id).getContents();
        log.debug({
            title: 'stripping namespaces',
            details: xmlContent.replace(/\s*xmlns\s*(:[^=]+){0,1}="[^"]*"/g,'').replace(/(<\/*)[^:\s>]*:/g,'$1')
        })
        var xmlTemplateFile = file.load('./IL_vat_settlement_templates/IL_vat_settlement_vtd_template.ftl');
        var renderer = render.create();
        renderer.templateContent = xmlTemplateFile.getContents();
        renderer.addCustomDataSource({
            alias: 'record',
            format: render.DataSource.XML_STRING,
            data: xmlContent.replace(/\s*xmlns\s*(:[^=]+){0,1}="[^"]*"/g,'').replace(/(<\/*)[^:\s>]*:/g,'$1')
        });   
        context.response.renderPdf({xmlString:renderer.renderAsString()});
    }

    return {
        onRequest: onRequest
    }
});
