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

// [START merchantapi_list_quota]
'use strict';

const fs = require('fs');
const authUtils = require('../../authentication/authenticate.js');
const {QuotaServiceClient} = require('@google-shopping/quota').v1;

/**
 * This sample demonstrates how to list all the quota groups of an account.
 */

/**
 * Lists all the quota groups for a given Merchant Center account.
 * @param {!object} config - Configuration object containing merchantInfoFile.
 * @returns {!Promise<!Array<!object>>} Array of QuotaGroup objects.
 */
async function listQuotas(config) {
  // Read merchant_id from the configuration file.
  const merchantInfo = JSON.parse(
    fs.readFileSync(config.merchantInfoFile, 'utf8'),
  );
  const merchantId = merchantInfo.merchantId;

  // Get credentials.
  const authClient = await authUtils.getOrGenerateUserCredentials();

  // Create the QuotaServiceClient.
  const quotaClient = new QuotaServiceClient({
    authClient: authClient,
  });

  // Construct the parent resource name in the format: `accounts/{account}`
  const parent = `accounts/${merchantId}`;

  const request = {
    parent: parent,
  };

  try {
    console.log('Sending list quotas request:');
    const iterable = quotaClient.listQuotaGroupsAsync(request);
    const quotas = [];
    let count = 0;
    for await (const quotaGroup of iterable) {
      console.log(quotaGroup);
      quotas.push(quotaGroup);
      count++;
    }
    console.log(`The following count of quotas were returned: ${count}`);
    return quotas;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

/**
 * Main function to call the listQuotas method.
 */
async function main() {
  const config = authUtils.getConfig();
  await listQuotas(config);
}

if (require.main === module) {
  main();
}

module.exports = {
  listQuotas,
};
// [END merchantapi_list_quota]
