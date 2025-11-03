<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>WATER | G-EOC : CRI</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <!-- daisyUI -->
    <link href="https://cdn.jsdelivr.net/npm/daisyui@5" rel="stylesheet" type="text/css" />
    <!-- Roboto fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap"
        rel="stylesheet">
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
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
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

    <div class="flex flex-col md:flex-row ">
        <!-- Sidebar -->
        <aside class="w-full md:w-64 bg-base-100 shadow p-4 space-y-4">
            <div class="text-lg text-center font-bold text-primary border-b pb-2">
                ติดตามสถานการณ์น้ำ
            </div>
            <div class="card bg-base-100 shadow p-2">
                <div class="flex flex-row sm:flex-col flex-wrap gap-2 text-sm">
                    <label class="flex items-center gap-1 cursor-pointer">
                        <input type="checkbox" id="a1" class="checkbox checkbox-sm checkbox-primary">
                        เส้นแม่น้ำ
                    </label>
                    <label class="flex items-center gap-1 cursor-pointer">
                        <input type="checkbox" id="a2" class="checkbox checkbox-sm checkbox-primary">
                        ขอบเขตลุ่มน้ำ
                    </label>
                </div>
            </div>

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
                        <input type="radio" name="province" value="เชียงราย" checked class="radio radio-sm radio-primary">
                        เชียงราย
                    </label>
                </div>
            </div>

            <div class="card bg-base-100 shadow p-2">
                <div class="flex flex-col flex-wrap gap-2 text-sm">
                    <label class="flex items-center gap-1 cursor-pointer">
                        <input type="radio" name="situation" value="all" checked class="radio radio-sm radio-secondary">
                        ทั้งหมด <span class="badge badge-xs badge-info" id="count-all">0</span>
                    </label>
                    <label class="flex items-center gap-1 cursor-pointer">
                        <input type="radio" name="situation" value="1" class="radio radio-sm radio-secondary">
                        น้ำน้อยวิกฤต <span class="badge badge-xs badge-warning" id="count-1">0</span>
                    </label>
                    <label class="flex items-center gap-1 cursor-pointer">
                        <input type="radio" name="situation" value="2" class="radio radio-sm radio-secondary">
                        น้ำน้อย <span class="badge badge-xs badge-warning" id="count-2">0</span>
                    </label>
                    <label class="flex items-center gap-1 cursor-pointer">
                        <input type="radio" name="situation" value="3" class="radio radio-sm radio-secondary">
                        น้ำปกติ <span class="badge badge-xs badge-success" id="count-3">0</span>
                    </label>
                    <label class="flex items-center gap-1 cursor-pointer">
                        <input type="radio" name="situation" value="4" class="radio radio-sm radio-secondary">
                        น้ำมาก <span class="badge badge-xs badge-error" id="count-4">0</span>
                    </label>
                    <label class="flex items-center gap-1 cursor-pointer">
                        <input type="radio" name="situation" value="5" class="radio radio-sm radio-secondary">
                        น้ำล้นตลิ่ง <span class="badge badge-xs badge-error" id="count-5">0</span>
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
                    <h2 class="card-title text-[#0000CD] text-sm sm:text-base">สัดส่วนสถานการณ์น้ำ</h2>
                    <div class="chart-container">
                        <canvas id="pieChart"></canvas>
                    </div>
                </div>
            </div>

            <!-- Bar Chart -->
            <div class="card bg-base-100 shadow-xl">
                <div class="card-body p-3 sm:p-6">
                    <h2 class="card-title text-[#0000CD] text-sm sm:text-base">จำนวนสถานีตามระดับน้ำ</h2>
                    <div class="chart-container">
                        <canvas id="barChart"></canvas>
                    </div>
                </div>
            </div>
        </div>

        <!-- Table Section -->
        <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                    <h2 class="card-title text-[#0000CD]">ตารางข้อมูลสถานีวัดระดับน้ำ</h2>
                    <div class="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                        <select id="tableSituation" class="select select-bordered select-sm w-full sm:w-auto">
                            <option value="all">ทั้งหมด</option>
                            <option value="1">น้ำน้อยวิกฤต</option>
                            <option value="2">น้ำน้อย</option>
                            <option value="3">น้ำปกติ</option>
                            <option value="4">น้ำมาก</option>
                            <option value="5">น้ำล้นตลิ่ง</option>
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
                                <th class="hidden lg:table-cell">แม่น้ำ</th>
                                <th class="text-center">ระดับน้ำ</th>
                                <th class="text-center">สถานการณ์</th>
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
        let stationsData = [];
        let pieChart, barChart;
        let currentPage = 1;
        let rowsPerPage = 10;
        let filteredTableData = [];

        const legend = L.control({
            position: "bottomright"
        });
        legend.onAdd = function(map) {
            const div = L.DomUtil.create("div", "info legend p-2 bg-white rounded shadow");
            const levels = [1, 2, 3, 4, 5];
            const labels = ["น้ำน้อยวิกฤต", "น้ำน้อย", "น้ำปกติ", "น้ำมาก", "น้ำล้นตลิ่ง"];
            const colors = ["orange", "yellow", "green", "mediumblue", "red"];
            div.innerHTML = "<b>ระดับน้ำ</b><br>";
            for (let i = 0; i < levels.length; i++) {
                div.innerHTML += `<i style="background:${colors[i]}; width:16px; height:16px; display:inline-block; margin-right:5px;"></i>${labels[i]}<br>`;
            }
            return div;
        };
        legend.addTo(map);

        function getTrend(level) {
            let text = "-",
                color = "gray",
                emoji = "⚪";
            switch (level) {
                case 1:
                    text = "น้ำน้อยวิกฤต";
                    color = "orange";
                    emoji = "🔥";
                    break;
                case 2:
                    text = "น้ำน้อย";
                    color = "gold";
                    emoji = "🌞";
                    break;
                case 3:
                    text = "น้ำปกติ";
                    color = "green";
                    emoji = "💧";
                    break;
                case 4:
                    text = "น้ำมาก";
                    color = "blue";
                    emoji = "🌊";
                    break;
                case 5:
                    text = "น้ำล้นตลิ่ง";
                    color = "red";
                    emoji = "🚨";
                    break;
            }
            return {
                text,
                color,
                emoji
            };
        }

        async function loadWaterLevelData() {
            try {
                const res = await fetch("../../inc/getWaterLevel.php");
                const data = await res.json();
                stationsData = data.waterlevel_data.data;
                updateMarkers();
                updateCharts();
                updateTable();
            } catch (err) {
                console.error(err);
            }
        }

        function updateMarkers() {
            const selectedProvince = document.querySelector('input[name="province"]:checked').value;
            const selectedSituation = document.querySelector('input[name="situation"]:checked')?.value || "all";

            markers.forEach(m => map.removeLayer(m));
            markers = [];

            const counts = {
                all: 0,
                1: 0,
                2: 0,
                3: 0,
                4: 0,
                5: 0
            };

            stationsData.forEach(station => {
                const province = station.geocode.province_name.th;
                const level = station.situation_level || 0;

                if (selectedProvince === "0") return;
                if (selectedProvince !== "all" && province !== selectedProvince) return;

                if (level >= 1 && level <= 5) counts[level]++;
                counts.all++;

                if (selectedSituation !== "all" && level != parseInt(selectedSituation)) return;
                if (level < 1 || level > 5) return;

                const lat = station.station.tele_station_lat;
                const lng = station.station.tele_station_long;
                const trend = getTrend(level);

                const marker = L.circleMarker([lat, lng], {
                    radius: 8,
                    color: trend.color,
                    fillColor: trend.color,
                    fillOpacity: 0.7
                }).bindPopup(`
                    <div style="font-size:13px; line-height:1.4;">
                        <b>${station.station.tele_station_name.th}</b><br>
                        <table style="width:100%; border-collapse:collapse;">
                           <tr><td><b>แนวโน้ม</b></td><td><span style="color:${trend.color}; font-weight:bold;">${trend.emoji} ${trend.text}</span></td></tr>
                            <tr><td><b>รหัสสถานี</b></td><td>${station.station.tele_station_oldcode || "-"}</td></tr>
                            <tr><td><b>หน่วยงาน</b></td><td>${station.agency.agency_name.th || "-"}</td></tr>
                            <tr><td><b>ลุ่มน้ำ</b></td><td>${station.basin.basin_name.th || "-"}</td></tr>
                            <tr><td><b>แม่น้ำ</b></td><td>${station.river_name || "-"}</td></tr>
                            <tr><td><b>จังหวัด</b></td><td>${station.geocode.province_name.th || "-"}</td></tr>
                            <tr><td><b>อำเภอ</b></td><td>${station.geocode.amphoe_name.th || "-"}</td></tr>
                            <tr><td><b>ตำบล</b></td><td>${station.geocode.tumbon_name.th || "-"}</td></tr>
                            <tr><td><b>เวลา</b></td><td>${station.waterlevel_datetime || "-"}</td></tr>
                            <tr><td><b>ระดับน้ำ (MSL)</b></td><td>${station.waterlevel_msl || "-"} ม.</td></tr>
                            <tr><td><b>ก่อนหน้า</b></td><td>${station.waterlevel_msl_previous || "-"} ม.</td></tr>
                            <tr><td><b>การไหล</b></td><td>${station.discharge || "-"} m³/s</td></tr>
                            <tr><td><b>ปริมาณเก็บกัก</b></td><td>${station.storage_percent || "-"} %</td></tr>
                            <tr><td><b>ต่างจากตลิ่ง</b></td><td>${station.diff_wl_bank || "-"} (${station.diff_wl_bank_text || "-"})</td></tr>
                            <tr><td><b>พิกัด</b></td><td>${lat}, ${lng}</td></tr>
                        </table>
                    </div>
                `);

                marker.situation_level = level;
                markers.push(marker);
                marker.addTo(map);
            });

            document.getElementById("count-all").innerText = counts.all;
            for (let i = 1; i <= 5; i++) document.getElementById("count-" + i).innerText = counts[i];
        }

        function updateCharts() {
            const selectedProvince = document.querySelector('input[name="province"]:checked').value;
            const counts = {
                1: 0,
                2: 0,
                3: 0,
                4: 0,
                5: 0
            };

            stationsData.forEach(station => {
                const province = station.geocode.province_name.th;
                const level = station.situation_level;
                
                // กรองตามจังหวัด
                if (selectedProvince === "0") return;
                if (selectedProvince !== "all" && province !== selectedProvince) return;
                
                if (level >= 1 && level <= 5) counts[level]++;
            });

            const chartData = {
                labels: ['น้ำน้อยวิกฤต', 'น้ำน้อย', 'น้ำปกติ', 'น้ำมาก', 'น้ำล้นตลิ่ง'],
                datasets: [{
                    data: [counts[1], counts[2], counts[3], counts[4], counts[5]],
                    backgroundColor: ['#FF8C00', '#FFD700', '#32CD32', '#4169E1', '#DC143C']
                }]
            };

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
                        data: [counts[1], counts[2], counts[3], counts[4], counts[5]],
                        backgroundColor: ['#FF8C00', '#FFD700', '#32CD32', '#4169E1', '#DC143C']
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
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
            const tableSituation = document.getElementById('tableSituation').value;
            const tableRowsSelect = document.getElementById('tableRows').value;
            rowsPerPage = tableRowsSelect === 'all' ? 999999 : parseInt(tableRowsSelect);
            
            // กรองข้อมูลตามจังหวัดและสถานการณ์
            filteredTableData = stationsData.filter(s => {
                const province = s.geocode.province_name.th;
                const level = s.situation_level;
                
                if (level < 1 || level > 5) return false;
                
                // กรองตามจังหวัด
                if (selectedProvince === "0") return false;
                if (selectedProvince !== "all" && province !== selectedProvince) return false;
                
                // กรองตามสถานการณ์
                if (tableSituation === 'all') return true;
                return level == parseInt(tableSituation);
            });

            const totalItems = filteredTableData.length;
            const totalPages = Math.ceil(totalItems / rowsPerPage);
            
            // ตรวจสอบหน้าปัจจุบัน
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
                const trend = getTrend(station.situation_level);
                const globalIndex = startIndex + index + 1;
                const row = `
                    <tr class="hover:bg-base-200">
                        <td class="text-center">${globalIndex}</td>
                        <td class="font-medium">${station.station.tele_station_name.th || '-'}</td>
                        <td class="hidden md:table-cell">${station.geocode.province_name.th || '-'}</td>
                        <td class="hidden lg:table-cell">${station.river_name || '-'}</td>
                        <td class="text-center font-semibold">${station.waterlevel_msl || '-'} ม.</td>
                        <td class="text-center">
                            <span class="badge badge-sm" style="background-color:${trend.color}; color:white; border:none;">
                                ${trend.emoji} <span class="hidden sm:inline">${trend.text}</span>
                            </span>
                        </td>
                        <td class="text-center text-xs hidden sm:table-cell">${station.waterlevel_datetime ? station.waterlevel_datetime.substring(0, 16) : '-'}</td>
                    </tr>
                `;
                tbody.innerHTML += row;
            });

            // อัพเดทข้อมูลการแบ่งหน้า
            document.getElementById('tableInfo').textContent = `แสดง ${startIndex + 1}-${endIndex} จาก ${totalItems} รายการ`;
            document.getElementById('pageInfo').textContent = `หน้า ${currentPage}`;
            
            // จัดการปุ่ม
            document.getElementById('prevPage').disabled = currentPage === 1;
            document.getElementById('nextPage').disabled = currentPage === totalPages;
        }

        // Event Listeners สำหรับตาราง
        document.getElementById('tableSituation').addEventListener('change', () => {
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

        document.querySelectorAll('input[name="province"]').forEach(r => r.addEventListener("change", () => {
            updateMarkers();
            updateCharts();
            updateTable();
        }));
        document.querySelectorAll('input[name="situation"]').forEach(r => r.addEventListener("change", () => {
            updateMarkers();
        }));

        loadWaterLevelData();

        const btn = document.getElementById('menu-btn');
        const menu = document.getElementById('menu');
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
    </script>

</body>

</html>