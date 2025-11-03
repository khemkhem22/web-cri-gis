<?php
header('Content-Type: application/json');

// เชื่อมต่อฐานข้อมูล
include('./pgConnect.php');

// SQL query เพื่อดึงข้อมูล GeoJSON (LINESTRING / MULTILINESTRING)
$sql = 'SELECT *, ST_AsGeoJSON(ST_Transform(geom,4326)) as geojson FROM "fault";';
$query = pg_query($db, $sql);

// ตรวจสอบ query
if (!$query) {
    die(json_encode(["error" => "Query failed: " . pg_last_error()]));
}

// เก็บฟีเจอร์ทั้งหมดใน array
$features = [];

while ($edge = pg_fetch_assoc($query)) {
    $features[] = [
        'type' => 'Feature',
        'geometry' => json_decode($edge['geojson'], true), // จะเป็น LineString / MultiLineString
        'properties' => [
            'f_zone_t' => $edge['f_zone_t'],
            'f_zone_e' => $edge['f_zone_e'],
            'f_name_t' => $edge['f_name_t'],
            'f_name_e' => $edge['f_name_e'],
            'type' => $edge['type'],
            'strike' => $edge['strike'],
            'dip' => $edge['dip'],
            'length_km' => $edge['length_km'],
            'mce' => $edge['mce'],
            'slip_rate' => $edge['slip_rate'],
            'recurrence' => $edge['recurrence'],
            'remark' => $edge['remark'],
            'sense_of_f' => $edge['sense_of_f'],
            'upt_side' => $edge['upt_side'],
            'age_of_lf' => $edge['age_of_lf'],
            'date' => $edge['date'],
            'slip_p_ev' => $edge['slip_p_ev'],
            'dating' => $edge['dating'],
            'displace' => $edge['displace'],
            'f_event' => $edge['f_event'],
            'createby' => $edge['createby'],
            'createdate' => $edge['createdate'],
            'updateby' => $edge['updateby'],
            'updatedate' => $edge['updatedate'],
            'shape_stle' => $edge['shape_stle']
        ]
    ];
}

// ส่งผลลัพธ์ GeoJSON
echo json_encode([
    'type' => 'FeatureCollection',
    'features' => $features
]);

// ปิดการเชื่อมต่อฐานข้อมูล
pg_close($db);
