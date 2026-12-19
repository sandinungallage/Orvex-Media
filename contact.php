<?php
/**
 * ORVEX Media - Contact form handler
 * Receives the website form and emails it to supportorvex@gmail.com
 */

// Only accept real form submissions
if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !isset($_POST['submit'])) {
	header('Location: contact.html');
	exit;
}

// Remove tags and line breaks (prevents email header injection)
function clean_line($value) {
	$value = strip_tags($value);
	$value = str_replace(array("\r", "\n", "%0a", "%0d"), ' ', $value);
	return trim($value);
}

$name    = clean_line(isset($_POST['name']) ? $_POST['name'] : '');
$email   = trim(isset($_POST['email']) ? $_POST['email'] : '');
$subject = clean_line(isset($_POST['subject']) ? $_POST['subject'] : '');
$message = trim(strip_tags(isset($_POST['message']) ? $_POST['message'] : ''));

// Basic validation
if ($name === '' || $subject === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
	header('Location: contact.html?error=1');
	exit;
}

// Where the messages are delivered
$to = 'supportorvex@gmail.com';

// TODO: change this to an email address on YOUR website's domain (for example noreply@orvexmedia.com).
// Many hosts will not deliver mail unless the "From" address belongs to your own domain.
$from_address = 'noreply@yourdomain.com';

$mail_subject = '[ORVEX Media Website] ' . $subject;
$mail_subject = '=?UTF-8?B?' . base64_encode($mail_subject) . '?=';

$body  = "New message from the ORVEX Media website\n";
$body .= "----------------------------------------\n";
$body .= "Name:    $name\n";
$body .= "Email:   $email\n";
$body .= "Subject: $subject\n\n";
$body .= "Message:\n$message\n";

$headers  = "From: ORVEX Media Website <$from_address>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

if (mail($to, $mail_subject, $body, $headers)) {
	header('Location: thank-you.html');
} else {
	header('Location: contact.html?error=1');
}
exit;
