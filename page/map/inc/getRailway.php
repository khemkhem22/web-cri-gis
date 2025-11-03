<?php 
header('Content-Type: application/json');

//เชื่อมต่อ DB
include('./pgConnect.php');

// SQL query เพื่อดึงข้อมูล GeoJSON
$sql = 'SELECT *, ST_AsGeoJSON(ST_Transform(geom,4326)) as geojson FROM "thailand_railway";';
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
            'name_t' => $edge['name_t'],
            'name_e' => $edge['name_e'],
            'ra_name_t' => $edge['ra_name_t'],
            'ra_name_e' => $edge['ra_name_e'],
        )
    );
    echo json_encode($feature);
}
echo ']}';

// ปิดการเชื่อมต่อฐานข้อมูล
pg_close($db);
?>
