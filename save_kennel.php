<?php
header('Content-Type: application/json');
include 'db.php';

$data = json_decode(file_get_contents('php://input'), true);

$num     = $conn->real_escape_string($data['num'] ?? '');
$shelter = $conn->real_escape_string($data['shelter'] ?? '');
$size    = $conn->real_escape_string($data['size'] ?? 'Medium');
$status  = $conn->real_escape_string($data['status'] ?? 'Vacant');
$animal  = $conn->real_escape_string($data['animal'] ?? '');

// Find shelter_id
$s = $conn->query("SELECT shelter_id FROM shelters WHERE name='$shelter' LIMIT 1");
$shelter_id = 1;
if ($s && $s->num_rows > 0) $shelter_id = $s->fetch_assoc()['shelter_id'];

$sql = "INSERT INTO kennels (kennel_number, shelter_id, size, status)
        VALUES ('$num', $shelter_id, '$size', '$status')";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "id" => $conn->insert_id]);
} else {
    echo json_encode(["success" => false, "error" => $conn->error]);
}
$conn->close();
?>
