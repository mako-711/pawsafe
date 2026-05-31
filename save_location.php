<?php
header('Content-Type: application/json');
include 'db.php';

$data = json_decode(file_get_contents('php://input'), true);

$area = $conn->real_escape_string($data['area'] ?? '');
$city = $conn->real_escape_string($data['city'] ?? '');
$lat  = $conn->real_escape_string($data['lat'] ?? '');
$lng  = $conn->real_escape_string($data['lng'] ?? '');

$sql = "INSERT INTO locations (area, city, latitude, longitude)
        VALUES ('$area', '$city', '$lat', '$lng')";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "id" => $conn->insert_id]);
} else {
    echo json_encode(["success" => false, "error" => $conn->error]);
}
$conn->close();
?>
