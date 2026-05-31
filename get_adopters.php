<?php
header('Content-Type: application/json');
include 'db.php';

$sql = "SELECT adopter_id as id, name, email, phone, city, status FROM adopters ORDER BY adopter_id DESC";
$result = $conn->query($sql);
$rows = [];
while ($row = $result->fetch_assoc()) { $rows[] = $row; }
echo json_encode($rows);
$conn->close();
?>
