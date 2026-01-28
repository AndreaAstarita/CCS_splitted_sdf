/**
 * Copyright 2016 NetSuite Inc. User may not copy, modify, distribute, or re-bundle or otherwise make available this code.
 */

var Tax = Tax || {};

Tax.Translator = function Translator(language) {
	this.language = language;
	this.dictionary = this.learnLanguage(this.language);
};

Tax.Translator.prototype.translate = function translate(key, params) {
	var translated = this.findKey(key) || '';
	if (!translated) {
		nlapiLogExecution('ERROR', 'Missing translation for key', key);
		return translated;
	}
	return (typeof params === 'object') ? injectParams(translated, params) : translated;

	function injectParams(string, params) {
		for (var p in params) {
			string = string.replace(new RegExp('{'+ p +'}', 'g'), params[p]);
		}
		return string;
	}
};

Tax.Translator.prototype.learnLanguage = function learnLanguage(language) {
	for (var locale in Tax.Locales) {
		if (locale.indexOf(language) > -1) {
			this.language = Tax.Locales[locale].language;
			return Tax.Locales[locale];
		}
	}
	this.language = Tax.Locales.en_US.language;
	return Tax.Locales.en_US;
};

Tax.Translator.prototype.findKey = function findKey(key, dictionary) {
	dictionary = dictionary || this.learnLanguage(this.language);
	var keys = key.split('.');
	var currentKey = keys[0];

	if (dictionary.hasOwnProperty(currentKey)) {
		keys.shift(); //remove first el
		return this.findKey(keys.join('.'), dictionary[currentKey]);
	} else {
		return (typeof dictionary !== 'object') ? dictionary : '';
	}
};