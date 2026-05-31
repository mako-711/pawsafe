<?php
header('Content-Type: application/json');
include 'db.php';

$sql = "SELECT v.vacc_id as id, a.name as animal, v.vaccine_name as vacc,
        v.date_given as date, v.next_due as next, v.vet_name as vet
        FROM vaccinations v
        LEFT JOIN animals a ON v.animal_id = a.animal_id
        ORDER BY v.vacc_id DESC";

$result = $conn->query($sql);
$rows = [];
while ($row = $result->fetch_assoc()) { $rows[] = $row; }
echo json_encode($rows);
$conn->close();
?>
