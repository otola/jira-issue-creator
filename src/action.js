const core = require('@actions/core')
const fs = require('node:fs/promises');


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