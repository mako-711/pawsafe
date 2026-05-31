<?php
header('Content-Type: application/json');
include 'db.php';

$sql = "SELECT shelter_id as id, name, city, capacity as cap, current_count as curr, contact FROM shelters ORDER BY shelter_id DESC";
$result = $conn->query($sql);
$rows = [];
while ($row = $result->fetch_assoc()) { $rows[] = $row; }
echo json_encode($rows);
$conn->close();
?>
