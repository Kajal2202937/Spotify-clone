<?php include ('../server.php')?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login-Spotify </title>
    <link rel="stylesheet" href="../assets/css/loginpagestyle.css">
    <link rel="icon" href="favicon.ico">
</head>
<body>
    <div class="box">
        <h2>
            Log in to Spotify
        </h2>
        <form action="../pages/login.php" method="post">
            <?php include('error.php') ; ?>
            <div class="form-group">
                <label for="">Username</label>
                <input type="text" name="username" id="" placeholder="Enter Username">
            </div>
            <div class="form-group">
                <label for="">Password</label>
                <input type="password" name="password" id="" placeholder="Enter Password">
            </div>
            <input type="submit" value="Login" name="login_user">
            <p>Don't have an account? <a href="signUp.php">Sign up</a></p>
        </form>
    </div>
</body>
</html>