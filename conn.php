<?php
$name     = isset($_POST['name'])     ? trim($_POST['name'])     : '';
$phone    = isset($_POST['Phone'])    ? trim($_POST['Phone'])    : ''; // Fix case
$email    = isset($_POST['email'])    ? trim($_POST['email'])    : '';
$password = isset($_POST['password']) ? trim($_POST['password']) : '';

if ($name === '' || $phone === '' || $email === '' || $password === '') {
    exit('All fields are required.');
}

// Hash the password
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

// DB connection
$mysqli = new mysqli('localhost', 'root', '', 'login');
if ($mysqli->connect_errno) {
    exit('Connect error: ' . $mysqli->connect_error);
}

// Prepare and execute
$stmt = $mysqli->prepare(
    'INSERT INTO `signup` (`name`, `phone`, `email`, `password`) VALUES (?, ?, ?, ?)'
);
if (!$stmt) {
    exit('Prepare failed: ' . $mysqli->error);
}

$stmt->bind_param('ssss', $name, $phone, $email, $hashedPassword);

if ($stmt->execute()) {
    echo "<script>
        alert('Signup successful!');
        window.location.href = 'form.html';
    </script>";
} else {
    echo "Signup failed: " . $stmt->error;
}

$stmt->close();
$mysqli->close();
?>

