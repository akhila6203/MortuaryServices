<?php

declare(strict_types=1);

// Prevent PHP warnings from breaking JSON responses
error_reporting(E_ALL);
ini_set("display_errors", "0");
ini_set("log_errors", "1");

header("Content-Type: application/json; charset=UTF-8");
header("X-Content-Type-Options: nosniff");

// Start output buffering
ob_start();

// Handle fatal PHP errors
register_shutdown_function(function () {
    $error = error_get_last();

    if (
        $error &&
        in_array($error["type"], [
            E_ERROR,
            E_PARSE,
            E_CORE_ERROR,
            E_COMPILE_ERROR
        ], true)
    ) {
        error_log(
            "MortuaryServices PHP Fatal Error: " .
            $error["message"] .
            " in " . $error["file"] .
            " on line " . $error["line"]
        );

        if (!headers_sent()) {
            ob_clean();
            http_response_code(500);

            echo json_encode([
                "success" => false,
                "message" => "Server error. Please try again later."
            ]);
        }
    }
});

// JSON response helper
function sendResponse(
    bool $success,
    string $message,
    int $statusCode = 200
): void {
    http_response_code($statusCode);

    echo json_encode([
        "success" => $success,
        "message" => $message
    ]);

    exit;
}

// Allow only POST requests
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    sendResponse(
        false,
        "Method not allowed.",
        405
    );
}

// Receive JSON data from React
$rawData = file_get_contents("php://input");
$data = json_decode($rawData, true);

// Validate JSON
if (!is_array($data)) {
    sendResponse(
        false,
        "Invalid form data.",
        400
    );
}

// Clean normal text inputs
function cleanInput(?string $value): string
{
    $value = trim((string) $value);
    $value = strip_tags($value);

    return preg_replace(
        '/[\x00-\x1F\x7F]/u',
        '',
        $value
    ) ?? "";
}

// Clean message while preserving line breaks
function cleanMessage(?string $value): string
{
    $value = trim((string) $value);
    $value = strip_tags($value);

    return preg_replace(
        "/\r\n|\r|\n/",
        PHP_EOL,
        $value
    ) ?? "";
}

// Get form values
$name = cleanInput($data["name"] ?? "");
$phone = cleanInput($data["phone"] ?? "");
$service = cleanInput($data["service"] ?? "");
$message = cleanMessage($data["message"] ?? "");

// Required field validation
if (
    $name === "" ||
    $phone === "" ||
    $service === ""
) {
    sendResponse(
        false,
        "Please fill in all required fields.",
        400
    );
}

// Validate name
if (
    strlen($name) < 2 ||
    strlen($name) > 100
) {
    sendResponse(
        false,
        "Please enter a valid name.",
        400
    );
}

// Validate phone
$phoneDigits = preg_replace("/\D/", "", $phone);

if (
    strlen($phone) > 20 ||
    !preg_match('/^[0-9+\s()\-]+$/', $phone) ||
    strlen((string) $phoneDigits) < 10 ||
    strlen((string) $phoneDigits) > 15
) {
    sendResponse(
        false,
        "Please enter a valid phone number.",
        400
    );
}

// Validate service and message
if (
    strlen($service) > 150 ||
    strlen($message) > 3000
) {
    sendResponse(
        false,
        "Please check your form details.",
        400
    );
}

// ------------------------------------
// EMAIL CONFIGURATION
// ------------------------------------

// Admin email: all enquiries will be sent here
$to = "rajesh.maniraj666@gmail.com";

// Use an actual email account created
// under your website domain in cPanel
$fromEmail = "no-reply@mortuaryservices.in";

$websiteName = "MortuaryServices";

$subject = "New Contact Form Enquiry - MortuaryServices";

// ------------------------------------
// EMAIL BODY
// ------------------------------------

$body =
    "New enquiry received from MortuaryServices website\n\n" .
    "------------------------------------------\n" .
    "CUSTOMER DETAILS\n" .
    "------------------------------------------\n\n" .
    "Name: " . $name . "\n" .
    "Phone: " . $phone . "\n" .
    "Service Needed: " . $service . "\n\n" .
    "Message:\n" . $message . "\n\n" .
    "------------------------------------------\n" .
    "Submitted Date: " . date("d M Y, h:i A") . "\n" .
    "Website: " . ($_SERVER["HTTP_HOST"] ?? "MortuaryServices") . "\n";

// ------------------------------------
// EMAIL HEADERS
// ------------------------------------

$headers = [];

$headers[] = "MIME-Version: 1.0";
$headers[] = "Content-Type: text/plain; charset=UTF-8";
$headers[] = "From: " . $websiteName . " <" . $fromEmail . ">";
$headers[] = "Reply-To: " . $to;
$headers[] = "X-Mailer: PHP/" . phpversion();

// ------------------------------------
// SEND EMAIL USING PHP MAIL()
// ------------------------------------

try {

    $mailSent = mail(
        $to,
        $subject,
        $body,
        implode("\r\n", $headers)
    );

} catch (Throwable $error) {

    error_log(
        "MortuaryServices mail exception: " .
        $error->getMessage()
    );

    sendResponse(
        false,
        "Email sending failed. Please try again later.",
        500
    );
}

// ------------------------------------
// CHECK EMAIL RESULT
// ------------------------------------

if (!$mailSent) {

    error_log(
        "MortuaryServices mail() returned false. " .
        "Customer: " . $name .
        ", Phone: " . $phone
    );

    sendResponse(
        false,
        "Email could not be sent. Please try again later.",
        500
    );
}

// ------------------------------------
// SUCCESS RESPONSE
// ------------------------------------

sendResponse(
    true,
    "Your enquiry has been submitted successfully.",
    200
);

