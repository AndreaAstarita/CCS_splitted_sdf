/**
 *@NApiVersion 2.0
 *@NScriptType Suitelet
 */
define(['N/task'], function (task) {

    function onRequest(context) {
        var response = context.response;
        var request = context.request;
        var payload = JSON.parse(request.body);
        var scheduledScript = task.create({
            taskType: task.TaskType.SCHEDULED_SCRIPT
        });
        scheduledScript.scriptId = 'customscript_il_bigd_generate_async_task';
        scheduledScript.deploymentId = 'customdeploy_il_bigd_generate_async_task';
        scheduledScript.params = {
            'custscript_il_bigd_launch_param_invoker': payload,
            'custscript_il_bigd_launch_file_invoker': ''
        };
        scheduledScript.submit();
        response.setHeader({
            name: 'Content-Type',
            value: 'application/json'
        });
        response.write(JSON.stringify({
            taskId: scheduledScript
        }));
    }

    return {
        onRequest: onRequest
    }
});