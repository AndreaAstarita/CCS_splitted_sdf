/* eslint-disable no-restricted-syntax */
/**
 *@NApiVersion 2.0
 *@NModuleScope public
 */
 define([
    'N/record',
    'N/search',
    'N/https',
    'N/error',
    'N/log'
], function(record, search, https, error, log) {
    function loadBaseSavedSearch(savedSearchId) {
        log.debug('loadBaseSavedSearch - savedSearchId', savedSearchId);
        var searchLoaded = search.load({
            id: savedSearchId
        });
        return searchLoaded;
    }

    /**
     * @param {object} baseSearch - Object of the Saved Search Loaded
     * @param {function name(el, columnResult, labelColums) {}} getResultsFromSavedSearch - Function to get values of the results elements
     */
    function getAllResults(baseSearch, getResultsFromSavedSearch) {
        var searchResults = [];
        var start = 0;
        var partialResults = null;
        var baseSearchObj = baseSearch.run();
        var labelColums = {};
        function getLabelAndIndexValue(element, index) {
            labelColums[element.label.trim()] = index;
        }
        var columnResult = baseSearchObj.columns;
        columnResult.forEach(getLabelAndIndexValue);
        do {
            partialResults = baseSearchObj.getRange({
                start: start,
                end: start + 1000
            });
            if (partialResults) {
                for (var i in partialResults) {
                    searchResults.push(getResultsFromSavedSearch(partialResults[i], columnResult, labelColums));
                }
            }
            start += 1000;
        } while (partialResults && partialResults.length >= 1000);
        return searchResults;
    }

    function getResultsFromSavedSearch(el, columnResult, labelColums) {
        var objSS = {};
        var singleColumnKeyArray = Object.keys(labelColums);
        singleColumnKeyArray.forEach(function(singleColumnKey) {
            objSS[singleColumnKey.replace('_TEXT', '')] = singleColumnKey.indexOf('_TEXT') !== -1
                ? el.getText(columnResult[labelColums[singleColumnKey]])
                : el.getValue(columnResult[labelColums[singleColumnKey]]);
            if (objSS[singleColumnKey.replace('_TEXT', '')] === '- None -') {
                objSS[singleColumnKey.replace('_TEXT', '')] = '';
            }
        });
        return objSS;
    }

    function findFolder(folderName, folderParentName) {
        var customFilters = [];
        customFilters.push(['name', 'is', folderName]);
        customFilters.push('AND');
        customFilters.push(['parent', 'anyof', (folderParentName || '@NONE@')]);
        var folderSearchObj = search.create({
            type: 'folder',
            filters: customFilters,
            columns: ['internalid']
        });
        var searchResultCount = folderSearchObj.runPaged().count;
        var folderId;
        if (searchResultCount >= 1) {
            folderSearchObj.run().each(function(result) {
                folderId = result.getValue({
                    name: 'internalid'
                });
                return false;
            });
        } else {
            return null;
        }
        return folderId;
    }

    function createFolder(nameFolder, folderParentId) {
        var folderRecord = record.create({
            type: record.Type.FOLDER,
            isDynamic: true
        });
        folderRecord.setValue({
            fieldId: 'name',
            value: nameFolder
        });
        if (folderParentId) {
            folderRecord.setValue({
                fieldId: 'parent',
                value: folderParentId
            });
        }
        var folderId = folderRecord.save({
            enableSourcing: true,
            ignoreMandatoryFields: true
        });
        return folderId;
    }

    function generateFolderFromPath(path) {
        var folderHierarchy = path.split('/');
        var parentFolder = null;
        folderHierarchy.forEach(function(element) {
            if (element) {
                var folder = findFolder(element, parentFolder);
                if (!folder) {
                    parentFolder = createFolder(element, parentFolder);
                } else {
                    parentFolder = folder;
                }
            }
        });

        return parentFolder;
    }

    return {
        getAllResults: getAllResults,
        loadBaseSavedSearch: loadBaseSavedSearch,
        getResultsFromSavedSearch: getResultsFromSavedSearch,
        generateFolderFromPath: generateFolderFromPath
    };
});
