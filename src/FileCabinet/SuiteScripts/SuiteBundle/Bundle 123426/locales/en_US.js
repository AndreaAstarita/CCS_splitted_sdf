/**
 * Copyright © 2016, 2018, Oracle and/or its affiliates. All rights reserved. 
 */

var Tax = Tax || {};
Tax.Locales = Tax.Locales || {};

Tax.Locales.en_US = Tax.Locales.en_US || {
	language: 'en',
	countryCode: 'US',
	locale: [this.language, this.countryCode].join('_'),
	bundle_install: {
		email: {
			subject: 'Missing Prerequisites for Supplementary Tax Calculation',
			body: ['<html><style>body{font: 12px Verdana,Arial,Helvetica,sans-serif;}</style>',
				'<body>The <b>Supplementary Tax Calculation SuiteApp (ID 123426)</b> requires the <b>International Tax Reports SuiteApp (ID 43003)</b>',
				' and the <b>Custom GL Lines</b> feature. <br>Make sure that both prerequisites are currently available or enabled on your account.',
				'<br><br>To enable the Custom GL Lines Feature:<br>1. Go to Setup > Company > Enable Features.',
				'<br>2. On the SuiteCloud subtab, check the Custom GL Lines box under SuiteGL.<br>3. Click Save.',
				'<br><br>For information on installing the International Tax Reports SuiteApp, ',
				'see <a href="/app/help/helpcenter.nl?fid=section_N2051712.html">Installing and Setting Up International Tax Reports.</a></p></body></html>'].join('')
		},
		error: {
		    suitetax_enabled: [
	            'You cannot install the Supplementary Tax Calculation SuiteApp if the SuiteTax feature is enabled in your NetSuite account.',
	            'The Supplementary Tax Calculation SuiteApp is not compatible with the SuiteTax feature.'
	        ].join(' ')
		}
	},
	prompt_payment_discount : {
		email : {
			ss_confirmation : {
				subject : "Tax on Prompt Payment Discount posting successful",
				full_subject : "Tax on Prompt Payment Discount posting for Payment #{PAYMENTNUMBER} successful",
				body : "Posting of tax on prompt payment discount for the following transaction/s was successful:",
				invoice : "Invoice",
				bill : "Bill"
			},
			item_warning : {
				subject : "Mandatory Field Missing for {ITEMNAME}",
				body : "The Prompt Payment Discount Item record requires mandatory fields to be completed. To complete the mandatory fields, click the link below to edit the item record:",
			}
		},
		settings_suitelet : {
			header : "Calculate Tax on Prompt Payment Discounts",
			term_discount_warning : "Include Tax for Term Discounts preference is not enabled. Please visit <a href='/app/setup/acctsetup.nl'>Setup > Accounting > Set Up Accounting (Accounting Preferences)</a> to enable the preference.",
			expand_accountlist_warning : "Expand Account Lists is not enabled. Please visit <a href='/app/setup/acctsetup.nl'>Setup > Accounting > Set Up Accounting (Accounting Preferences)</a> to enable the preference.",
			sublist_label : "Settings",
			nexus_label : "Nexus",
			sales_label : "Sales",
			purchase_label : "Purchase",
			save_label : "Save",
			reset_label : "Reset",
		}
	}
};
