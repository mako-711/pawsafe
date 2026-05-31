<?php
header('Content-Type: application/json');
include 'db.php';

$data = json_decode(file_get_contents('php://input'), true);

$animal_desc = $conn->real_escape_string($data['animal'] ?? '');
$priority    = $conn->real_escape_string($data['priority'] ?? 'Medium');
$status      = 'Pending';
$reported_by = 1; // default admin user

$sql = "INSERT INTO emergencies (reported_by, animal_description, priority, status)
        VALUES ($reported_by, '$animal_desc', '$priority', '$status')";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "id" => $conn->insert_id]);
} else {
    echo json_encode(["success" => false, "error" => $conn->error]);
}
$conn->close();
?>