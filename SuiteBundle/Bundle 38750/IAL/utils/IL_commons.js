/**
 *@NApiVersion 2.0
 *@NModuleScope Public
 */
define(['N/search', 'N/record', 'N/email'], function (search, record, email) {

    function findFolder(folderName, folderParentName) {
        var customFilters = [];
        customFilters.push(["name", "is", folderName])
        customFilters.push("AND");
        customFilters.push(["parent", "anyof", (folderParentName ? folderParentName : "@NONE@")]);
        var folderSearchObj = search.create({
            type: "folder",
            filters: customFilters,
            columns: ['internalid']
        });
        var searchResultCount = folderSearchObj.runPaged().count;
        var folderId;
        if (searchResultCount >= 1) {
            folderSearchObj.run().each(function (result) {
                folderId = result.getValue({
                    name: 'internalid'
                });
                return false;
            });
        } else {
            return null
        }
        return folderId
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
        var folderHierarchy = path.split("/")
        var parentFolder = null;
        folderHierarchy.forEach(function (element) {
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

    /**
     * @param {object} baseSearch - Object of the Saved Search Loaded
     * @param {function name(el, columnResult, labelColums) {}} getResultsFromSavedSearch - Function to get values of the results elements
     */
    function getAllResults(baseSearch, getResultsFromSavedSearch) {
        var searchResults = [],
            start = 0,
            partialResults = null;
        baseSearchObj = baseSearch.run();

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

    function formatted_string(pad, user_str, pad_pos) {
        if (typeof user_str === 'undefined')
            return pad;
        if (pad_pos == 'l') {
            return (pad + user_str).slice(-pad.length);
        } else {
            return (user_str + pad).substring(0, pad.length);
        }
    }

    function CSVtoArray(contents) {
        var delimiter = ",";
        var pattern = new RegExp(("(\\" + delimiter + "|\\r?\\n|\\r|^)(?:\"([^\"]*(?:\"\"[^\"]*)*)\"|([^\"\\" + delimiter + "\\r\\n]*))"), "gi");
        var columnHeadings = [];
        var columnRow = true;
        //Counter for which column the script is on
        var i = 0;
        // Keep looping over the regular expression matches
        // until we can no longer find a match.
        while (arrMatches = pattern.exec(contents)) {
            // Get the delimiter that was found.
            var strMatchedDelimiter = arrMatches[1];
            // Check to see if the given delimiter has a length
            // (is not the start of string) and if it matches
            // field delimiter. If id does not, then we know
            // that this delimiter is a row delimiter.
            if (strMatchedDelimiter.length && (strMatchedDelimiter != delimiter)) {
                //Reset the column count
                i = 0;
                //Next line so it isn't the first row of column headings
                columnRow = false;
            }
            // Now that we have our delimiter out of the way,
            // let's check to see which kind of value we
            // captured (quoted or unquoted).
            if (arrMatches[2]) {
                // We found a quoted value. When we capture
                // this value, unescape any double quotes.
                var strMatchedValue = arrMatches[2].replace(new RegExp("\"\"", "g"), "\"");
            } else {
                var strMatchedValue = arrMatches[3];
            }
            if (columnRow == true) {
                columnHeadings.push(strMatchedValue);
            }
            i++;
        }
        return columnHeadings;
    }

    function roundNumber(params) {
        var number = params.number;
        var decimali = params.decimali || 2;
        var potenza10 = 1;
        for (var i = 0; i < decimali; i++) {
            potenza10 *= 10;
        }
        var numberShifted = Math.round(number * potenza10);
        return numberShifted / potenza10;
    };

    function formatNumber(params) {
        var number = params.number; // numero da formattare
        var sepDecimale = params.sepDecimale || ','; // separatore decimale
        var sepMigliaia = params.sepMigliaia || '.'; // separatore delle migliaia
        var decimali = params.decimali || 2; // numero di cifre decimali
        var bArrotonda = params.bArrotonda || true; // se vale true, il numero viene arrotondato, altrimenti troncato
        if (bArrotonda) {
            number = roundNumber({
                number: number,
                decimali: decimali
            });
        }
        // ----------------------------
        number = '' + safeParseFloat(number);
        // ----------------------------
        var saParti = number.split('.');
        // ----------------------------
        var parteDecimale = '';
        if (saParti.length > 1) {
            parteDecimale = saParti[1];
        }
        for (var i = 0; i < decimali; i++) {
            parteDecimale += '0';
        }
        parteDecimale = parteDecimale.substr(0, decimali);
        if (parteDecimale.length > 0) {
            parteDecimale = sepDecimale + parteDecimale;
        }
        // ----------------------------
        var parteIntera = saParti[0];
        if (sepMigliaia != '') {
            var regexp = /(\d+)(\d{3})/;
            while (regexp.test(parteIntera)) {
                parteIntera = parteIntera.replace(regexp, '$1' + sepMigliaia + '$2');
            }
        }
        // ----------------------------
        return parteIntera + parteDecimale;
    };

    var safeParseFloat = function (numberString) {
        if (numberString == null ||
            typeof (numberString) == 'undefined') {
            numberString = '';
        }
        var b1stParamIsArray = (typeof numberString == 'object');
        var saStrings = numberString;
        var numbers = new Array();
        if (!b1stParamIsArray) {
            saStrings = new Array('' + saStrings);
        }
        for (var i = 0; i < saStrings.length; i++) {
            var nFloat = parseFloat('' + saStrings[i], 10);
            if (isNaN(nFloat))
                nFloat = 0;
            numbers.push(nFloat);
        }
        if (!b1stParamIsArray) {
            return numbers[0];
        }
        return numbers;
    };

    var getNameWithoutHierarchy = function(itemName) {
        var itemNameMatched = itemName.match(/: [^:]+$/g);
        var itemNameWithoutHierarchy = itemNameMatched ? (itemNameMatched[0]).replace(': ', '') : itemName;
        return itemNameWithoutHierarchy;
    };

    return {
        findFolder: findFolder,
        createFolder: createFolder,
        getAllResults: getAllResults,
        formatted_string: formatted_string,
        CSVtoArray: CSVtoArray,
        generateFolderFromPath: generateFolderFromPath,
        roundNumber: roundNumber,
        formatNumber: formatNumber,
        getNameWithoutHierarchy: getNameWithoutHierarchy
    }
});