<?php
session_start();

// Connect to the database
$db = mysqli_connect('localhost', 'root', '', 'login');

if (!$db) {
    die("Connection failed: " . mysqli_connect_error());
}

$errors = array();

// SIGNUP
if (isset($_POST['reg_user'])) {
    $username  = mysqli_real_escape_string($db,$_POST['username']);
    $phone     = mysqli_real_escape_string($db,$_POST['phone']);
    $email     = mysqli_real_escape_string($db,$_POST['email']);
    $password1 = mysqli_real_escape_string($db,$_POST['password']);

    // Form validation
    if (empty($username)) { array_push($errors, "Username is required"); }
    if (empty($phone)) { array_push($errors, "Phone number is required"); }
    if (empty($email)) { array_push($errors, "Email is required"); }
    if (empty($password1)) { array_push($errors, "Password is required"); }

    // Check if user exists
    if (count($errors) == 0) {
        $user_check_query = "SELECT * FROM signup WHERE name='$username' OR email='$email' LIMIT 1";
        $result = mysqli_query($db, $user_check_query);
        $user = mysqli_fetch_assoc($result);

        if ($user) {
            if ($user['name'] === $username) {
                array_push($errors, "Username already exists");
            }
            if ($user['email'] === $email) {
                array_push($errors, "Email already exists");
            }
        }
    }

    // If no errors, save user
    if (count($errors) == 0) {
        $query = "INSERT INTO signup (name, phone, email, password) VALUES ('$username', '$phone', '$email', '$password1')";
        mysqli_query($db, $query);

        $_SESSION['username'] = $username;
        $_SESSION['success'] = "You are now logged in";
        header('location: index.php');
        exit();
    }
}

// LOGIN
if (isset($_POST['login_user'])) {
    $username = trim($_POST['username']);
    $password = $_POST['password'];

    if (empty($username)) { array_push($errors, "Username is required"); }
    if (empty($password)) { array_push($errors, "Password is required"); }

    if (count($errors) == 0) {
        $query = "SELECT * FROM signup WHERE name='$username' AND password='$password' LIMIT 1";
        $result = mysqli_query($db, $query);
        $user = mysqli_fetch_assoc($result);
        if ($user) {
            $_SESSION['username'] = $username;
            $_SESSION['loggedin'] = true;
            $_SESSION['success'] = "You are now logged in";
            header('location: index.php');
            exit();
        } 
        else {
            array_push($errors, "Wrong username/password combination");
        }
    }
}
?>