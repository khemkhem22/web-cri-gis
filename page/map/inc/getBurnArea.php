<?php
header('Content-Type: application/json');

// URL API ของ GISTDA
$url = "https://api-gateway.gistda.or.th/api/2.0/resources/features/burn-freq?limit=500&offset=0";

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
