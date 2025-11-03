<?php
header('Content-Type: application/json');

//เชื่อมต่อ DB
include('./pgConnect.php');

// SQL query เพื่อดึงข้อมูล GeoJSON
$sql = 'SELECT *, ST_AsGeoJSON(ST_Transform(geom,4326)) as geojson FROM "health_facilities";';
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
    $feature = array(
        'type' => 'Feature',
        'geometry' => json_decode($edge['geojson'], true),
        'crs' => array(
            'type' => 'EPSG',
            'properties' => array('code' => '4326')
        ),
        'properties' => array(
            'ministry' => $edge['ministry'],
            'department' => $edge['department'],
            'agency' => $edge['agency'],
            'address' => $edge['address'],
        )
    );
    echo json_encode($feature);
}
echo ']}';

// ปิดการเชื่อมต่อฐานข้อมูล
pg_close($db);
