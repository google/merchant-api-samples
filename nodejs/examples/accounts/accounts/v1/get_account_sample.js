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

// [START merchantapi_get_account]
'use strict';

const fs = require('fs');
const authUtils = require('../../../authentication/authenticate.js');
const {AccountsServiceClient} = require('@google-shopping/accounts').v1;

/**
 * This sample demonstrates how to get a single Merchant Center account.
 */

/**
 * Retrieves the specified Merchant Center account.
 * @param {!object} config - Configuration object containing merchantInfoFile.
 * @param {string} [accountId] - Optional account ID or full resource name. Defaults to config merchantId.
 * @returns {!Promise<!object>} The retrieved Account object.
 */
async function getAccount(config, accountId) {
  // Read merchant_id from the configuration file.
  const merchantInfo = JSON.parse(
    fs.readFileSync(config.merchantInfoFile, 'utf8'),
  );
  const targetAccountId = accountId || String(merchantInfo.merchantId);

  // Get credentials.
  const authClient = await authUtils.getOrGenerateUserCredentials();

  // Create the AccountsServiceClient.
  const accountsClient = new AccountsServiceClient({
    authClient: authClient,
  });

  // Construct the account resource name in the format: `accounts/{account}`
  const name = String(targetAccountId).startsWith('accounts/')
    ? String(targetAccountId)
    : `accounts/${targetAccountId}`;

  const request = {
    name: name,
  };

  try {
    console.log('Sending Get Account request:');
    const [response] = await accountsClient.getAccount(request);
    console.log('Retrieved Account below');
    console.log(response);
    return response;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

/**
 * Main function to call the getAccount method.
 */
async function main() {
  const config = authUtils.getConfig();
  await getAccount(config);
}

if (require.main === module) {
  main();
}

module.exports = {
  getAccount,
};
// [END merchantapi_get_account]
