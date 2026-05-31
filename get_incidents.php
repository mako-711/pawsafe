<?php
header('Content-Type: application/json');
include 'db.php';

$sql = "SELECT i.incident_id as id, a.name as animal, r.name as rescuer,
        CONCAT(l.area, ', ', l.city) as location,
        i.incident_date as date, i.animal_condition as cond
        FROM incidents i
        LEFT JOIN animals a ON i.animal_id = a.animal_id
        LEFT JOIN rescuers r ON i.rescuer_id = r.rescuer_id
        LEFT JOIN locations l ON i.location_id = l.location_id
        ORDER BY i.incident_id DESC";

$result = $conn->query($sql);
$rows = [];
while ($row = $result->fetch_assoc()) { $rows[] = $row; }
echo json_encode($rows);
$conn->close();
?>
