<?php
header('Content-Type: application/json');
include 'db.php';

$sql = "SELECT ad.adoption_id as id, a.name as animal, 
        adp.name as adopter, ad.adoption_date as date, ad.status
        FROM adoptions ad
        LEFT JOIN animals a ON ad.animal_id = a.animal_id
        LEFT JOIN adopters adp ON ad.adopter_id = adp.adopter_id
        ORDER BY ad.adoption_id DESC";

$result = $conn->query($sql);
$rows = [];
while ($row = $result->fetch_assoc()) { $rows[] = $row; }
echo json_encode($rows);
$conn->close();
?>
