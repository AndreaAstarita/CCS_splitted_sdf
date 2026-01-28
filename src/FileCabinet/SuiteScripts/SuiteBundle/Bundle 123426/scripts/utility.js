/**
 * Copyright 2016 NetSuite Inc.  User may not copy, modify, distribute, or re-bundle or otherwise make available this code.
 */

/**
 * Finds a class in a given namespace and returns an instance of that class.
 * @param {Object} parent - The topmost namespace.
 * @param {String} name - The full reference to the class, e.g. 'VAT.EU.DataCollector'.
 * @param {Object} params - Optional parameter object to be passed to the class's constructor.
 * @returns {Object} - An instance of the class.
 */
function findClass(parent, name, params) {
    if (!name) {
        throw nlapiCreateError('MISSING_REQ_PARAM', 'A class name is required.');
    }

    if (!parent) {
        throw nlapiCreateError('MISSING_REQ_PARAM', 'A parent object is required.');
    }

    try {
        var path = name.split('.');
        var Class = parent;

        for (var i = 1; i < path.length; i++) {
            Class = Class[path[i]];
        }
    } catch(e) {
        throw nlapiCreateError('CLASS_NOT_FOUND', 'Cannot find the class "' + name + '".');
    }

    return new Class(params);
}