<?php
/**
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

require_once __DIR__ . '/../../../vendor/autoload.php';
require_once __DIR__ . '/../../Authentication/Authentication.php';
require_once __DIR__ . '/../../Authentication/Config.php';
// [START merchantapi_delete_product_input]
use Google\ApiCore\ApiException;
use Google\Auth\CredentialsLoader;
use Google\Shopping\Merchant\Products\V1\Client\ProductInputsServiceClient;
use Google\Shopping\Merchant\Products\V1\DeleteProductInputRequest;
use Google\Shopping\Merchant\Products\V1\ProductInputName;

/**
 * This class demonstrates how to delete a productinput for a given Merchant Center
 * account.
 */

class DeleteProductInput
{
    /**
     * Deletes a product input from your Merchant Center account.
     *
     * @param array  $config
     *      The configuration data used for authentication and getting the
     *      acccount ID.
     * @param string $productId
     *      The product input ID to delete, in the format
     *      `contentLanguage~feedLabel~offerId`.
     * @param string $dataSourceId
     *      The ID of the primary or supplemental product data source that owns
     *      the product.
     *
     * @return void
     * @throws ApiException
     */
    public static function deleteProductInputSample(
        array $config,
        string $productId,
        string $dataSourceId
    ): void {
        // Obtains OAuth token based on the user's configuration.
        $credentials = Authentication::useServiceAccountOrTokenFile();

        // Creates service settings using the credentials retrieved above.
        $options = ['credentials' => $credentials];

        $productInputsServiceClient = new ProductInputsServiceClient($options);

        // Builds the productInput resource name.
        // Format: accounts/{account}/productInputs/{productInput}
        $name = ProductInputsServiceClient::productInputName(
            $config['accountId'],
            $productId
        );

        // Builds the dataSource resource name.
        // Format: accounts/{account}/dataSources/{datasource}
        $dataSource = sprintf(
            'accounts/%s/dataSources/%s',
            $config['accountId'],
            $dataSourceId
        );

        // Calls the API and catches and prints any network failures/errors.
        try {
            $request = new DeleteProductInputRequest(
                [
                    'name' => $name,
                    'data_source' => $dataSource
                ]
            );

            echo "Sending deleteProductInput request\n";
            $productInputsServiceClient->deleteProductInput($request);
            echo "Delete successful, note that it may take a few minutes for the "
            . "delete to update in the system. If you make a products.get or "
            . "products.list request before a few  minutes have passed, the old "
            . "product data may be returned.\n";
        } catch (ApiException $e) {
            echo "An error has occurred: \n";
            echo $e->getMessage() . "\n";
            throw $e;
        }
    }

    /**
     * Helper to execute the sample.
     *
     * @return void
     */
    public function callSample(): void
    {
        $config = Config::generateConfig();

        // ENSURE you fill in the product and datasource ID for the sample to work.
        // An ID assigned to a product by Google:
        // In the format `contentLanguage~feedLabel~offerId`
        $productId = 'INSERT_PRODUCT_ID_HERE';
        $dataSourceId = 'INSERT_DATASOURCE_ID_HERE';

        self::deleteProductInputSample($config, $productId, $dataSourceId);
    }
}

// Run the script.
if (realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === __FILE__) {
    $sample = new DeleteProductInput();
    $sample->callSample();
}
// [END merchantapi_delete_product_input]