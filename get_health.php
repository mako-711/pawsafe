<?php
header('Content-Type: application/json');
include 'db.php';

$sql = "SELECT h.record_id as id, a.name as animal, h.diagnosis as diag,
        h.treatment as treat, h.vet_name as vet, h.record_date as date, h.status
        FROM health_records h
        LEFT JOIN animals a ON h.animal_id = a.animal_id
        ORDER BY h.record_id DESC";

$result = $conn->query($sql);
$rows = [];
while ($row = $result->fetch_assoc()) { $rows[] = $row; }
echo json_encode($rows);
$conn->close();
?>
