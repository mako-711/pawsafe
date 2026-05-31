<?php
header('Content-Type: application/json');
include 'db.php';

$sql = "SELECT a.animal_id as id, a.name, s.species_name as species, 
        a.breed, a.age, a.gender, a.status, 
        a.microchip_number as chip
        FROM animals a
        LEFT JOIN species s ON a.species_id = s.species_id
        ORDER BY a.animal_id DESC";

$result = $conn->query($sql);

$animals = [];
while ($row = $result->fetch_assoc()) {
    $animals[] = $row;
}

echo json_encode($animals);
$conn->close();
?>