/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ 984:
/***/ ((module) => {

module.exports = eval("require")("@actions/core");


/***/ }),

/***/ 455:
/***/ ((module) => {

"use strict";
module.exports = require("node:fs/promises");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __nccwpck_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		var threw = true;
/******/ 		try {
/******/ 			__webpack_modules__[moduleId](module, module.exports, __nccwpck_require__);
/******/ 			threw = false;
/******/ 		} finally {
/******/ 			if(threw) delete __webpack_module_cache__[moduleId];
/******/ 		}
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat */
/******/ 	
/******/ 	if (typeof __nccwpck_require__ !== 'undefined') __nccwpck_require__.ab = __dirname + "/";
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
const core = __nccwpck_require__(984)
const fs = __nccwpck_require__(455);


async function jiraRequest(jsonObjectBody) {
    const orgId = core.getInput('org-domain')
    const jiraToken = core.getInput('jira-token')
    const jiraApiUrl = `https://${orgId}.atlassian.net/rest/api/3/issue`
    const jiraReqHeaders = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Basic ${jiraToken}`
    }

    const jiraResponse = await fetch(jiraApiUrl, {
        method: 'POST',
        headers: jiraReqHeaders,
        body: JSON.stringify(jsonObjectBody)
    })
    if (!jiraResponse.ok) {
        throw new Error(`Failed to create ticket: ${jiraResponse.status}`);
    }
    const responseBody = await jiraResponse.json()
    console.log(`Ticket creation successful.\nTicket ID: ${responseBody.key}`)
    core.setOutput('ticket-id', responseBody.key)
}

async function readFile(fileLocation) {
    const data = await fs.readFile(fileLocation, { encoding: 'utf8' });
    return data
}

async function entryPoint() {
    try {
        const useFile = core.getInput('use-json-file').toLowerCase() === 'true'
        const useFileLocation = core.getInput('json-file-location')
        const requestBlock = core.getInput('json-request-block')

        if (useFile && useFileLocation !== '') {
            const data = await readFile(useFileLocation)
            const jsonObject = JSON.parse(data)
            await jiraRequest(jsonObject)
        } else if (requestBlock !== '') {
            const jsonReqBodyEncoded = core.getInput('json-request-block')
            const decodedString = Buffer.from(jsonReqBodyEncoded, 'base64').toString('utf8')
            const jsonObject = JSON.parse(decodedString)
            await jiraRequest(jsonObject)
        } else {
            core.setFailed("ERROR: Please either use the json-request-block input or the user-json-file and json-file-location inputs.")
        }
    }
    catch (err) {
        core.setFailed(err)
    }
}

entryPoint()
module.exports = __webpack_exports__;
/******/ })()
;