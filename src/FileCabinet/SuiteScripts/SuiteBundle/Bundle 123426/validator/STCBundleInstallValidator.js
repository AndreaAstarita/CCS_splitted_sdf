/**
 * Copyright © 2016, 2018, Oracle and/or its affiliates. All rights reserved. 
 */

var Tax = Tax || {};
Tax.Validator = Tax.Validator || {};

Tax.Validator.STCBundleInstall = function STCBundleInstallValidator() {
    Tax.Validator.GenericBundleInstall.call(this);
    var context = nlapiGetContext();
    var user = context.getUser();
    var ResMgr = new ResourceMgr(nlapiGetContext().getPreference('LANGUAGE'));
    var defaultEmailText = {subject: "Missing Prerequisites for Supplementary Tax Calculation",
                            body: ['<html><style>body{font: 12px Verdana,Arial,Helvetica,sans-serif;}</style>',
                                '<body>The <b>Supplementary Tax Calculation SuiteApp (ID 123426)</b> requires the <b>International Tax Reports SuiteApp (ID 43003)</b>',
                                ' and the <b>Custom GL Lines</b> feature. <br>Make sure that both prerequisites are currently available or enabled on your account.',
                                '<br><br>To enable the Custom GL Lines Feature:<br>1. Go to Setup > Company > Enable Features.',
                                '<br>2. On the SuiteCloud subtab, check the Custom GL Lines box under SuiteGL.<br>3. Click Save.',
                                '<br><br>For information on installing the International Tax Reports SuiteApp, ',
                                'see <a href="/app/help/helpcenter.nl?fid=section_N2051712.html">Installing and Setting Up International Tax Reports.</a></p></body></html>'].join(''),
                            error: [
                                        'You cannot install the Supplementary Tax Calculation SuiteApp if the SuiteTax feature is enabled in your NetSuite account.',
                                        'The Supplementary Tax Calculation SuiteApp is not compatible with the SuiteTax feature.'
                                    ].join(' ')};
    var translatedEmailText = {subject: ResMgr.GetString("BUNDLE_INSTALL_EMAIL_SUBJECT"),
                               body: ResMgr.GetString("BUNDLE_INSTALL_EMAIL_BODY"),
                               error: ResMgr.GetString("BUNDLE_INSTALL_EMAIL_ERROR_SUITETAX_ENABLED")};
    this.emailParams = {
        author: user,
        recipient: user,
        subject: translatedEmailText.subject=="{BUNDLE_INSTALL_EMAIL_SUBJECT}"?defaultEmailText.subject:translatedEmailText.subject,
        body: translatedEmailText.body=="{BUNDLE_INSTALL_EMAIL_BODY}"?defaultEmailText.body:translatedEmailText.body
    };
    this.suitetax_enabled_error = translatedEmailText.error=="{BUNDLE_INSTALL_EMAIL_ERROR_SUITETAX_ENABLED}"?defaultEmailText.error:translatedEmailText.error;
};

Tax.Validator.STCBundleInstall.prototype = Object.create(Tax.Validator.GenericBundleInstall.prototype);

Tax.Validator.STCBundleInstall.prototype.defaultChecking = function defaultChecking() {
    Tax.Validator.GenericBundleInstall.prototype.defaultChecking.call(this);
    this.canProceed = this.checkFeatureEnabled('CUSTOMGLLINES') &&
                      this.itrExists();
    this.shouldSendEmail = true;
};

Tax.Validator.STCBundleInstall.prototype.enabledFeaturesChecking = function enabledFeaturesChecking() {
    var result = true;

    if (this.checkFeatureEnabled('TAX_OVERHAULING')) {
        this.errorMessage = this.suitetax_enabled_error;
        this.canProceed = false;
        this.shouldSendEmail = false;
        this.shouldThrowError = true;
        result = this.canProceed;
    }

    return result;
};

Tax.Validator.STCBundleInstall.prototype.checkBeforeInstall = function checkBeforeInstall() {
    Tax.Validator.GenericBundleInstall.prototype.checkBeforeInstall.call(this);
    var proceedWithInstallation = this.enabledFeaturesChecking();

    if (proceedWithInstallation) {
        this.defaultChecking();
    }
};

Tax.Validator.STCBundleInstall.prototype.checkBeforeUpdate = function checkBeforeUpdate() {
    Tax.Validator.GenericBundleInstall.prototype.checkBeforeUpdate.call(this);
    var proceedWithInstallation = this.enabledFeaturesChecking();

    if (proceedWithInstallation) {
        this.defaultChecking();
    }
};