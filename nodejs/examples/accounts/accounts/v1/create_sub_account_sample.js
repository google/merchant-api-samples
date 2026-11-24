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

// [START merchantapi_create_sub_account]
'use strict';

const fs = require('fs');
const authUtils = require('../../../authentication/authenticate.js');
const {AccountsServiceClient} = require('@google-shopping/accounts').v1;

/**
 * This sample demonstrates how to create a sub-account under an advanced account.
 */

/**
 * Helper to get the parent string for Account resources.
 * @param {string} accountId - The advanced account ID.
 * @returns {string} The parent resource name in the format `accounts/{account_id}`.
 */
function getParent(accountId) {
  return `accounts/${accountId}`;
}

/**
 * Creates a sub-account under an advanced account.
 * @param {!object} config - Configuration object containing merchantInfoFile.
 * @returns {!Promise<!object>} The created sub-account.
 */
async function createSubAccount(config) {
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

  // Create parent/provider to identify the advanced account into which to insert the subaccount.
  const parent = getParent(merchantId);

  const request = {
    account: {
      accountName: 'Demo Business',
      adultContent: false,
      timeZone: {
        id: 'America/New_York',
      },
      languageCode: 'en-US',
    },
    service: [
      {
        provider: parent,
        accountAggregation: {},
      },
    ],
  };

  try {
    console.log('Sending Create SubAccount request');
    const [response] = await accountsClient.createAndConfigureAccount(request);
    console.log('Inserted Account Name below');
    // Format: `accounts/{account}`
    console.log(response.name);
    return response;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

/**
 * Main function to call the createSubAccount method.
 */
async function main() {
  const config = authUtils.getConfig();
  await createSubAccount(config);
}

if (require.main === module) {
  main();
}

module.exports = {
  createSubAccount,
};
// [END merchantapi_create_sub_account]
