<?php
// URL ของ API
$url = 'https://api-v3.thaiwater.net/api/v1/thaiwater30/public/thaiwater/temperature';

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