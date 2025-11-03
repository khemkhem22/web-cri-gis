<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PM2.5 | G-EOC : CRI</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <!-- daisyUI -->
    <link href="https://cdn.jsdelivr.net/npm/daisyui@5" rel="stylesheet" type="text/css" />
    <!-- Roboto fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@100..900&display=swap" rel="stylesheet">
    <!-- Leaflet -->
    <link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css" />
    <script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
    <!-- Chart.js -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/3.9.1/chart.min.js"></script>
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
            #map {
                height: 490px;
            }
        }

        @media (min-width: 1920px) {
            #map {
                height: 710px;
            }
        }

        .chart-container {
            position: relative;
            height: 300px;
        }

        @media (max-width: 640px) {
            .chart-container {
                height: 250px;
            }
        }

        .table thead {
            position: sticky;
            top: 0;
            z-index: 10;
        }
    </style>
</head>

<body>
    <!-- Header -->
    <div class="flex justify-between items-center p-4 bg-white shadow-md h-[100px] max-sm:h-[80px]">
        <div class="flex items-center gap-3 max-sm:gap-2">
            <img src="../../imgs/chiang_cai.png" alt="logo" class="w-16 h-16 max-sm:w-12 max-sm:h-12">
            <div class="text-5xl font-bold text-[#0000CD] max-sm:text-3xl">G-EOC</div>
        </div>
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
        <div class="flex sm:hidden justify-center mb-2">
            <button id="menu-btn"
                class="px-3 py-2 border rounded text-[#0000CD] focus:outline-none flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <span>เมนู</span>
            </button>
        </div>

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
        <aside class="w-full md:w-64 bg-base-100 shadow p-4 space-y-4">
            <div class="text-lg text-center font-bold text-primary border-b pb-2">
                ติดตามสถานการณ์ PM2.5
            </div>

            <!-- จังหวัด -->
            <div class="card bg-base-100 shadow p-2">
                <div class="flex flex-row sm:flex-col flex-wrap gap-2 text-sm">
                    <label class="flex items-center gap-1 cursor-pointer">
                        <input type="radio" name="province" value="0" class="radio radio-sm radio-primary">
                        ปิด
                    </label>
                    <label class="flex items-center gap-1 cursor-pointer">
                        <input type="radio" name="province" value="all" class="radio radio-sm radio-primary">
                        ทั้งประเทศ
                    </label>
                    <label class="flex items-center gap-1 cursor-pointer">
                        <input type="radio" name="province" value="เชียงราย" class="radio radio-sm radio-primary" checked>
                        จังหวัดเชียงราย
                    </label>
                </div>
            </div>

            <!-- ระดับ PM2.5 -->
            <div class="card bg-base-100 shadow p-2">
                <div class="flex flex-col flex-wrap gap-2 text-sm">
                    <label class="flex items-center gap-1 cursor-pointer">
                        <input type="radio" name="pmlevel" value="all" checked class="radio radio-sm radio-primary">
                        ทั้งหมด <span class="badge badge-xs" style="background-color: #0ea5e9; color: white;" id="count-all">0</span>
                    </label>
                    <label class="flex items-center gap-1 cursor-pointer">
                        <input type="radio" name="pmlevel" value="0-15" class="radio radio-sm radio-primary">
                        ดีมาก<span class="badge badge-xs" style="background-color: #00E400; color: white;" id="count-best">0</span>
                    </label>
                    <label class="flex items-center gap-1 cursor-pointer">
                        <input type="radio" name="pmlevel" value="15.1-25" class="radio radio-sm radio-primary">
                        ดี<span class="badge badge-xs" style="background-color: #7CFC00; color: black;" id="count-good">0</span>
                    </label>
                    <label class="flex items-center gap-1 cursor-pointer">
                        <input type="radio" name="pmlevel" value="25.1-37.5" class="radio radio-sm radio-primary">
                        ปานกลาง<span class="badge badge-xs" style="background-color: #FFFF00; color: black;" id="count-moderate">0</span>
                    </label>
                    <label class="flex items-center gap-1 cursor-pointer">
                        <input type="radio" name="pmlevel" value="37.6-75" class="radio radio-sm radio-primary">
                        เริ่มมีผลต่อสุขภาพ<span class="badge badge-xs" style="background-color: #FFA500; color: white;" id="count-slight">0</span>
                    </label>
                    <label class="flex items-center gap-1 cursor-pointer">
                        <input type="radio" name="pmlevel" value="75.1-999" class="radio radio-sm radio-primary">
                        มีผลกระทบต่อสุขภาพ<span class="badge badge-xs" style="background-color: #FF0000; color: white;" id="count-unhealthy">0</span>
                    </label>
                </div>
            </div>
        </aside>

        <!-- Main content -->
        <main class="flex-1 p-4">
            <div id="map" class="w-full h-64 sm:h-96 md:h-full rounded-lg shadow border border-gray-200"></div>
        </main>
    </div>

    <!-- Charts and Table Section -->
    <div class="container mx-auto px-2 sm:px-4 py-4 space-y-4 sm:space-y-6">
        <!-- Charts Section -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <!-- Pie Chart -->
            <div class="card bg-base-100 shadow-xl">
                <div class="card-body p-3 sm:p-6">
                    <div class="chart-container">
                        <canvas id="pieChart"></canvas>
                    </div>
                </div>
            </div>

            <!-- Bar Chart -->
            <div class="card bg-base-100 shadow-xl">
                <div class="card-body p-3 sm:p-6">
                    <div class="chart-container">
                        <canvas id="barChart"></canvas>
                    </div>
                </div>
            </div>
        </div>

        <!-- Table Section -->
        <div class="card bg-base-100 shadow-xl">
            <div class="card-body p-3 sm:p-6">
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                    <h2 class="card-title text-[#0000CD] text-sm sm:text-base">ตารางข้อมูลสถานีวัด PM2.5</h2>
                    <div class="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                        <select id="tablePMLevel" class="select select-bordered select-sm w-full sm:w-auto">
                            <option value="all">ทั้งหมด</option>
                            <option value="0-15">ดีมาก (0-15.0)</option>
                            <option value="15.1-25">ดี (15.1-25.0)</option>
                            <option value="25.1-37.5">ปานกลาง (25.1-37.5)</option>
                            <option value="37.6-75">เริ่มมีผลต่อสุขภาพ (37.6-75.0)</option>
                            <option value="75.1-999">มีผลกระทบต่อสุขภาพ (>75.1)</option>
                        </select>
                        <select id="tableRows" class="select select-bordered select-sm w-full sm:w-auto">
                            <option value="10">แสดง 10 แถว</option>
                            <option value="20">แสดง 20 แถว</option>
                            <option value="50">แสดง 50 แถว</option>
                            <option value="all">แสดงทั้งหมด</option>
                        </select>
                    </div>
                </div>
                <div class="overflow-x-auto">
                    <table class="table table-zebra table-sm w-full">
                        <thead class="bg-[#0000CD] text-white sticky top-0">
                            <tr>
                                <th class="text-center">ลำดับ</th>
                                <th>ชื่อสถานี</th>
                                <th class="hidden md:table-cell">จังหวัด</th>
                                <th class="hidden lg:table-cell">อำเภอ</th>
                                <th class="text-center">ค่า PM2.5</th>
                                <th class="text-center">คุณภาพอากาศ</th>
                                <th class="text-center hidden sm:table-cell">เวลา</th>
                            </tr>
                        </thead>
                        <tbody id="tableBody">
                            <tr>
                                <td colspan="7" class="text-center">กำลังโหลดข้อมูล...</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="flex flex-col sm:flex-row justify-between items-center gap-2 mt-4">
                    <div class="text-sm text-gray-600" id="tableInfo">แสดง 0 จาก 0 รายการ</div>
                    <div class="join">
                        <button class="join-item btn btn-sm" id="prevPage">«</button>
                        <button class="join-item btn btn-sm" id="pageInfo">หน้า 1</button>
                        <button class="join-item btn btn-sm" id="nextPage">»</button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
        // Base Maps
        const osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "© OpenStreetMap contributors"
        });
        const satellite = L.tileLayer("https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}", {
            subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
            attribution: "© Google Satellite"
        });
        const terrain = L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
            attribution: "© OpenTopoMap contributors"
        });

        const map = L.map("map", {
            center: [19.91090695035411, 99.83812537200227],
            zoom: 8,
            layers: [osm]
        });

        const baseMaps = {
            "OSM": osm,
            "Satellite": satellite,
            "Terrain": terrain
        };
        L.control.layers(baseMaps).addTo(map);

        let markers = [];
        let pmData = [];
        let pieChart, barChart;
        let currentPage = 1;
        let rowsPerPage = 10;
        let filteredTableData = [];

        // Legend PM2.5
        const legend = L.control({
            position: "bottomright"
        });

        legend.onAdd = function(map) {
            const div = L.DomUtil.create("div", "info legend bg-white p-2 rounded shadow text-sm");
            const grades = [{
                    range: "0-15.0",
                    label: "ดีมาก",
                    color: "#00E400"
                },
                {
                    range: "15.1-25.0",
                    label: "ดี",
                    color: "#7CFC00"
                },
                {
                    range: "25.1-37.5",
                    label: "ปานกลาง",
                    color: "#FFFF00"
                },
                {
                    range: "37.6-75.0",
                    label: "เริ่มมีผลต่อสุขภาพ",
                    color: "#FFA500"
                },
                {
                    range: ">75.1",
                    label: "มีผลกระทบต่อสุขภาพ",
                    color: "#FF0000"
                }
            ];

            div.innerHTML = "<b>PM2.5 ระดับคุณภาพอากาศ</b><br>";
            grades.forEach(g => {
                div.innerHTML +=
                    `<div class="flex items-center gap-1">
                <i style="background:${g.color}; width:14px; height:14px; display:inline-block; border-radius:2px;"></i> 
                ${g.range} (${g.label})
             </div>`;
            });

            return div;
        };

        legend.addTo(map);

        // ฟังก์ชันแปลงค่า PM2.5 เป็นสีและความหมาย
        function getPM25Category(value) {
            if (value >= 0 && value <= 15.0) {
                return {
                    color: "#00E400",
                    meaning: "ดีมาก",
                    range: "0-15"
                };
            } else if (value >= 15.1 && value <= 25.0) {
                return {
                    color: "#7CFC00",
                    meaning: "ดี",
                    range: "15.1-25"
                };
            } else if (value >= 25.1 && value <= 37.5) {
                return {
                    color: "#FFFF00",
                    meaning: "ปานกลาง",
                    range: "25.1-37.5"
                };
            } else if (value >= 37.6 && value <= 75.0) {
                return {
                    color: "#FFA500",
                    meaning: "เริ่มมีผลต่อสุขภาพ",
                    range: "37.6-75"
                };
            } else if (value >= 75.1) {
                return {
                    color: "#FF0000",
                    meaning: "มีผลกระทบต่อสุขภาพ",
                    range: "75.1-999"
                };
            }
            return {
                color: "#808080",
                meaning: "ไม่มีข้อมูล",
                range: "unknown"
            };
        }

        async function loadPM25Data() {
            try {
                const res = await fetch("../../inc/getWeather.php");
                const data = await res.json();

                if (data.pm25 && data.pm25.data) {
                    pmData = data.pm25.data;
                    updateMarkers();
                    updateCharts();
                    updateTable();
                } else {
                    console.error("Invalid data structure:", data);
                }
            } catch (err) {
                console.error("Error loading PM2.5 data:", err);
            }
        }

        function updateMarkers() {
            const selectedProvince = document.querySelector('input[name="province"]:checked').value;
            const selectedPM = document.querySelector('input[name="pmlevel"]:checked')?.value || "all";

            markers.forEach(m => map.removeLayer(m));
            markers = [];

            const counts = {
                all: 0,
                "0-15": 0,
                "15.1-25": 0,
                "25.1-37.5": 0,
                "37.6-75": 0,
                "75.1-999": 0
            };

            pmData.forEach(station => {
                const province = station.geocode.province_name.th;
                const value = parseFloat(station.pm25_value);

                // ข้ามถ้าไม่มีค่า
                if (isNaN(value)) return;

                // คำนวณหมวดหมู่จากค่า PM2.5
                const category = getPM25Category(value);
                const color = category.color;
                const meaning = category.meaning;
                const range = category.range;

                // กรองตามจังหวัด
                if (selectedProvince === "0") return;
                if (selectedProvince !== "all" && province !== selectedProvince) return;

                // นับสถานีตามช่วงค่า
                counts.all++;
                if (counts.hasOwnProperty(range)) {
                    counts[range]++;
                }

                // กรองตามช่วงค่า PM2.5 ที่เลือก
                if (selectedPM !== "all" && range !== selectedPM) return;

                const lat = station.station.tele_station_lat;
                const lng = station.station.tele_station_long;
                const name = station.station.tele_station_name.th;
                const amphoe = station.geocode.amphoe_name.th;

                const marker = L.circleMarker([lat, lng], {
                    radius: 8,
                    color: color,
                    fillColor: color,
                    fillOpacity: 0.7
                }).bindPopup(
                    `<b>${name}</b><br>
                    จังหวัด: ${province}<br>
                    อำเภอ: ${amphoe}<br>
                    PM2.5: ${value}<br>
                    สถานะ: ${meaning}`
                );

                markers.push(marker);
                marker.addTo(map);
            });

            // อัพเดทตัวเลข
            document.getElementById("count-all").textContent = counts.all;
            document.getElementById("count-best").textContent = counts["0-15"];
            document.getElementById("count-good").textContent = counts["15.1-25"];
            document.getElementById("count-moderate").textContent = counts["25.1-37.5"];
            document.getElementById("count-slight").textContent = counts["37.6-75"];
            document.getElementById("count-unhealthy").textContent = counts["75.1-999"];
        }

        function updateCharts() {
            const selectedProvince = document.querySelector('input[name="province"]:checked').value;

            const counts = {
                "0-15": 0,
                "15.1-25": 0,
                "25.1-37.5": 0,
                "37.6-75": 0,
                "75.1-999": 0
            };

            pmData.forEach(station => {
                const province = station.geocode.province_name.th;
                const value = parseFloat(station.pm25_value);

                if (isNaN(value)) return;

                // ถ้าเลือก "ปิด" ไม่นับเลย
                if (selectedProvince === "0") return;

                // ถ้าเลือก "ทั้งประเทศ" นับทุกจังหวัด
                // ถ้าเลือกจังหวัดเฉพาะ นับเฉพาะจังหวัดนั้น
                if (selectedProvince !== "all" && province !== selectedProvince) return;

                const category = getPM25Category(value);
                const range = category.range;

                if (counts.hasOwnProperty(range)) {
                    counts[range]++;
                }
            });

            const chartData = {
                labels: ['ดีมาก (0-15)', 'ดี (15.1-25)', 'ปานกลาง (25.1-37.5)', 'เริ่มมีผลต่อสุขภาพ (37.6-75)', 'มีผลกระทบต่อสุขภาพ (>75.1)'],
                datasets: [{
                    data: [counts["0-15"], counts["15.1-25"], counts["25.1-37.5"], counts["37.6-75"], counts["75.1-999"]],
                    backgroundColor: ['#00E400', '#7CFC00', '#FFFF00', '#FFA500', '#FF0000']
                }]
            };

            // อัพเดทหัวข้อกราฟให้แสดงชื่อจังหวัด
            let chartTitle = 'สัดส่วนคุณภาพอากาศ PM2.5';
            let barTitle = 'จำนวนสถานีตามระดับ PM2.5';
            if (selectedProvince !== "all" && selectedProvince !== "0") {
                chartTitle += ` (${selectedProvince})`;
                barTitle += ` (${selectedProvince})`;
            } else if (selectedProvince === "all") {
                chartTitle += ' (ทั้งประเทศ)';
                barTitle += ' (ทั้งประเทศ)';
            }

            if (pieChart) pieChart.destroy();
            pieChart = new Chart(document.getElementById('pieChart'), {
                type: 'pie',
                data: chartData,
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        },
                        title: {
                            display: true,
                            text: chartTitle,
                            font: {
                                size: 14,
                                weight: 'bold'
                            }
                        }
                    }
                }
            });

            if (barChart) barChart.destroy();
            barChart = new Chart(document.getElementById('barChart'), {
                type: 'bar',
                data: {
                    labels: chartData.labels,
                    datasets: [{
                        label: 'จำนวนสถานี',
                        data: [counts["0-15"], counts["15.1-25"], counts["25.1-37.5"], counts["37.6-75"], counts["75.1-999"]],
                        backgroundColor: ['#00E400', '#7CFC00', '#FFFF00', '#FFA500', '#FF0000']
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        title: {
                            display: true,
                            text: barTitle,
                            font: {
                                size: 14,
                                weight: 'bold'
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                stepSize: 1
                            }
                        }
                    }
                }
            });
        }

        function updateTable() {
            const selectedProvince = document.querySelector('input[name="province"]:checked').value;
            const tablePMLevel = document.getElementById('tablePMLevel').value;
            const tableRowsSelect = document.getElementById('tableRows').value;
            rowsPerPage = tableRowsSelect === 'all' ? 999999 : parseInt(tableRowsSelect);

            // กรองข้อมูลตามจังหวัดและช่วงค่า PM
            filteredTableData = pmData.filter(s => {
                const province = s.geocode.province_name.th;
                const value = parseFloat(s.pm25_value);

                if (isNaN(value)) return false;

                const category = getPM25Category(value);
                const range = category.range;

                // กรองตามจังหวัด
                if (selectedProvince === "0") return false;
                if (selectedProvince !== "all" && province !== selectedProvince) return false;

                // กรองตามระดับ PM
                if (tablePMLevel === 'all') return true;
                return range === tablePMLevel;
            });

            const totalItems = filteredTableData.length;
            const totalPages = Math.ceil(totalItems / rowsPerPage);

            if (currentPage > totalPages) currentPage = totalPages || 1;

            const tbody = document.getElementById('tableBody');
            tbody.innerHTML = '';

            if (totalItems === 0) {
                tbody.innerHTML = '<tr><td colspan="7" class="text-center py-8">ไม่มีข้อมูล</td></tr>';
                document.getElementById('tableInfo').textContent = 'แสดง 0 จาก 0 รายการ';
                document.getElementById('pageInfo').textContent = 'หน้า 0';
                return;
            }

            const startIndex = (currentPage - 1) * rowsPerPage;
            const endIndex = Math.min(startIndex + rowsPerPage, totalItems);
            const pageData = filteredTableData.slice(startIndex, endIndex);

            pageData.forEach((station, index) => {
                const globalIndex = startIndex + index + 1;
                const value = parseFloat(station.pm25_value);
                const category = getPM25Category(value);
                const color = category.color;
                const meaning = category.meaning;

                const row = `
                    <tr class="hover:bg-base-200">
                        <td class="text-center">${globalIndex}</td>
                        <td class="font-medium">${station.station.tele_station_name.th || '-'}</td>
                        <td class="hidden md:table-cell">${station.geocode.province_name.th || '-'}</td>
                        <td class="hidden lg:table-cell">${station.geocode.amphoe_name.th || '-'}</td>
                        <td class="text-center font-semibold">${value.toFixed(1)}</td>
                        <td class="text-center">
                            <span class="badge badge-sm" style="background-color:${color}; color:white; border:none;">
                                <span class="hidden sm:inline">${meaning}</span>
                            </span>
                        </td>
                        <td class="text-center text-xs hidden sm:table-cell">${station.pm25_datetime ? station.pm25_datetime.substring(0, 16) : '-'}</td>
                    </tr>
                `;
                tbody.innerHTML += row;
            });

            document.getElementById('tableInfo').textContent = `แสดง ${startIndex + 1}-${endIndex} จาก ${totalItems} รายการ`;
            document.getElementById('pageInfo').textContent = `หน้า ${currentPage}`;

            document.getElementById('prevPage').disabled = currentPage === 1;
            document.getElementById('nextPage').disabled = currentPage === totalPages;
        }

        // Event Listeners
        document.getElementById('tablePMLevel').addEventListener('change', () => {
            currentPage = 1;
            updateTable();
        });

        document.getElementById('tableRows').addEventListener('change', () => {
            currentPage = 1;
            updateTable();
        });

        document.getElementById('prevPage').addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                updateTable();
            }
        });

        document.getElementById('nextPage').addEventListener('click', () => {
            const totalPages = Math.ceil(filteredTableData.length / rowsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                updateTable();
            }
        });

        document.querySelectorAll('input[name="province"]').forEach(r => {
            r.addEventListener("change", () => {
                updateMarkers();
                updateCharts();
                updateTable();
            });
        });

        document.querySelectorAll('input[name="pmlevel"]').forEach(r => {
            r.addEventListener("change", updateMarkers);
        });

        loadPM25Data();

        const btn = document.getElementById('menu-btn');
        const menu = document.getElementById('menu');
        btn.addEventListener('click', () => menu.classList.toggle('hidden'));
    </script>
</body>

</html>