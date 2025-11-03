<?php
// db_connect.php
$host = "host=localhost";
$port = "port=5432";
// $dbname = "dbname=cri";
// $credentials = "user=postgres password=##Bomp156675";
$dbname = "dbname=CRI";
$credentials = "user=postgres password=khem220646";
$db = pg_connect("$host $port $dbname $credentials"); 

if (!$db) {
    die(json_encode(["error" => "Connection failed: " . pg_last_error()]));
}
?>
