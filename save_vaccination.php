<?php
header('Content-Type: application/json');
include 'db.php';

$data = json_decode(file_get_contents('php://input'), true);

$animal  = $conn->real_escape_string($data['animal'] ?? '');
$vaccine = $conn->real_escape_string($data['vacc'] ?? '');
$date    = $conn->real_escape_string($data['date'] ?? date('Y-m-d'));
$next    = $conn->real_escape_string($data['next'] ?? date('Y-m-d'));
$vet     = $conn->real_escape_string($data['vet'] ?? '');

// Find animal_id
$a = $conn->query("SELECT animal_id FROM animals WHERE name='$animal' LIMIT 1");
$animal_id = 1;
if ($a && $a->num_rows > 0) $animal_id = $a->fetch_assoc()['animal_id'];

$sql = "INSERT INTO vaccinations (animal_id, vaccine_name, date_given, next_due, vet_name)
        VALUES ($animal_id, '$vaccine', '$date', '$next', '$vet')";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "id" => $conn->insert_id]);
} else {
    echo json_encode(["success" => false, "error" => $conn->error]);
}
$conn->close();
?>
