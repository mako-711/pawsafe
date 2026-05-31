<?php
header('Content-Type: application/json');
include 'db.php';

$sql = "SELECT post_id as id, pet_name as petName, species, type, 
        description, location, status, created_at as postedAt
        FROM lost_found ORDER BY post_id DESC";

$result = $conn->query($sql);
$rows = [];
while ($row = $result->fetch_assoc()) { $rows[] = $row; }
echo json_encode($rows);
$conn->close();
?>