<?php

require_once 'config.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer-master/src/Exception.php';
require 'PHPMailer-master/src/PHPMailer.php';
require 'PHPMailer-master/src/SMTP.php';

header('Content-Type: application/json');

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    date_default_timezone_set('Asia/Kolkata');

    $data = json_decode(file_get_contents("php://input"), true);

    $name = $data['name'] ?? '';
    $email = $data['email'] ?? '';
    $phone = $data['phone'] ?? '';
    $company = $data['company_name'] ?? '';
    $message = $data['message'] ?? '';

    $date = date('D, d M Y H:i:s a');

    $mail = new PHPMailer(true);

    try {

        $mail->isSMTP();
        $mail->Host = SMTP_HOST;
        $mail->SMTPAuth = SMTP_AUTH;
        $mail->Username = SMTP_USERNAME;
        $mail->Password = SMTP_PASSWORD;
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = SMTP_PORT;

        $mail->setFrom(SMTP_FROM_EMAIL, SMTP_FROM_NAME);
        $mail->addAddress(SMTP_TO_EMAIL);
        $mail->addBcc(SMTP_BCC_EMAIL, SMTP_BCC_NAME);
        //$mail->addAddress('mikewo7197@bigonla.com');
        //$mail->addAddress('support@bdminfotech.com', 'Enquiry From Website - Ramdas Power Innovations');

        $mail->isHTML(true);
        $mail->Subject = "Enquiry From Website - Ramdas Power Innovations";

        $mail->Body = "
        <html>
        <body>
        <table border='1' cellpadding='8' style='width:100%;color:#000'>
        <tr><td style='background:#f1f1f1'>Name:</td><td>$name</td></tr>
        <tr><td style='background:#f1f1f1'>Email:</td><td>$email</td></tr>
        <tr><td style='background:#f1f1f1'>Phone:</td><td>$phone</td></tr>
        <tr><td style='background:#f1f1f1'>Company:</td><td>$company</td></tr>
        <tr><td style='background:#f1f1f1'>Message:</td><td>$message</td></tr>
        <tr><td style='background:#f1f1f1'>Date & Time:</td><td>$date</td></tr>
        </table>
        </body>
        </html>";

        $mail->send();

        echo json_encode(["status" => "success"]);
    } catch (Exception $e) {

        echo json_encode([
            "status" => "error",
            "message" => $mail->ErrorInfo
        ]);
    }
}
