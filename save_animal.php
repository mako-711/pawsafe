<?php
header('Content-Type: application/json');
include 'db.php';

$data = json_decode(file_get_contents('php://input'), true);

$name      = $conn->real_escape_string($data['name'] ?? '');
$age       = $conn->real_escape_string($data['age'] ?? '');
$gender    = $conn->real_escape_string($data['gender'] ?? '');
$status    = $conn->real_escape_string($data['status'] ?? '');
$breed     = $conn->real_escape_string($data['breed'] ?? '');
$microchip = $conn->real_escape_string($data['microchip'] ?? '');
$species   = $conn->real_escape_string($data['species'] ?? 'Dog');

// Get species_id
$s = $conn->query("SELECT species_id FROM species WHERE species_name='$species'");
$species_id = 1;
if ($s && $s->num_rows > 0) {
    $row = $s->fetch_assoc();
    $species_id = $row['species_id'];
}

$sql = "INSERT INTO animals (name, species_id, breed, age, gender, status, microchip_number)
        VALUES ('$name', $species_id, '$breed', '$age', '$gender', '$status', '$microchip')";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "id" => $conn->insert_id]);
} else {
    echo json_encode(["success" => false, "error" => $conn->error]);
}
$conn->close();
?>