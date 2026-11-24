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

// [START merchantapi_list_subaccounts]
'use strict';

const fs = require('fs');
const authUtils = require('../../../authentication/authenticate.js');
const {AccountsServiceClient} = require('@google-shopping/accounts').v1;

/**
 * This sample demonstrates how to list all the sub-accounts of an advanced account.
 */

/**
 * Lists all sub-accounts for a given advanced account.
 * @param {!object} config - Configuration object containing merchantInfoFile.
 * @returns {!Promise<!Array<!object>>} Array of sub-accounts.
 */
async function listSubAccounts(config) {
  // Read merchant_id from the configuration file.
  const merchantInfo = JSON.parse(
    fs.readFileSync(config.merchantInfoFile, 'utf8'),
  );
  const merchantId = merchantInfo.merchantId;

  // Get credentials.
  const authClient = await authUtils.getOrGenerateUserCredentials();

  // Create the AccountsServiceClient.
  const accountsClient = new AccountsServiceClient({
    authClient: authClient,
  });

  // Construct the provider resource name in the format: `accounts/{accountId}`
  const provider = `accounts/${merchantId}`;

  const request = {
    provider: provider,
  };

  try {
    console.log('Sending list subaccounts request:');
    const iterable = accountsClient.listSubAccountsAsync(request);
    const subAccounts = [];
    let count = 0;
    for await (const account of iterable) {
      console.log(account);
      subAccounts.push(account);
      count++;
    }
    console.log(`The following count of elements were returned: ${count}`);
    return subAccounts;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

/**
 * Main function to call the listSubAccounts method.
 */
async function main() {
  const config = authUtils.getConfig();
  await listSubAccounts(config);
}

if (require.main === module) {
  main();
}

module.exports = {
  listSubAccounts,
};
// [END merchantapi_list_subaccounts]
