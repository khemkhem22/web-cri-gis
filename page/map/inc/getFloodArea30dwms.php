<?php
// กำหนด Content-Type ให้ตรงกับรูปแบบภาพที่ WMS ส่งกลับ (image/png)
header("Content-Type: image/png");

// URL ของ GISTDA WMS + API key
$baseUrl = "https://api-gateway.gistda.or.th/api/2.0/resources/maps/flood/30days/wms";
$apiKey = "QLQbNmsbpOIj3EqqB8erRYgjX2u6egVSWN4cg3ErgjMxoCAy0cZbWGwkEHkOOXRw";

// ดึง query string ที่ถูกส่งมาจาก Leaflet (เช่น BBOX, WIDTH, HEIGHT, LAYERS ฯลฯ)
$query = $_SERVER['QUERY_STRING'];

// สร้าง URL ที่จะยิงไปยัง WMS
$url = $baseUrl . "?" . $query;

// เตรียมเรียกผ่าน cURL
$ch = curl_init($url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "API-Key: $apiKey"
]);

// ดึงข้อมูลจาก GISTDA WMS
$response = curl_exec($ch);

// ตรวจสอบ error
if (curl_errno($ch)) {
    http_response_code(500);
    echo "cURL Error: " . curl_error($ch);
    exit;
}

curl_close($ch);

// ส่งภาพกลับไปให้ Leaflet แสดง
echo $response;
