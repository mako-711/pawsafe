<?php
header('Content-Type: application/json');
include 'db.php';

$data = json_decode(file_get_contents('php://input'), true);
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'POST') {
    $name   = $conn->real_escape_string($data['name'] ?? '');
    $phone  = $conn->real_escape_string($data['phone'] ?? '');
    $area   = $conn->real_escape_string($data['area'] ?? '');
    $status = $conn->real_escape_string($data['status'] ?? 'Active');

    $sql = "INSERT INTO rescuers (full_name, phone, area, status)
            VALUES ('$name', '$phone', '$area', '$status')";

    if ($conn->query($sql)) {
        echo json_encode(["success" => true, "id" => $conn->insert_id]);
    } else {
        echo json_encode(["success" => false, "error" => $conn->error]);
    }
}
$conn->close();
?>