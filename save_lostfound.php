<?php
header('Content-Type: application/json');
include 'db.php';

$data = json_decode(file_get_contents('php://input'), true);

$pet_name   = $conn->real_escape_string($data['petName'] ?? '');
$species    = $conn->real_escape_string($data['species'] ?? '');
$type       = $conn->real_escape_string($data['type'] ?? 'Lost');
$description = $conn->real_escape_string($data['description'] ?? '');
$location   = $conn->real_escape_string($data['location'] ?? '');
$status     = 'Pending';
$user_id    = 1;

$sql = "INSERT INTO lost_found (user_id, pet_name, species, type, description, location, status)
        VALUES ($user_id, '$pet_name', '$species', '$type', '$description', '$location', '$status')";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "id" => $conn->insert_id]);
} else {
    echo json_encode(["success" => false, "error" => $conn->error]);
}
$conn->close();
?>