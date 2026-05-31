<?php
header('Content-Type: application/json');
include 'db.php';

$data = json_decode(file_get_contents('php://input'), true);

$animal    = $conn->real_escape_string($data['animal'] ?? '');
$diagnosis = $conn->real_escape_string($data['diag'] ?? '');
$treatment = $conn->real_escape_string($data['treat'] ?? '');
$vet       = $conn->real_escape_string($data['vet'] ?? '');
$date      = $conn->real_escape_string($data['date'] ?? date('Y-m-d'));
$status    = $conn->real_escape_string($data['status'] ?? 'Ongoing');

// Find animal_id by name
$a = $conn->query("SELECT animal_id FROM animals WHERE name='$animal' LIMIT 1");
$animal_id = 1;
if ($a && $a->num_rows > 0) {
    $animal_id = $a->fetch_assoc()['animal_id'];
}

$sql = "INSERT INTO health_records (animal_id, diagnosis, treatment, vet_name, record_date, status)
        VALUES ($animal_id, '$diagnosis', '$treatment', '$vet', '$date', '$status')";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "id" => $conn->insert_id]);
} else {
    echo json_encode(["success" => false, "error" => $conn->error]);
}
$conn->close();
?>
