<?php
session_start();

// ถ้ายังไม่ได้ login กลับไปหน้า login
if (!isset($_SESSION['username'])) {
    header("Location: login.php");
    exit;
}
?>
<!DOCTYPE html>
<html lang="th">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MAP HELP | G-EOC : CRI</title>

    <!-- Tailwind + DaisyUI -->
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <link href="https://cdn.jsdelivr.net/npm/daisyui@5" rel="stylesheet" type="text/css" />

    <!-- Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@200;400;600;700&display=swap" rel="stylesheet">

    <!-- Leaflet -->
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>

    <!-- Leaflet Routing Machine -->
    <link rel="stylesheet" href="https://unpkg.com/leaflet-routing-machine/dist/leaflet-routing-machine.css" />
    <script src="https://unpkg.com/leaflet-routing-machine/dist/leaflet-routing-machine.min.js"></script>

    <!-- Heatmap -->
    <script src="https://unpkg.com/leaflet.heat/dist/leaflet-heat.js"></script>

    <!-- Polyline Decorator -->
    <script
        src="https://cdnjs.cloudflare.com/ajax/libs/leaflet-polylinedecorator/1.1.0/leaflet.polylineDecorator.min.js"
        integrity="sha512-2oK40N5b+8g4Fhp1rfdtmNaroXsh7tFN4OY6++9lB/Hb+uLQWmn0SSAXvnQfbn8BP8qtpri2YQLaFGpyzKUHow=="
        crossorigin="anonymous" referrerpolicy="no-referrer"></script>

    <!-- Google Mutant -->
    <script src="https://unpkg.com/leaflet.gridlayer.googlemutant/Leaflet.GoogleMutant.js"></script>

    <!-- Axios -->
    <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>

    <!-- TensorFlow.js -->
    <script src="https://cdn.jsdelivr.net/npm/@tensorflow/tfjs/dist/tf.min.js"></script>

    <!-- Turf.js -->
    <script src="https://cdn.jsdelivr.net/npm/@turf/turf@6.5.0/turf.min.js"></script>

    <style>
        body {
            font-family: "Roboto", sans-serif;
            margin: 0;
            padding: 0;
        }

        #map {
            width: 100%;
            height: 700px;
        }

        @media (max-width: 1920px) {

            /* หน้าจอเล็กกว่าแท็บเล็ต */
            #map {
                height: 700px;
                /* ลดความสูง */
            }
        }

        @media (min-width: 1920px) {

            /* หน้าจอเล็กกว่าแท็บเล็ต */
            #map {
                height: 100vh;
                /* ลดความสูง */
            }
        }

        /* Style สำหรับ Base Layers Control */
        .base-layers-control {
            background: rgba(255, 255, 255, 0.95);
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(37, 99, 235, 0.15);
            padding: 8px;
            border: 1px solid rgba(37, 99, 235, 0.1);
        }

        .base-layers-control .leaflet-control-layers-toggle {
            background-image: url('../../imgs/treasure-map.png');
            background-color: #2563eb;
            width: 36px;
            height: 36px;
            background-size: 20px 20px;
            background-position: center;
            background-repeat: no-repeat;
            border-radius: 6px;
            transition: all 0.2s ease;
        }

        .base-layers-control .leaflet-control-layers-toggle:hover {
            background-color: #1d4ed8;
            box-shadow: 0 2px 6px rgba(37, 99, 235, 0.3);
        }

        .base-layers-control.leaflet-control-layers-expanded {
            padding: 12px;
            min-width: 180px;
        }

        .base-layers-control label {
            color: #1e293b;
            font-size: 14px;
            font-weight: 400;
            padding: 6px 0;
        }

        /* Style สำหรับ PM2.5 Control */
        .pm25-layers-control {
            background: rgba(255, 255, 255, 0.95);
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(59, 130, 246, 0.15);
            padding: 8px;
            margin-top: 8px;
            border: 1px solid rgba(59, 130, 246, 0.1);
        }

        .pm25-layers-control .leaflet-control-layers-toggle {
            background-image: url('../../imgs/pm25.png');
            background-color: #3b82f6;
            width: 36px;
            height: 36px;
            background-size: 22px 22px;
            background-position: center;
            background-repeat: no-repeat;
            border-radius: 6px;
            transition: all 0.2s ease;
        }

        .pm25-layers-control .leaflet-control-layers-toggle:hover {
            background-color: #2563eb;
            box-shadow: 0 2px 6px rgba(59, 130, 246, 0.3);
        }

        .pm25-layers-control.leaflet-control-layers-expanded {
            padding: 12px;
            min-width: 180px;
            background: rgba(255, 255, 255, 0.98);
        }

        .pm25-layers-control .leaflet-control-layers-overlays label {
            color: #1e293b;
            font-weight: 400;
            font-size: 14px;
            padding: 6px 0;
        }

        /* Style สำหรับ Water Level Control */
        .waterlevel-layers-control {
            background: rgba(255, 255, 255, 0.95);
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(14, 165, 233, 0.15);
            padding: 8px;
            margin-top: 8px;
            border: 1px solid rgba(14, 165, 233, 0.1);
        }

        .waterlevel-layers-control .leaflet-control-layers-toggle {
            background-image: url('../../imgs/water-level.png');
            /* หรือใช้ icon ที่มี */
            background-color: #0ea5e9;
            width: 36px;
            height: 36px;
            background-size: 22px 22px;
            background-position: center;
            background-repeat: no-repeat;
            border-radius: 6px;
            transition: all 0.2s ease;
        }

        .waterlevel-layers-control .leaflet-control-layers-toggle:hover {
            background-color: #0284c7;
            box-shadow: 0 2px 6px rgba(14, 165, 233, 0.3);
        }

        .waterlevel-layers-control.leaflet-control-layers-expanded {
            padding: 12px;
            min-width: 200px;
            background: rgba(255, 255, 255, 0.98);
        }

        .waterlevel-layers-control .leaflet-control-layers-overlays label {
            color: #1e293b;
            font-weight: 400;
            font-size: 14px;
            padding: 6px 0;
        }

        /* Style สำหรับ Earthquake Control */
        .earthquake-layers-control {
            background: rgba(255, 255, 255, 0.95);
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(239, 68, 68, 0.15);
            padding: 8px;
            margin-top: 8px;
            border: 1px solid rgba(239, 68, 68, 0.1);
        }

        .earthquake-layers-control .leaflet-control-layers-toggle {
            background-image: url('../../imgs/amplitude.png');
            /* หรือใช้ icon ที่มี */
            background-color: #ef4444;
            width: 36px;
            height: 36px;
            background-size: 22px 22px;
            background-position: center;
            background-repeat: no-repeat;
            border-radius: 6px;
            transition: all 0.2s ease;
        }

        .earthquake-layers-control .leaflet-control-layers-toggle:hover {
            background-color: #dc2626;
            box-shadow: 0 2px 6px rgba(239, 68, 68, 0.3);
        }

        .earthquake-layers-control.leaflet-control-layers-expanded {
            padding: 12px;
            min-width: 220px;
            background: rgba(255, 255, 255, 0.98);
        }

        .earthquake-layers-control .leaflet-control-layers-overlays label {
            color: #1e293b;
            font-weight: 400;
            font-size: 14px;
            padding: 6px 0;
        }

        /* Style สำหรับ checkbox */
        .waterlevel-layers-control input[type="checkbox"],
        .earthquake-layers-control input[type="checkbox"],
        .pm25-layers-control input[type="checkbox"] {
            margin-right: 8px;
            width: 16px;
            height: 16px;
            cursor: pointer;
        }

        /* Responsive สำหรับมือถือ */
        @media (max-width: 768px) {

            .base-layers-control,
            .pm25-layers-control {
                padding: 6px;
            }

            .base-layers-control .leaflet-control-layers-toggle,
            .pm25-layers-control .leaflet-control-layers-toggle {
                width: 32px;
                height: 32px;
                background-size: 18px 18px;
            }

            .base-layers-control.leaflet-control-layers-expanded,
            .pm25-layers-control.leaflet-control-layers-expanded {
                padding: 10px;
                min-width: 160px;
                font-size: 13px;
            }

            .base-layers-control label,
            .pm25-layers-control label {
                font-size: 13px;
                padding: 4px 0;
            }
        }

        /* Animation เมื่อเปิด */
        .leaflet-control-layers-expanded {
            animation: fadeIn 0.2s ease;
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(-5px);
            }

            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        /* Style checkbox */
        .leaflet-control-layers input[type="radio"],
        .leaflet-control-layers input[type="checkbox"] {
            accent-color: #2563eb;
            cursor: pointer;
        }

        /* ===== Loading Screen Styles ===== */
        #loadingScreen {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: #1a2a6c;
            /* สีน้ำเงินเข้มแบบมินิมอล */
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 0.5s ease-out;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        #loadingScreen.fade-out {
            opacity: 0;
            pointer-events: none;
        }

        /* Spinner Animation */
        .spinner {
            width: 50px;
            height: 50px;
            border: 4px solid rgba(255, 255, 255, 0.2);
            border-top-color: #ffffff;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin-bottom: 25px;
        }

        @keyframes spin {
            0% {
                transform: rotate(0deg);
            }

            100% {
                transform: rotate(360deg);
            }
        }

        /* Progress Bar */
        .progress-container {
            width: 250px;
            height: 6px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 3px;
            overflow: hidden;
            margin-top: 15px;
        }

        .progress-bar {
            height: 100%;
            background: #4dabf7;
            /* สีฟ้าอ่อนสว่าง */
            width: 0%;
            transition: width 0.4s ease;
            border-radius: 3px;
        }

        /* Loading Status Text */
        .loading-status {
            color: #ffffff;
            font-size: 14px;
            margin-top: 15px;
            min-height: 20px;
            text-align: center;
            font-weight: 500;
            letter-spacing: 0.5px;
        }

        .water-marker-pulse {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: pulse 2s infinite;
            box-shadow: 0 0 0 0 rgba(255, 0, 0, 0.7);
        }

        @keyframes pulse {
            0% {
                box-shadow: 0 0 0 0 rgba(255, 0, 0, 0.7);
            }

            70% {
                box-shadow: 0 0 0 10px rgba(255, 0, 0, 0);
            }

            100% {
                box-shadow: 0 0 0 0 rgba(255, 0, 0, 0);
            }
        }

        .water-level-marker {
            background: transparent !important;
            border: none !important;
        }

        .waterlevel-layers-control {
            background: rgba(255, 255, 255, 0.95);
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }

        /* เพิ่มใน style.css หรือ <style> tag */
        .earthquake-marker-pulse {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            border: 2px solid white;
            box-shadow: 0 0 0 0 rgba(220, 20, 60, 0.7);
            animation: earthquake-pulse 2s infinite;
        }

        @keyframes earthquake-pulse {
            0% {
                box-shadow: 0 0 0 0 rgba(220, 20, 60, 0.7);
            }

            50% {
                box-shadow: 0 0 0 15px rgba(220, 20, 60, 0);
            }

            100% {
                box-shadow: 0 0 0 0 rgba(220, 20, 60, 0);
            }
        }
    </style>
</head>


<body class="bg-base-200">
    <!-- เพิ่มก่อน </body> -->
    <div id="loadingScreen">
        <div class="spinner"></div>
        <div class="progress-container">
            <div class="progress-bar" id="progressBar"></div>
        </div>
        <div class="loading-status" id="loadingStatus">กำลังเริ่มต้นระบบ...</div>
    </div>
    <!-- Header -->
    <div class="flex justify-between items-center p-4 bg-white shadow-md h-[100px] max-sm:h-[80px]">
        <!-- โลโก้ + ชื่อ -->
        <div class="flex items-center gap-3 max-sm:gap-2">
            <img src="../../imgs/chiang_cai.png" alt="logo" class="w-16 h-16 max-sm:w-12 max-sm:h-12">
            <div class="text-5xl font-bold text-[#0000CD] max-sm:text-3xl">G-EOC</div>
        </div>

        <!-- ปุ่ม Login -->
        <!-- <div>
            <a href="../login/login.php"
                class="flex items-center gap-2 bg-[#0000CD] text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition duration-300 max-sm:px-3 max-sm:py-1 max-sm:gap-1">
                <img src="../../imgs/user.png" alt="login" class="w-6 h-6 max-sm:w-4 max-sm:h-4">
                <span class="text-lg max-sm:text-sm">Login</span>
            </a>
        </div> -->
        <!-- ปุ่ม กลับหน้าหลัก -->
        <div>
            <a href="../home/home.php"
                class="flex items-center gap-2 bg-[#0000CD] text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition duration-300 max-sm:px-3 max-sm:py-1 max-sm:gap-1">
                <img src="../../imgs/home.png" alt="login" class="w-6 h-6 max-sm:w-4 max-sm:h-4">
                <span class="text-lg max-sm:text-sm">กลับหน้าหลัก</span>
            </a>
        </div>
    </div>

    <!-- Menu -->
    <div class="m-5 flex flex-col items-center">
        <!-- Hamburger Button สำหรับมือถือ อยู่ตรงกลาง -->
        <div class="flex sm:hidden justify-center mb-2">
            <button id="menu-btn"
                class="px-3 py-2 border rounded text-[#0000CD] focus:outline-none flex items-center gap-2">
                <!-- Hamburger Icon -->
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <span>เมนู</span>
            </button>
        </div>

        <!-- เมนูรายการ -->
        <div id="menu"
            class="hidden sm:flex flex-col sm:flex-row justify-center items-center gap-5 text-lg font-medium">
            <div class="flex items-center gap-2">
                <img src="../../imgs/treasure-map.png" alt="" width="24px" height="24px">
                <a href="../map/map.html">แผนที่ชั้นข้อมูล</a>
            </div>

            <div class="flex items-center gap-2">
                <img src="../../imgs/water-level.png" alt="" width="24px" height="24px">
                <a href="../water/water.php">ติดตามสถานการณ์น้ำ</a>
            </div>

            <div class="flex items-center gap-2">
                <img src="../../imgs/pm25.png" alt="" width="24px" height="24px">
                <a href="../pm25/pm25.php">ติดตามสถานการณ์ PM 2.5</a>
            </div>

            <div class="flex items-center gap-2">
                <img src="../../imgs/earthquake.png" alt="" width="24px" height="24px">
                <a href="../eq/eq.php">ติดตามสถานการณ์แผ่นดินไหว</a>
            </div>

            <div class="flex items-center gap-2">
                <img src="../../imgs/hurricane.png" alt="" width="24px" height="24px">
                <a href="../storm/storm.php">ติดตามสถานการณ์พายุ</a>
            </div>
        </div>
    </div>

    <div class="flex flex-col md:flex-row">
        <!-- Sidebar -->
        <aside class="w-full md:w-72 bg-base-100 shadow p-4 space-y-4 h-screen overflow-y-auto">
            <div class="text-lg text-center font-bold text-primary border-b pb-2">
                ระบบนำทางหาผู้ป่วย
            </div>

            <!-- Layers -->
            <div class="card bg-base-100 shadow p-2">
                <label class="flex items-center gap-2 cursor-pointer">
                    <input id="poi" type="checkbox" class="checkbox checkbox-sm checkbox-primary"> ตำแหน่งจุดสำคัญ
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                    <input id="HealthSurvey" type="checkbox" class="checkbox checkbox-sm checkbox-primary"> ตำแหน่งบ้านกลุ่มตัวอย่าง
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                    <input id="HealthSurveyHexgrid" type="checkbox" class="checkbox checkbox-sm checkbox-primary"> ตำแหน่งบ้านกลุ่มตัวอย่าง Heatmap
                </label>
                <!-- Legend -->
                <div class="flex gap-4 m-2 text-sm">
                    <div class="flex items-center gap-1">
                        <div class="w-4 h-4 bg-pink-400"></div> ชาย
                    </div>
                    <div class="flex items-center gap-1">
                        <div class="w-4 h-4 bg-blue-400"></div> หญิง
                    </div>
                </div>
                <label class="flex items-center gap-2 cursor-pointer">
                    <input id="Healthcare" type="checkbox" class="checkbox checkbox-sm checkbox-primary"> ตำแหน่งศูนย์พักพิง
                </label>
                <!-- Legend -->
                <div class="flex gap-4 m-2 "> <!-- สี่เหลี่ยมสีแดง -->
                    <div class="flex items-center gap-1">
                        <div style="width:20px; height:15px; background-color:red;"></div>
                        <span class="text-xs">ศูนย์ที่ชาวบ้านรวมตัวกันเอง</span>
                    </div> <!-- สามเหลี่ยมสีเขียว -->
                    <div class="flex items-center gap-1">
                        <div style=" width: 0; height: 0; border-left: 8px solid transparent; border-right: 8px solid transparent; border-bottom: 16px solid green; "></div>
                        <span class="text-xs">ศูนย์ที่่ทางรัฐจัดให้</span>
                    </div>
                </div>


                <label class="flex items-center gap-2 cursor-pointer">
                    <input id="prov" type="checkbox" class="checkbox checkbox-sm checkbox-primary">
                    ขอบเขตจังหวัดจังหวัดเชียงราย
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                    <input id="amp" type="checkbox" class="checkbox checkbox-sm checkbox-primary">
                    ขอบเขตอำเภอจังหวัดเชียงราย
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                    <input id="tmb" type="checkbox" class="checkbox checkbox-sm checkbox-primary">
                    ขอบเขตตำบลจังหวัดเชียงราย
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                    <input id="healthPromotingHospital" type="checkbox" class="checkbox checkbox-sm checkbox-primary">
                    โรงพยาบาลส่งเสริมสุขภาพในจังหวัดเชียงราย
                </label>
            </div>

            <div class="card bg-base-100 shadow p-2 ">
                <label><input type="checkbox" id="toggle-diabetes" class="checkbox checkbox-sm checkbox-secondary"> เบาหวาน</label>
                <label><input type="checkbox" id="toggle-hypertension" class="checkbox checkbox-sm checkbox-secondary"> ความดัน</label>
                <label><input type="checkbox" id="toggle-heart" class="checkbox checkbox-sm checkbox-secondary"> โรคหัวใจ</label>
                <label><input type="checkbox" id="toggle-chronic" class="checkbox checkbox-sm checkbox-secondary"> โรคเรื้อรัง</label>
                <label><input type="checkbox" id="toggle-bedridden" class="checkbox checkbox-sm checkbox-secondary"> ผู้ป่วยติดเตียง</label>
                <label><input type="checkbox" id="toggle-dialysis" class="checkbox checkbox-sm checkbox-secondary"> ฟอกไต</label>
                <label><input type="checkbox" id="toggle-other" class="checkbox checkbox-sm checkbox-secondary"> โรคอื่นๆ</label>
                <label><input type="checkbox" id="toggle-psychiatric" class="checkbox checkbox-sm checkbox-secondary"> จิตเวช</label>
                <label><input type="checkbox" id="toggle-pregnant" class="checkbox checkbox-sm checkbox-secondary"> ตั้งครรภ์</label>
                <label><input type="checkbox" id="toggle-postpartum" class="checkbox checkbox-sm checkbox-secondary"> หลังคลอด</label>

                <label><input type="checkbox" id="toggle-diabetes-heat" class="checkbox checkbox-sm checkbox-accent"> เบาหวาน Heatmap</label>
                <label><input type="checkbox" id="toggle-hypertension-heat" class="checkbox checkbox-sm checkbox-accent"> ความดัน Heatmap</label>
                <label><input type="checkbox" id="toggle-heart-heat" class="checkbox checkbox-sm checkbox-accent"> โรคหัวใจ Heatmap</label>
                <label><input type="checkbox" id="toggle-chronic-heat" class="checkbox checkbox-sm checkbox-accent"> โรคเรื้อรัง Heatmap</label>
                <label><input type="checkbox" id="toggle-bedridden-heat" class="checkbox checkbox-sm checkbox-accent"> ผู้ป่วยติดเตียง Heatmap</label>
                <label><input type="checkbox" id="toggle-dialysis-heat" class="checkbox checkbox-sm checkbox-accent"> ฟอกไต Heatmap</label>
                <label><input type="checkbox" id="toggle-other-heat" class="checkbox checkbox-sm checkbox-accent"> โรคอื่นๆ Heatmap</label>
                <label><input type="checkbox" id="toggle-psychiatric-heat" class="checkbox checkbox-sm checkbox-accent"> จิตเวช Heatmap</label>
                <label><input type="checkbox" id="toggle-pregnant-heat" class="checkbox checkbox-sm checkbox-accent"> ตั้งครรภ์ Heatmap</label>
                <label><input type="checkbox" id="toggle-postpartum-heat" class="checkbox checkbox-sm checkbox-accent"> หลังคลอด Heatmap</label>
            </div>


            <!-- Search -->
            <div class="card bg-base-100 shadow p-2 space-y-2">
                <h3 class="text-md font-semibold">ค้นหา</h3>
                <select id="layerSelect" class="select select-bordered w-full">
                    <option value="">เลือกชั้นข้อมูล</option>
                </select>
                <select id="agencySelect" class="select select-bordered w-full">
                    <option value="">เลือก agency</option>
                </select>
                <select id="locationSelect" class="select select-bordered w-full">
                    <option value="">เลือกจุด</option>
                </select>
                <div class="flex gap-2 pt-2">
                    <button id="searchBtn" class="btn btn-primary btn-sm flex-1">ค้นหา</button>
                    <button id="resetBtn" class="btn btn-secondary btn-sm flex-1">รีเซ็ท</button>
                </div>
            </div>
        </aside>

        <!-- Map -->
        <main class="flex-1 p-4">
            <div id="map" class="w-full h-64 sm:h-96 md:h-full rounded-lg shadow border border-gray-200"></div>
        </main>
    </div>

    <!-- Custom Script -->
    <script src="./script/helpMap.js"></script>


</body>

</html>