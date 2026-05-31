<?php
header('Content-Type: application/json');
include 'db.php';

$data = json_decode(file_get_contents('php://input'), true);

$name   = $conn->real_escape_string($data['name'] ?? '');
$email  = $conn->real_escape_string($data['email'] ?? '');
$phone  = $conn->real_escape_string($data['phone'] ?? '');
$city   = $conn->real_escape_string($data['city'] ?? '');
$status = $conn->real_escape_string($data['status'] ?? 'Pending');

$sql = "INSERT INTO adopters (name, email, phone, city, status)
        VALUES ('$name', '$email', '$phone', '$city', '$status')";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "id" => $conn->insert_id]);
} else {
    echo json_encode(["success" => false, "error" => $conn->error]);
}
$conn->close();
?>
