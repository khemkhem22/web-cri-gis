<?php
header('Content-Type: application/json');

// เชื่อมต่อ DB
include('./pgConnect.php');

// SQL query เพื่อดึงข้อมูล GeoJSON
$sql = 'SELECT *, ST_AsGeoJSON(ST_Transform(geom,4326)) as geojson FROM "health_survey";';
$query = pg_query($db, $sql);

// ตรวจสอบว่า query สำเร็จหรือไม่
if (!$query) {
    die(json_encode(["error" => "Query failed: " . pg_last_error()]));
}

// เริ่มสร้าง GeoJSON output ทีละส่วน
echo '{"type": "FeatureCollection", "features": [';
$first = true;
while ($edge = pg_fetch_assoc($query)) {
    if (!$first) {
        echo ',';
    }
    $first = false;

    // แยก geometry ออกก่อน
    $geometry = json_decode($edge['geojson'], true);
    unset($edge['geojson']);
    unset($edge['geom']); // ไม่ต้องการ geometry ซ้ำใน properties

    // สร้าง feature
    $feature = array(
        'type' => 'Feature',
        'geometry' => $geometry,
        'properties' => $edge
    );

    echo json_encode($feature, JSON_UNESCAPED_UNICODE);
}
echo ']}';

// ปิดการเชื่อมต่อฐานข้อมูล
pg_close($db);
