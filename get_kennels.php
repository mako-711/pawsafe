<?php
header('Content-Type: application/json');
include 'db.php';

$sql = "SELECT k.kennel_id as id, k.kennel_number as num, 
        s.name as shelter, k.size, k.status
        FROM kennels k
        LEFT JOIN shelters s ON k.shelter_id = s.shelter_id
        ORDER BY k.kennel_id DESC";

$result = $conn->query($sql);
$rows = [];
while ($row = $result->fetch_assoc()) { $rows[] = $row; }
echo json_encode($rows);
$conn->close();
?>
