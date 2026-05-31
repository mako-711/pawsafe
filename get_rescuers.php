<?php
header('Content-Type: application/json');
include 'db.php';

$sql = "SELECT rescuer_id as id, name, phone, area, status FROM rescuers ORDER BY rescuer_id DESC";
$result = $conn->query($sql);

$rows = [];
while ($row = $result->fetch_assoc()) { $rows[] = $row; }
echo json_encode($rows);
$conn->close();
?>
