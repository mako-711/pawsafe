<?php
header('Content-Type: application/json');
include 'db.php';

$data = json_decode(file_get_contents('php://input'), true);

$animal    = $conn->real_escape_string($data['animal'] ?? '');
$rescuer   = $conn->real_escape_string($data['rescuer'] ?? '');
$location  = $conn->real_escape_string($data['location'] ?? '');
$date      = $conn->real_escape_string($data['date'] ?? date('Y-m-d'));
$condition = $conn->real_escape_string($data['condition'] ?? 'Stable');

$sql = "INSERT INTO incidents (animal_id, rescuer_id, location_id, incident_date, animal_condition)
        VALUES (1, 1, 1, '$date', '$condition')";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "id" => $conn->insert_id]);
} else {
    echo json_encode(["success" => false, "error" => $conn->error]);
}
$conn->close();
?>
