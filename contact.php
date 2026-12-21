<?php
// Little Sprouts Elementary — Contact / Admission Enquiry Form Handler
// Update $to with your school's real email address before deploying.
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['submit'])) {
    $name = trim(strip_tags($_POST['name'] ?? ''));
    $email = trim(filter_var($_POST['email'] ?? '', FILTER_SANITIZE_EMAIL));
    $phone = trim(strip_tags($_POST['phone'] ?? ''));
    $grade = trim(strip_tags($_POST['grade'] ?? ''));
    $subject = trim(strip_tags($_POST['subject'] ?? 'Admission Enquiry'));
    $message = trim(strip_tags($_POST['message'] ?? ''));

    // Prevent header injection by stripping CR/LF from header values
    $subject = str_replace(["\r", "\n"], ' ', $subject);

    if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $message === '') {
        header('Location: contact.html?error=invalid');
        exit;
    }

    $to = 'gdlllkkfg@123.com'; // Meta Minds school email
    $headers = [
        'From: Meta Minds Website <no-reply@metamindsschool.local>',
        'Reply-To: ' . $email,
        'Content-Type: text/plain; charset=UTF-8',
    ];

    $body = "New School Enquiry\n"
        . "------------------\n"
        . "Parent Name: $name\n"
        . "Email: $email\n"
        . "Phone: $phone\n"
        . "Class Applying For: $grade\n"
        . "Subject: $subject\n\n"
        . "Message:\n$message\n";

    if (mail($to, '[Meta Minds] ' . $subject, $body, implode("\r\n", $headers))) {
        header('Location: thank-you.html');
        exit;
    }

    header('Location: contact.html?error=send');
    exit;
}

header('Location: contact.html');
exit;
?>
