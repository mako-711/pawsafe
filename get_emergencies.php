<?php
header('Content-Type: application/json');
include 'db.php';

$sql = "SELECT 
        e.emergency_id as id,
        e.animal_description as desc,
        COALESCE(CONCAT(l.area, ', ', l.city), 'Unknown Location') as location,
        e.priority,
        e.status,
        e.report_date as reportedAt
        FROM emergencies e
        LEFT JOIN locations l ON e.location_id = l.location_id
        ORDER BY e.emergency_id DESC";

$result = $conn->query($sql);
$rows = [];
while ($row = $result->fetch_assoc()) {
    // Add fields renderEmergencies() expects
    $row['species']     = 'Unknown';
    $row['contact']     = '—';
    $row['notes']       = '';
    $row['reportedBy']  = 'System';
    $row['timestamp']   = time() * 1000;
    $row['assignedTo']  = null;
    $row['dispatchNote'] = '';
    $row['resolvedAt']  = null;
    $rows[] = $row;
}
echo json_encode($rows);
$conn->close();
?>