<?php
header('Content-Type: application/json');

// URL API ของ GISTDA
$url = "https://api-gateway.gistda.or.th/api/2.0/resources/features/viirs/30days?limit=100&offset=0&ct_tn=%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%AD%E0%B8%B2%E0%B8%93%E0%B8%B2%E0%B8%88%E0%B8%B1%E0%B8%81%E0%B8%A3%E0%B9%84%E0%B8%97%E0%B8%A2";

// เรียกข้อมูลผ่าน cURL
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "accept: application/json",
    "API-Key: QLQbNmsbpOIj3EqqB8erRYgjX2u6egVSWN4cg3ErgjMxoCAy0cZbWGwkEHkOOXRw"
]);

$response = curl_exec($ch);
curl_close($ch);

// ส่งข้อมูล JSON กลับไปให้ JavaScript
echo $response;
