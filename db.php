<?php
$servername = "localhost";
$username   = "root";
$password   = "root123";
$dbname     = "pawsafe";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die(json_encode(["success" => false, "error" => $conn->connect_error]));
}
?>