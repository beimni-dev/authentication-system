<?php
session_start();

if (!isset($_SESSION['firstname'])) {
    header("Location: index.html");
    exit();
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Success</title>
</head>
<body>

<h2>Registration Successful 🎉</h2>

<p>Welcome <?php echo $_SESSION['firstname']; ?> <?php echo $_SESSION['lastname']; ?></p>
<p>Department: <?php echo $_SESSION['department']; ?></p>

<a href="registerout.php">Logout</a>

</body>
</html>
