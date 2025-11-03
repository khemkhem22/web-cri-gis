<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HOME | G-EOC : CRI</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <!-- daisyUI -->
    <link href="https://cdn.jsdelivr.net/npm/daisyui@5" rel="stylesheet" type="text/css" />
    <!-- Roboto fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap"
        rel="stylesheet">
    <!-- bootstrap-icon -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css">
    <style>
        body {
            font-family: "Roboto", sans-serif;
            margin: 0;
            padding: 0;
        }
    </style>
</head>

<body>
    <!-- Header -->
    <div class="flex justify-between items-center p-4 bg-white shadow-md h-[100px] max-sm:h-[80px]">
        <!-- โลโก้ + ชื่อ -->
        <div class="flex items-center gap-3 max-sm:gap-2">
            <img src="../../imgs/chiang_cai.png" alt="logo" class="w-16 h-16 max-sm:w-12 max-sm:h-12">
            <div class="text-5xl font-bold text-[#0000CD] max-sm:text-3xl">G-EOC</div>
        </div>

        <!-- ปุ่ม Login -->
        <div>
            <a href="../login/login.php"
                class="flex items-center gap-2 bg-[#0000CD] text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition duration-300 max-sm:px-3 max-sm:py-1 max-sm:gap-1">
                <img src="../../imgs/user.png" alt="login" class="w-6 h-6 max-sm:w-4 max-sm:h-4">
                <span class="text-lg max-sm:text-sm">Login</span>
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

    <!-- สถานการณ์โดยรวมจังหวัดเชียงราย -->
    <div class="mx-2 my-6 sm:mx-4 sm:my-8 bg-white rounded-xl shadow-md p-3 sm:p-6">
        <div>
            <div class="text-xl sm:text-2xl font-bold text-[#0000CD] mb-2">สถานการณ์โดยรวมจังหวัดเชียงราย</div>
            <div class="flex items-center gap-2 mb-4 sm:mb-6">
                <span class="inline-block w-2 h-6 bg-[#0000CD] rounded"></span>
                <div class="text-gray-700 text-base sm:text-lg">ค่าเฉลี่ยโดยรวมจังหวัดเชียงราย</div>
            </div>
        </div>

        <!-- Cards: ค่าเฉลี่ยจังหวัด -->
        <div class="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 mb-6 sm:mb-8">
            <div class="flex flex-col items-center bg-blue-50 rounded-lg p-2 sm:p-4 shadow hover:shadow-lg transition">
                <i class="bi bi-cloud-rain text-2xl sm:text-3xl text-blue-700 mb-1"></i>
                <div class="text-blue-700 font-semibold text-sm sm:text-lg mb-1">ปริมาณฝนสะสม 24 ชั่วโมง</div>
                <div class="text-xl sm:text-3xl font-bold text-blue-900 mb-1" id="avgRain">--</div>
                <div class="text-gray-500 text-xs sm:text-sm text-center">ฝนสะสมโดยเฉลี่ยในจังหวัดเชียงราย</div>
            </div>
            <div class="flex flex-col items-center bg-green-50 rounded-lg p-2 sm:p-4 shadow hover:shadow-lg transition">
                <i class="bi bi-thermometer-half text-2xl sm:text-3xl text-green-700 mb-1"></i>
                <div class="text-green-700 font-semibold text-sm sm:text-lg mb-1">อุณหภูมิ</div>
                <div class="text-xl sm:text-3xl font-bold text-green-900 mb-1" id="avgTemp">--</div>
                <div class="text-gray-500 text-xs sm:text-sm text-center">อุณหภูมิโดยเฉลี่ยในจังหวัดเชียงราย</div>
            </div>
            <div class="flex flex-col items-center bg-purple-50 rounded-lg p-2 sm:p-4 shadow hover:shadow-lg transition">
                <i class="bi bi-wind text-2xl sm:text-3xl text-purple-700 mb-1"></i>
                <div class="text-purple-700 font-semibold text-sm sm:text-lg mb-1">PM 2.5</div>
                <div class="text-xl sm:text-3xl font-bold text-purple-900 mb-1" id="avgPm25">--</div>
                <div class="text-gray-500 text-xs sm:text-sm text-center">PM2.5 โดยเฉลี่ยในจังหวัดเชียงราย</div>
            </div>
            <div class="flex flex-col items-center bg-pink-50 rounded-lg p-2 sm:p-4 shadow hover:shadow-lg transition">
                <i class="bi bi-wind text-2xl sm:text-3xl text-pink-700 mb-1"></i>
                <div class="text-pink-700 font-semibold text-sm sm:text-lg mb-1">PM 10</div>
                <div class="text-xl sm:text-3xl font-bold text-pink-900 mb-1" id="avgPm10">--</div>
                <div class="text-gray-500 text-xs sm:text-sm text-center">PM10 โดยเฉลี่ยในจังหวัดเชียงราย</div>
            </div>
        </div>

        <div class="flex items-center gap-2 mb-2 sm:mb-4">
            <span class="inline-block w-2 h-6 bg-[#0000CD] rounded"></span>
            <div class="text-gray-700 text-base sm:text-lg">ค่าเฉลี่ยแยกแต่อำเภอหรือตำบลจังหวัดเชียงราย</div>
        </div>

        <!-- Mini Cards Grid -->
        <div class="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
            <!-- ฝน (อำเภอ) -->
            <div class="bg-blue-50 rounded-lg p-2 sm:p-4 flex flex-col shadow hover:shadow-lg transition">
                <div class="flex items-center gap-2 mb-2">
                    <i class="bi bi-cloud-rain text-blue-500 text-xl sm:text-2xl"></i>
                    <div>
                        <div class="font-semibold text-blue-700 text-xs sm:text-base">ฝนสะสม (อำเภอ)</div>
                        <select id="ampSelect" class="border rounded px-2 py-1 text-gray-700 mt-1 w-full text-xs sm:text-base">
                            <option value="">เลือกอำเภอ</option>
                        </select>
                    </div>
                </div>
                <div class="text-lg sm:text-2xl font-bold text-blue-900 mb-1" id="avgRainAmp">--</div>
                <div class="text-gray-500 text-xs">ฝนเฉลี่ยแต่ละอำเภอใน จ.เชียงราย</div>
            </div>
            <!-- ฝน (ตำบล) -->
            <div class="bg-green-50 rounded-lg p-2 sm:p-4 flex flex-col shadow hover:shadow-lg transition">
                <div class="flex items-center gap-2 mb-2">
                    <i class="bi bi-cloud-rain text-green-500 text-xl sm:text-2xl"></i>
                    <div>
                        <div class="font-semibold text-green-700 text-xs sm:text-base">ฝนสะสม (ตำบล)</div>
                        <select id="tmbSelect" class="border rounded px-2 py-1 text-gray-700 mt-1 w-full text-xs sm:text-base">
                            <option value="">เลือกตำบล</option>
                        </select>
                    </div>
                </div>
                <div class="text-lg sm:text-2xl font-bold text-green-900 mb-1" id="avgRainTmb">--</div>
                <div class="text-gray-500 text-xs">ฝนเฉลี่ยแต่ละตำบลใน จ.เชียงราย</div>
            </div>
            <!-- อุณหภูมิ (อำเภอ) -->
            <div class="bg-orange-50 rounded-lg p-2 sm:p-4 flex flex-col shadow hover:shadow-lg transition">
                <div class="flex items-center gap-2 mb-2">
                    <i class="bi bi-thermometer-half text-orange-500 text-xl sm:text-2xl"></i>
                    <div>
                        <div class="font-semibold text-orange-700 text-xs sm:text-base">อุณหภูมิ (อำเภอ)</div>
                        <select id="tempAmpSelect" class="border rounded px-2 py-1 text-gray-700 mt-1 w-full text-xs sm:text-base">
                            <option value="">เลือกอำเภอ</option>
                        </select>
                    </div>
                </div>
                <div class="text-lg sm:text-2xl font-bold text-orange-900 mb-1" id="avgTempAmp">--</div>
                <div class="text-gray-500 text-xs">อุณหภูมิเฉลี่ยแต่ละอำเภอ</div>
            </div>
            <!-- อุณหภูมิ (ตำบล) -->
            <div class="bg-red-50 rounded-lg p-2 sm:p-4 flex flex-col shadow hover:shadow-lg transition">
                <div class="flex items-center gap-2 mb-2">
                    <i class="bi bi-thermometer-half text-red-500 text-xl sm:text-2xl"></i>
                    <div>
                        <div class="font-semibold text-red-700 text-xs sm:text-base">อุณหภูมิ (ตำบล)</div>
                        <select id="tempTmbSelect" class="border rounded px-2 py-1 text-gray-700 mt-1 w-full text-xs sm:text-base">
                            <option value="">เลือกตำบล</option>
                        </select>
                    </div>
                </div>
                <div class="text-lg sm:text-2xl font-bold text-red-900 mb-1" id="avgTempTmb">--</div>
                <div class="text-gray-500 text-xs">อุณหภูมิเฉลี่ยแต่ละตำบล</div>
            </div>
            <!-- PM2.5 (อำเภอ) -->
            <div class="bg-purple-50 rounded-lg p-2 sm:p-4 flex flex-col shadow hover:shadow-lg transition">
                <div class="flex items-center gap-2 mb-2">
                    <i class="bi bi-wind text-purple-500 text-xl sm:text-2xl"></i>
                    <div>
                        <div class="font-semibold text-purple-700 text-xs sm:text-base">PM2.5 (อำเภอ)</div>
                        <select id="pm25AmpSelect" class="border rounded px-2 py-1 text-gray-700 mt-1 w-full text-xs sm:text-base">
                            <option value="">เลือกอำเภอ</option>
                        </select>
                    </div>
                </div>
                <div class="text-lg sm:text-2xl font-bold text-purple-900 mb-1" id="avgPm25Amp">--</div>
                <div class="text-gray-500 text-xs">PM2.5 เฉลี่ยแต่ละอำเภอ</div>
            </div>
            <!-- PM2.5 (ตำบล) -->
            <div class="bg-purple-100 rounded-lg p-2 sm:p-4 flex flex-col shadow hover:shadow-lg transition">
                <div class="flex items-center gap-2 mb-2">
                    <i class="bi bi-wind text-purple-400 text-xl sm:text-2xl"></i>
                    <div>
                        <div class="font-semibold text-purple-600 text-xs sm:text-base">PM2.5 (ตำบล)</div>
                        <select id="pm25TmbSelect" class="border rounded px-2 py-1 text-gray-700 mt-1 w-full text-xs sm:text-base">
                            <option value="">เลือกตำบล</option>
                        </select>
                    </div>
                </div>
                <div class="text-lg sm:text-2xl font-bold text-purple-800 mb-1" id="avgPm25Tmb">--</div>
                <div class="text-gray-500 text-xs">PM2.5 เฉลี่ยแต่ละตำบล</div>
            </div>
            <!-- PM10 (อำเภอ) -->
            <div class="bg-pink-50 rounded-lg p-2 sm:p-4 flex flex-col shadow hover:shadow-lg transition">
                <div class="flex items-center gap-2 mb-2">
                    <i class="bi bi-wind text-pink-500 text-xl sm:text-2xl"></i>
                    <div>
                        <div class="font-semibold text-pink-700 text-xs sm:text-base">PM10 (อำเภอ)</div>
                        <select id="pm10AmpSelect" class="border rounded px-2 py-1 text-gray-700 mt-1 w-full text-xs sm:text-base">
                            <option value="">เลือกอำเภอ</option>
                        </select>
                    </div>
                </div>
                <div class="text-lg sm:text-2xl font-bold text-pink-900 mb-1" id="avgPm10Amp">--</div>
                <div class="text-gray-500 text-xs">PM10 เฉลี่ยแต่ละอำเภอ</div>
            </div>
            <!-- PM10 (ตำบล) -->
            <div class="bg-pink-100 rounded-lg p-2 sm:p-4 flex flex-col shadow hover:shadow-lg transition">
                <div class="flex items-center gap-2 mb-2">
                    <i class="bi bi-wind text-pink-400 text-xl sm:text-2xl"></i>
                    <div>
                        <div class="font-semibold text-pink-600 text-xs sm:text-base">PM10 (ตำบล)</div>
                        <select id="pm10TmbSelect" class="border rounded px-2 py-1 text-gray-700 mt-1 w-full text-xs sm:text-base">
                            <option value="">เลือกตำบล</option>
                        </select>
                    </div>
                </div>
                <div class="text-lg sm:text-2xl font-bold text-pink-800 mb-1" id="avgPm10Tmb">--</div>
                <div class="text-gray-500 text-xs">PM10 เฉลี่ยแต่ละตำบล</div>
            </div>
        </div>
    </div>

    <!-- Weather Forecast -->
    <div class="flex flex-col sm:flex-row items-start sm:items-center gap-2 ml-4 sm:ml-0">
        <div class="flex items-center gap-2 ml-0 sm:ml-4">
            <div>
                <img src="../../imgs/cloudy.png" alt="" class="w-6 h-6 sm:w-6 sm:h-6">
            </div>
            <div class="text-xl sm:text-2xl font-bold text-[#0000CD]">
                พยากรณ์อากาศ 7 วัน
            </div>
        </div>
        <!-- Province Select -->
        <div class="mt-2 sm:mt-0">
            <select title="select" name="province" id="province"
                class="border rounded px-2 py-1 text-gray-700 w-full sm:w-auto">
                <option value="">กำลังโหลดจังหวัด...</option>
            </select>
        </div>
    </div>

    <!-- Weather Card  -->
    <div class="p-4">
        <!-- ปุ่มเลื่อน (เฉพาะมือถือ/แท็บเล็ต) -->
        <div class="flex justify-between mb-2 lg:hidden">
            <button onclick="scrollCards(-1)" class="px-3 py-1 bg-blue-500 text-white rounded">⬅️</button>
            <button onclick="scrollCards(1)" class="px-3 py-1 bg-blue-500 text-white rounded">➡️</button>
        </div>
        <!-- Container แสดงการ์ด -->
        <div id="cards-container"
            class="flex overflow-x-auto snap-x snap-mandatory gap-4 
            lg:grid lg:grid-cols-7 lg:overflow-visible lg:gap-4">
        </div>
    </div>

    <!-- Card Eq and Storm -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 m-4">
        <!-- Earthquake Card -->
        <div class="card bg-base-100 shadow-xl border border-gray-200 hover:shadow-2xl transition">
            <div class="card-body flex flex-col">
                <div class="flex items-center gap-4">
                    <img src="../../imgs/earthquake.png" alt="earthquake" class="w-14 h-14">
                    <h2 class="card-title text-xl font-bold text-gray-800">
                        แผ่นดินไหวในช่วง 24 ชม.ที่ผ่านมา
                    </h2>
                </div>

                <!-- กล่องข้อมูล -->
                <div class="mt-6 flex gap-4">
                    <div class="flex-1 p-6 bg-gray-100 rounded-xl hover:bg-red-50 transition text-center">
                        <div class="text-base sm:text-lg text-gray-600 font-semibold mb-2">
                            แผ่นดินไหวในประเทศไทย
                        </div>
                        <div id="eq-th" class="text-3xl sm:text-5xl font-extrabold text-red-600 drop-shadow-sm">0</div>
                    </div>
                    <div class="flex-1 p-6 bg-gray-100 rounded-xl hover:bg-orange-50 transition text-center">
                        <div class="text-base sm:text-lg text-gray-600 font-semibold mb-2">
                            แผ่นดินไหวใกล้ประเทศไทย
                        </div>
                        <div id="eq-near" class="text-3xl sm:text-5xl font-extrabold text-orange-500 drop-shadow-sm">0</div>
                    </div>
                </div>

                <!-- ปุ่มไปยังแผนที่ -->
                <div class="card-actions justify-center mt-6">
                    <a href="../eq/eq.php" class="btn btn-primary btn-md w-full md:w-auto">🌏 ไปยังแผนที่</a>
                </div>
            </div>
        </div>

        <!-- Storm Card -->
        <div class="card bg-base-100 shadow-xl border border-gray-200 hover:shadow-2xl transition h-full">
            <div class="card-body h-full flex flex-col justify-between">
                <div>
                    <div class="flex items-center gap-4">
                        <img src="../../imgs/hurricane.png" alt="storm" class="w-14 h-14">
                        <h2 class="card-title text-xl font-bold text-gray-800">
                            พายุที่เข้าใกล้ประเทศไทย
                        </h2>
                    </div>

                    <!-- แถวข้อมูล -->
                    <div class="mt-4 space-y-2 text-sm" id="stormCard">
                        <div class="flex justify-between items-center p-2 rounded-lg hover:bg-gray-50 transition">
                            <span class="font-semibold text-gray-600">ชื่อ</span>
                            <span class="text-gray-800 font-bold" data-field="name">-</span>
                        </div>
                        <div class="flex justify-between items-center p-2 rounded-lg hover:bg-red-50 transition">
                            <span class="font-semibold text-gray-600">ระดับความรุนแรง</span>
                            <span class="text-red-600 font-bold" data-field="level">-</span>
                        </div>
                        <div class="flex justify-between items-center p-2 rounded-lg hover:bg-blue-50 transition">
                            <span class="font-semibold text-gray-600">ทิศทางการเคลื่อนตัว</span>
                            <span class="text-blue-600 font-semibold" data-field="direction">-</span>
                        </div>
                        <div class="flex justify-between items-center p-2 rounded-lg hover:bg-gray-50 transition">
                            <span class="font-semibold text-gray-600">วัน-เวลา</span>
                            <span class="text-gray-700" data-field="date">-</span>
                        </div>
                    </div>
                </div>

                <!-- ปุ่มไปยังแผนที่ -->
                <div class="card-actions justify-center mt-5">
                    <a class="btn btn-primary w-full md:w-auto" href="../storm/storm.php">🗺️ ไปยังแผนที่</a>
                </div>
            </div>
        </div>
    </div>

    <!-- Storm Path Section -->
    <div class="bg-white rounded-xl shadow-md p-6">
        <div class="flex items-center gap-2 mb-2">
            <img src="../../imgs/tornado.png" alt="" class="w-6 h-6">
            <span class="text-xl font-semibold text-[#0000CD]">เส้นทางพายุ</span>
        </div>
        <div class="divider my-2"></div>
        <div class="flex flex-col lg:flex-row gap-6 justify-center items-center">
            <div class="flex flex-col items-center">
                <img src="https://www.tropicalstormrisk.com/tracker/dynamic/images/E.png" alt="Storm Path E"
                    class="rounded-lg border border-gray-200 shadow w-full max-w-[600px]">
                <span class="mt-2 text-sm text-gray-500">เส้นทางพายุ (E)</span>
            </div>
            <div class="flex flex-col items-center">
                <img src="https://www.tropicalstormrisk.com/tracker/dynamic/images/W.png" alt="Storm Path W"
                    class="rounded-lg border border-gray-200 shadow w-full max-w-[600px]">
                <span class="mt-2 text-sm text-gray-500">เส้นทางพายุ (W)</span>
            </div>
        </div>
    </div>

    <!-- Radar Section -->
    <div class="bg-white rounded-xl shadow-md p-6">
        <div class="flex items-center gap-2 mb-2">
            <img src="../../imgs/radar.png" alt="" class="w-6 h-6">
            <span class="text-xl font-semibold text-[#0000CD]">เรดาร์</span>
        </div>
        <div class="divider my-2"></div>
        <div class="flex flex-col md:flex-row gap-6 justify-center items-center">
            <div class="flex flex-col items-center">
                <img src="https://satda.tmd.go.th/wp-content/uploads/data/radar_composite/max/composite_th_latest.gif"
                    alt="Radar 1" class="rounded-lg border border-gray-200 shadow w-full max-w-[450px]">
                <span class="mt-2 text-sm text-gray-500">เรดาร์ TMD</span>
            </div>
            <div class="flex flex-col items-center">
                <img src="https://live1.hii.or.th/product/latest/radar/plot/composite_radar.png"
                    alt="Radar 2" class="rounded-lg border border-gray-200 shadow w-full max-w-[400px]">
                <span class="mt-2 text-sm text-gray-500">เรดาร์ HII</span>
            </div>
        </div>
    </div>

    <!-- Floating Button -->
    <div class="fixed bottom-5 right-5">
        <button class="btn btn-lg btn-circle btn-primary">A</button>
    </div>
    <!-- axios -->
    <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
    <!-- Script เปิด/ปิดเมนู -->
    <script>
        const btn = document.getElementById('menu-btn');
        const menu = document.getElementById('menu');

        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });

        function scrollCards(direction) {
            const container = document.getElementById("cards-container");
            const cardWidth = container.querySelector("div").offsetWidth;
            container.scrollBy({
                left: direction * cardWidth,
                behavior: "smooth"
            });
        }
    </script>
    <script src="./script//home.js"></script>
</body>

</html>