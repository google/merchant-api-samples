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

// [START merchantapi_create_primary_product_data_source]
'use strict';

const fs = require('fs');
const authUtils = require('../../authentication/authenticate.js');
const {DataSourcesServiceClient} = require('@google-shopping/datasources').v1;
const {protos: datasourcesProtos} = require('@google-shopping/datasources');

const DataSource =
  datasourcesProtos.google.shopping.merchant.datasources.v1.DataSource;
const PrimaryProductDataSource =
  datasourcesProtos.google.shopping.merchant.datasources.v1
    .PrimaryProductDataSource;
const DestinationEnum =
  datasourcesProtos.google.shopping.type.Destination.DestinationEnum;

/**
 * This sample demonstrates how to create a primary product datasource for the
 * "en" and "GB" `feedLabel` and `contentLanguage` combination.
 */

/**
 * Helper to get the parent string for DataSource resources.
 * @param {string} accountId - The merchant account ID.
 * @returns {string} The parent resource name in the format `accounts/{account_id}`.
 */
function getParent(accountId) {
  return `accounts/${accountId}`;
}

/**
 * Creates a new primary product data source.
 * @param {!object} config - Configuration object containing merchantInfoFile.
 * @param {string=} displayName - The display name for the new data source.
 * @param {string=} contentLanguage - The two-letter ISO 639-1 language code.
 * @param {string=} feedLabel - The feed label for the data source.
 * @returns {!Promise<!object>} The created DataSource.
 */
async function createDataSource(
  config,
  displayName = 'British Primary Product Data',
  contentLanguage = 'en',
  feedLabel = 'GB',
) {
  // Read merchant_id from the configuration file.
  const merchantInfo = JSON.parse(
    fs.readFileSync(config.merchantInfoFile, 'utf8'),
  );
  const merchantId = merchantInfo.merchantId;

  // Get credentials.
  const authClient = await authUtils.getOrGenerateUserCredentials();

  // Create the DataSourcesServiceClient.
  const dataSourcesClient = new DataSourcesServiceClient({
    authClient: authClient,
  });

  // Construct the parent resource name.
  const parent = getParent(merchantId);

  // Define the primary product data source specific settings.
  const primaryProductDataSource = PrimaryProductDataSource.fromObject({
    countries: ['GB'],
    contentLanguage: contentLanguage,
    feedLabel: feedLabel,
    // The destinations do not necessarily have to be explicitly listed in
    // which case the default enabled destinations will be used.
    destinations: [
      {
        destination: DestinationEnum.FREE_LISTINGS,
        state: PrimaryProductDataSource.Destination.State.ENABLED,
      },
      {
        destination: DestinationEnum.SHOPPING_ADS,
        state: PrimaryProductDataSource.Destination.State.DISABLED,
      },
    ],
  });

  // Create the DataSource object.
  const dataSource = DataSource.fromObject({
    displayName: displayName,
    primaryProductDataSource: primaryProductDataSource,
  });

  // Prepare the request message to create the data source.
  const request = {
    parent: parent,
    dataSource: dataSource,
  };

  try {
    console.log('Sending Create PrimaryProduct DataSource request');
    const [response] = await dataSourcesClient.createDataSource(request);
    console.log('Created DataSource below');
    console.log(response);
    return response;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

/**
 * Main function to call the create data source method.
 */
async function main() {
  const config = authUtils.getConfig();
  const displayName = 'British Primary Product Data';
  await createDataSource(config, displayName);
}

if (require.main === module) {
  main();
}

module.exports = {
  createDataSource,
};
// [END merchantapi_create_primary_product_data_source]
