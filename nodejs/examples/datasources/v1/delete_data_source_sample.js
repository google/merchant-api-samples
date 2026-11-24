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

// [START merchantapi_delete_data_source]
'use strict';

const fs = require('fs');
const authUtils = require('../../authentication/authenticate.js');
const {DataSourcesServiceClient} = require('@google-shopping/datasources').v1;

/**
 * This sample demonstrates how to delete a specific datasource for a given
 * Merchant Center account.
 */

/**
 * Deletes a specific data source for a given Merchant Center account.
 * @param {!object} config - Configuration object containing merchantId.
 * @param {string} dataSourceId - The ID or full resource name of the data source to delete.
 */
async function deleteDataSource(config, dataSourceId) {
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

  // Construct the data source resource name in the format:
  // `accounts/{account}/dataSources/{datasource}`
  const name = dataSourceId.startsWith('accounts/')
    ? dataSourceId
    : `accounts/${merchantId}/dataSources/${dataSourceId}`;

  const request = {
    name: name,
  };

  try {
    console.log('Sending Delete DataSource request');
    await dataSourcesClient.deleteDataSource(request);
    console.log('Delete successful.');
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

/**
 * Main function to call the delete data source method.
 */
async function main() {
  const config = authUtils.getConfig();
  // Replace with the actual dataSourceId you want to delete.
  const dataSourceId = '1111111111';
  await deleteDataSource(config, dataSourceId);
}

if (require.main === module) {
  main();
}

module.exports = {
  deleteDataSource,
};
// [END merchantapi_delete_data_source]
