// Copyright 2025 Google LLC
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     https://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

// [START merchantapi_list_account_issues]
'use strict';

const fs = require('fs');
const authUtils = require('../../../authentication/authenticate.js');
const {AccountIssueServiceClient} = require('@google-shopping/accounts').v1;

/**
 * This sample demonstrates how to list all the account issues of an account.
 */

/**
 * Lists all the account issues for a given Merchant Center account.
 * @param {!object} config - Configuration object containing merchantInfoFile.
 * @returns {!Promise<!Array<!object>>} Array of AccountIssue objects.
 */
async function listAccountIssues(config) {
  // Read merchant_id from the configuration file.
  const merchantInfo = JSON.parse(
    fs.readFileSync(config.merchantInfoFile, 'utf8'),
  );
  const merchantId = merchantInfo.merchantId;

  // Get credentials.
  const authClient = await authUtils.getOrGenerateUserCredentials();

  // Create the AccountIssueServiceClient.
  const accountIssueClient = new AccountIssueServiceClient({
    authClient: authClient,
  });

  // Construct the parent resource name in the format: `accounts/{account}`
  const parent = `accounts/${merchantId}`;

  const request = {
    parent: parent,
  };

  try {
    console.log('Sending list account issues request:');
    const iterable = accountIssueClient.listAccountIssuesAsync(request);
    const issues = [];
    let count = 0;
    for await (const accountIssue of iterable) {
      console.log(accountIssue);
      issues.push(accountIssue);
      count++;
    }
    console.log(`The following count of elements were returned: ${count}`);
    return issues;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

/**
 * Main function to call the listAccountIssues method.
 */
async function main() {
  const config = authUtils.getConfig();
  await listAccountIssues(config);
}

if (require.main === module) {
  main();
}

module.exports = {
  listAccountIssues,
};
// [END merchantapi_list_account_issues]
