/**
 * Copyright 2016 NetSuite Inc. User may not copy, modify, distribute, or re-bundle or otherwise make available this code.
 */

var validator = new Tax.Validator.STCBundleInstall();

function beforeInstall(toVersion)
{
    validator.checkBeforeInstall();
    validator.postProcess();
}
 
function beforeUpdate(fromversion, toversion)
{
    validator.checkBeforeUpdate();
    validator.postProcess();
}