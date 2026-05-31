<?php
header('Content-Type: application/json');
include 'db.php';

$sql = "SELECT location_id as id, area, city, latitude as lat, longitude as lng FROM locations ORDER BY location_id DESC";
$result = $conn->query($sql);

$rows = [];
while ($row = $result->fetch_assoc()) { $rows[] = $row; }
echo json_encode($rows);
$conn->close();
?>
