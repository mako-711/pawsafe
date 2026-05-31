<?php
header('Content-Type: application/json');
include 'db.php';

$data = json_decode(file_get_contents('php://input'), true);

$animal  = $conn->real_escape_string($data['animal'] ?? '');
$adopter = $conn->real_escape_string($data['adopter'] ?? '');
$date    = $conn->real_escape_string($data['date'] ?? date('Y-m-d'));
$status  = $conn->real_escape_string($data['status'] ?? 'Pending');

// Find animal_id
$a = $conn->query("SELECT animal_id FROM animals WHERE name='$animal' LIMIT 1");
$animal_id = 1;
if ($a && $a->num_rows > 0) $animal_id = $a->fetch_assoc()['animal_id'];

// Find adopter_id
$ad = $conn->query("SELECT adopter_id FROM adopters WHERE name='$adopter' LIMIT 1");
$adopter_id = 1;
if ($ad && $ad->num_rows > 0) $adopter_id = $ad->fetch_assoc()['adopter_id'];

$sql = "INSERT INTO adoptions (animal_id, adopter_id, adoption_date, status)
        VALUES ($animal_id, $adopter_id, '$date', '$status')";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "id" => $conn->insert_id]);
} else {
    echo json_encode(["success" => false, "error" => $conn->error]);
}
$conn->close();
?>
