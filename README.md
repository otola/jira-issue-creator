# jira-ticket-creator 

This action creates a jira issue. You will need to provide the request body in JSON format. The request format should contain all mandatory fields which are specific to your organisation. This can be provided either via a base64 encoded input or via a JSON file that is accessible by the action.

#

### ✨ Usage

#### This example provides the json request body data via json-request-block input. The provided data needs to be encoded in base64. This can be echieved by using the following command on macOS/Linux: echo 'jsonInput' jq -c . | base64
```yaml
name: Example Workflow 1
on:
  push:
    branches:
     - main
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: otola/jira-issue-creator@v1.0.0
        with:
            org-domain: myExampleOrg
            jira-token: ${{ secrets.JIRA_TOKEN }}
            json-request-block: SGVsbG8sIHdvcmxkIQo=
```

#### This example provides the json request body data via by referencing a specific JSON file, in this example, the file named requests.json contains the payload body.
```yaml
name: Example Workflow 2
on:
  push:
    branches:
     - main
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: otola/jira-issue-creator@v1.0.0
        with:
            org-domain: myExampleOrg
            use-json-file: true
            json-file-location: ./requests.json
```

***

### ✨ Inputs and Outputs


#### Inputs
| Name | Description | Required | Default |
| :--- | :--- | :--- | :--- |
| `json-request-block` | The request body payload that will be sent to Jira. Must be encoded in base64. | `false` | `None` |
| `org-domain` | Your Jira organisation domain. | `true` | `None` |
| `jira-token` | A Jira token with permissions to be able to create issues. | `true` | `None` |
| `use-json-file` | Whether the action should the json request block from a file, use the value true if intending to do so.  | `false` | `false` |
| `json-file-location` | The location of the json file. use-json-file MUST be set to true if a json file location is being specified. | `false` | `None` |

#### Outputs
| Name | Description |
| :--- | :--- |
| `ticket-id` | The jira ticket id which was been created with the format being orgId-12345. |

***
