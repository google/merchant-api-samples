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

// [START merchantapi_update_businessinfo]
'use strict';

const fs = require('fs');
const authUtils = require('../../../authentication/authenticate.js');
const {BusinessInfoServiceClient} = require('@google-shopping/accounts').v1;

/**
 * This sample demonstrates how to update a BusinessInfo to a new address.
 */

/**
 * Updates a BusinessInfo resource to a new address.
 * @param {!object} config - Configuration object containing merchantInfoFile.
 * @param {string} [accountId] - Optional account ID or full resource name. Defaults to config merchantId.
 * @returns {!Promise<!object>} The updated BusinessInfo object.
 */
async function updateBusinessInfo(config, accountId) {
  // Read merchant_id from the configuration file.
  const merchantInfo = JSON.parse(
    fs.readFileSync(config.merchantInfoFile, 'utf8'),
  );
  const targetAccountId = accountId || String(merchantInfo.merchantId);
  const cleanAccountId = String(targetAccountId).startsWith('accounts/')
    ? String(targetAccountId).split('/')[1]
    : String(targetAccountId);

  // Get credentials.
  const authClient = await authUtils.getOrGenerateUserCredentials();

  // Create the BusinessInfoServiceClient.
  const businessInfoClient = new BusinessInfoServiceClient({
    authClient: authClient,
  });

  // Construct the BusinessInfo resource name in the format:
  // `accounts/{account}/businessInfo`
  const name = `accounts/${cleanAccountId}/businessInfo`;

  // Create a BusinessInfo with the updated fields.
  // Note that you cannot update the RegionCode or the Phone of the business.
  const businessInfo = {
    name: name,
    address: {
      regionCode: 'AR',
      languageCode: 'en',
      postalCode: 'C1107',
      addressLines: [
        'Av. Alicia Moreau de Justo 350, Cdad. Autónoma de Buenos Aires, Argentina',
      ],
    },
  };

  const fieldMask = {
    paths: ['address'],
  };

  const request = {
    businessInfo: businessInfo,
    updateMask: fieldMask,
  };

  try {
    console.log('Sending Update BusinessInfo request');
    const [response] = await businessInfoClient.updateBusinessInfo(request);
    console.log('Updated BusinessInfo Name below');
    console.log(response.name);
    return response;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

/**
 * Main function to call the updateBusinessInfo method.
 */
async function main() {
  const config = authUtils.getConfig();
  await updateBusinessInfo(config);
}

if (require.main === module) {
  main();
}

module.exports = {
  updateBusinessInfo,
};
// [END merchantapi_update_businessinfo]
