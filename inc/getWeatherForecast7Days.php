<?php
// URL ของ API
$url = 'https://data.tmd.go.th/api/WeatherForecast7Days/v2/?uid=api&ukey=api12345&format=json';

// ดึงข้อมูล JSON ดิบจาก API
$response = file_get_contents($url);

// ตรวจสอบว่า API ส่งข้อมูลมารึเปล่า
if (!$response) {
    http_response_code(500);
    echo json_encode(["error" => "ไม่สามารถดึงข้อมูลจาก API ได้"]);
    exit;
}

// ตั้ง header เพื่อบอกว่าเป็น JSON
header('Content-Type: application/json');

// แสดง JSON ดิบที่ได้จาก API ตรงๆ
echo $response;
?>