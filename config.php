<?php

define('ROOT_PATH', realpath(dirname(__FILE__)));
// Dynamic Base URL Detection
if (isset($_SERVER['HTTP_HOST'])) {
    $protocol = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on') ? 'https' : 'http';
    
    $root_dir = str_replace('\\', '/', dirname(__FILE__));
    $doc_root = str_replace('\\', '/', $_SERVER['DOCUMENT_ROOT']);
    
    $relative_path = '';
    if (strpos($root_dir, $doc_root) === 0) {
        $relative_path = substr($root_dir, strlen($doc_root));
    }
    $relative_path = trim($relative_path, '/');
    
    $base_url = $protocol . '://' . $_SERVER['HTTP_HOST'] . '/' . ($relative_path ? $relative_path . '/' : '');
    define('BASE_URL', $base_url);
} else {
    define('BASE_URL', 'https://ramdaspower.com/');
}

// SMTP Configurations (Keep this secure in production)
define('SMTP_HOST', 'smtp.gmail.com');
define('SMTP_PORT', 587);
define('SMTP_AUTH', true);
define('SMTP_USERNAME', 'info@ramdaspower.com');
define('SMTP_PASSWORD', 'vgtfmeiicmfcaxyo'); // Google App Password
define('SMTP_FROM_EMAIL', 'info@ramdaspower.com');
define('SMTP_FROM_NAME', 'Enquiry From Website - Ramdas Power Innovations');
define('SMTP_TO_EMAIL', 'info@ramdaspower.com');
define('SMTP_BCC_EMAIL', 'enquiry.bdminfotech@gmail.com');
define('SMTP_BCC_NAME', 'Enquiry From Website - Ramdas Power Innovations');

// API Configurations
if (isset($_SERVER['HTTP_HOST']) && ($_SERVER['HTTP_HOST'] === 'localhost' || $_SERVER['HTTP_HOST'] === '127.0.0.1' || strpos($_SERVER['HTTP_HOST'], '192.168.') !== false)) {
    define('API_URL', 'http://localhost:5000/api');
} else {
    // Production API URL
    define('API_URL', 'https://ramdaspower.com/api');
}

/**
 * Fetch data from the Node.js Express backend API
 * @param string $endpoint The API endpoint (e.g. '/cms/about')
 * @return array|null The decoded JSON response, or null on failure
 */
function fetchFromAPI($endpoint) {
    $url = API_URL . $endpoint;
    
    // Try using cURL
    if (function_exists('curl_init')) {
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_TIMEOUT, 3); // 3 seconds timeout
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            'Accept: application/json'
        ]);
        $response = curl_exec($ch);
        $http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        
        if ($response !== false && $http_code === 200) {
            $data = json_decode($response, true);
            if (json_last_error() === JSON_ERROR_NONE) {
                return $data;
            }
        }
    }
    
    // Fallback to file_get_contents
    $opts = [
        "http" => [
            "method" => "GET",
            "header" => "Accept: application/json\r\n",
            "timeout" => 3
        ]
    ];
    $context = stream_context_create($opts);
    $response = @file_get_contents($url, false, $context);
    if ($response !== false) {
        $data = json_decode($response, true);
        if (json_last_error() === JSON_ERROR_NONE) {
            return $data;
        }
    }
    
    return null;
}

