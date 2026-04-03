<?php include ('../server.php') ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sign up-Spotify</title>
    <link rel="stylesheet" href="../assets/css/loginpagestyle.css">
    <link rel="icon" href="favicon.ico">
</head>
<body>
    <div class="box">
        <h2>
            Sign up to start listening
        </h2>
        <form id="form" action="../pages/signUp.php" method="post">
            <?php include('error.php') ; ?>
            <div class="form-group">
                <label for="">Username</label>
                <input type="text" name="username" id="" placeholder="Enter Username" required>
            </div>
            <div class="form-group">
                <label for="">Phone</label>
                <input type="tel" name="phone" id="" placeholder="Enter Phone Number" required pattern="[0-9]{10}">
            </div>
            <div class="form-group">
                <label for="">Email</label>
                <input type="email" name="email" id="" placeholder="Enter Email" required>
            </div>
            <div class="form-group">
                <label for="">Password</label>
                <input type="password" name="password" id="" placeholder="Enter Password" required>
            </div>
            <input id="signup" type="submit" value="Sign up" name="reg_user">
            <p>Already have an account? <a href="form.php">Login</a></p>
        </form>
    </div>
</body>
</html>