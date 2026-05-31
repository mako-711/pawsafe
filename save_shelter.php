<?php
header('Content-Type: application/json');
include 'db.php';

$data = json_decode(file_get_contents('php://input'), true);

$name    = $conn->real_escape_string($data['name'] ?? '');
$city    = $conn->real_escape_string($data['city'] ?? '');
$cap     = intval($data['cap'] ?? 0);
$curr    = intval($data['curr'] ?? 0);
$contact = $conn->real_escape_string($data['contact'] ?? '');

$sql = "INSERT INTO shelters (name, city, capacity, current_count, contact)
        VALUES ('$name', '$city', $cap, $curr, '$contact')";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "id" => $conn->insert_id]);
} else {
    echo json_encode(["success" => false, "error" => $conn->error]);
}
$conn->close();
?>
