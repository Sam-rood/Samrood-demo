<?php
$to = "yourname@email.com"; // 👈 your email
$name = $_POST['name'];
$email = $_POST['email'];
$phone = $_POST['phone'];
$subject = $_POST['subject'];
$message = $_POST['message'];

$headers = "From: $email";

$fullMessage = "
Name: $name
Email: $email
Phone: $phone

Message:
$message
";

mail($to, $subject, $fullMessage, $headers);

echo "Message sent successfully!";
?>
