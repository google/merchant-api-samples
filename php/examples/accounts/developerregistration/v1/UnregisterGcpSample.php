<?php
/**
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
// [START merchantapi_unregister_gcp]
require_once __DIR__ . '/../../../../vendor/autoload.php';
require_once __DIR__ . '/../../../Authentication/Authentication.php';
require_once __DIR__ . '/../../../Authentication/Config.php';

use Google\ApiCore\ApiException;
use Google\Shopping\Merchant\Accounts\V1\Client\DeveloperRegistrationServiceClient;
use Google\Shopping\Merchant\Accounts\V1\UnregisterGcpRequest;

/**
 * This class demonstrates how to unregister the GCP project used to call the
 * Merchant API from a developer account.
 */
class UnregisterGcpSample
{
    /**
     * A helper function to create the name string for the
     * DeveloperRegistration.
     *
     * @param string $accountId The merchant account ID.
     * @return string The name, which has the format:
     *     `accounts/{account}/developerRegistration`
     */
    private static function getName(string $accountId): string
    {
        return sprintf("accounts/%s/developerRegistration", $accountId);
    }

    /**
     * Unregisters the GCP project from the developer account.
     *
     * @param array $config The configuration data for authentication and account ID.
     * @throws ApiException
     */
    public static function unregisterGcpSample(array $config): void
    {
        // Obtains OAuth credentials from the configuration file.
        $credentials = Authentication::useServiceAccountOrTokenFile();

        // Creates a configuration object for the client.
        $options = ['credentials' => $credentials];

        // Creates the DeveloperRegistrationServiceClient.
        $developerRegistrationServiceClient = new DeveloperRegistrationServiceClient($options);

        // Creates the name of the developer registration to identify it.
        $name = self::getName($config['accountId']);

        // Calls the API and handles any network failures.
        try {
            // Creates a request to unregister the GCP project.
            $request = new UnregisterGcpRequest([
                'name' => $name
            ]);

            printf("Sending UnregisterGcp request:%s", PHP_EOL);
            $developerRegistrationServiceClient->unregisterGcp($request);
            print "Successfully unregistered GCP project for account {$config['accountId']}.\n";
        } catch (ApiException $e) {
            printf("An error occurred: %s%s", $e->getMessage(), PHP_EOL);
            throw $e;
        }
    }

    /**
     * Helper to execute the sample.
     */
    public function callSample(): void
    {
        $config = Config::generateConfig();
        self::unregisterGcpSample($config);
    }
}

// Executes the sample.
if (realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === __FILE__) {
    $sample = new UnregisterGcpSample();
    $sample->callSample();
}
// [END merchantapi_unregister_gcp]
