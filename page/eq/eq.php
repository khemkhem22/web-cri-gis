<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>EARTHQUAKE | G-EOC : CRI</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <!-- daisyUI -->
    <link href="https://cdn.jsdelivr.net/npm/daisyui@5" rel="stylesheet" type="text/css" />
    <!-- Roboto fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">
    <!-- Leaflet -->
    <link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css" />
    <script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
    <style>
        body {
            font-family: "Roboto", sans-serif;
        }

        #map {
            width: 100%;
            height: 490px;
        }

        .legend {
            line-height: 1.5em;
            color: #333;
            font-size: 14px;
        }

        .legend input {
            margin-right: 4px;
        }

        .legend i {
            width: 16px;
            height: 16px;
            float: left;
            margin-right: 6px;
            opacity: 0.8;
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
        <!-- <div>
            <a href="../login/login.php"
                class="flex items-center gap-2 bg-[#0000CD] text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition duration-300 max-sm:px-3 max-sm:py-1 max-sm:gap-1">
                <img src="../../imgs/user.png" alt="login" class="w-6 h-6 max-sm:w-4 max-sm:h-4">
                <span class="text-lg max-sm:text-sm">Login</span>
            </a>
        </div> -->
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

    <!-- Map -->
    <div class="text-lg font-bold text-primary pl-2">
        ติดตามแผ่นดินไหว 24 ชม.
    </div>
    <div id="map"></div>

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

        // สร้าง Map
        const map = L.map("map", {
            center: [15.8700, 100.9925],
            zoom: 5,
            layers: [osm] // Default layer
        });

        // Layer Control ให้สลับแผนที่
        const baseMaps = {
            "OSM": osm,
            "Satellite": satellite,
            "Terrain": terrain
        };
        L.control.layers(baseMaps).addTo(map);

        let markers = [];
        let eqData = [];

        // ฟังก์ชันเลือกสีตาม magnitude
        function getColor(mag) {
            if (mag < 3) return "#2ECC71"; // เขียว
            else if (mag < 4) return "#F1C40F"; // เหลือง
            else if (mag < 5) return "#E67E22"; // ส้ม
            else if (mag < 6) return "#E74C3C"; // แดง
            else return "#8E44AD"; // ม่วงเข้ม
        }

        // โหลดข้อมูลแผ่นดินไหว
        async function loadEarthquakeData() {
            try {
                const res = await fetch("../../inc/getEarthquakes24h.php");
                const data = await res.json();
                eqData = data;
                updateMarkers();
            } catch (err) {
                console.error("Load error:", err);
            }
        }

        function updateMarkers() {
            // clear markers
            markers.forEach(m => map.removeLayer(m));
            markers = [];

            eqData.forEach(eq => {
                const {
                    magnitude,
                    lat,
                    long,
                    popupContent
                } = eq;

                const marker = L.circleMarker([lat, long], {
                    radius: 8, // ✅ ขนาดเท่ากันทุกจุด
                    color: getColor(magnitude),
                    fillColor: getColor(magnitude),
                    fillOpacity: 0.8
                }).bindPopup(popupContent);

                markers.push(marker);
                marker.addTo(map);
            });
        }

        // Legend ตามสี
        const legend = L.control({
            position: "bottomright"
        });
        legend.onAdd = function() {
            const div = L.DomUtil.create("div", "legend bg-white p-3 rounded shadow");

            const grades = [{
                    label: "M < 3",
                    color: "#2ECC71"
                },
                {
                    label: "3 ≤ M < 4",
                    color: "#F1C40F"
                },
                {
                    label: "4 ≤ M < 5",
                    color: "#E67E22"
                },
                {
                    label: "5 ≤ M < 6",
                    color: "#E74C3C"
                },
                {
                    label: "M ≥ 6",
                    color: "#8E44AD"
                }
            ];

            div.innerHTML = `<b>แผ่นดินไหว 24 ชั่วโมง</b><br>`;
            grades.forEach(g => {
                div.innerHTML += `
                <i style="background:${g.color}; width:14px; height:14px; border-radius:50%; display:inline-block; margin-right:6px;"></i>
                ${g.label}<br>
            `;
            });

            return div;
        };

        legend.addTo(map);

        loadEarthquakeData();
    </script>

</body>

</html>