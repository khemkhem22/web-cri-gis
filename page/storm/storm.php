<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>STORM TRACKING | G-EOC : CRI</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <!-- daisyUI -->
    <link href="https://cdn.jsdelivr.net/npm/daisyui@5" rel="stylesheet" type="text/css" />
    <!-- Roboto fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">
    <!-- Leaflet -->
    <link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css" />
    <script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
    <!-- Turf.js -->
    <script src="https://cdn.jsdelivr.net/npm/@turf/turf@6/turf.min.js"></script>
    <style>
        body {
            font-family: "Roboto", sans-serif;
        }

        #map {
            width: 100%;
            height: 490px;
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
                <img src="../../imgs/home.png" alt="home" class="w-6 h-6 max-sm:w-4 max-sm:h-4">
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
        ติดตามพายุ ที่กำลังเข้าหาประเทศไทย
    </div>
    <div id="map"></div>

    <script>
        // Toggle menu
        const menuBtn = document.getElementById('menu-btn');
        const menu = document.getElementById('menu');
        menuBtn.addEventListener('click', () => menu.classList.toggle('hidden'));

        // Initialize map
        const map = L.map('map').setView([16.6275, 100.0975], 5);

        const osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "© OpenStreetMap contributors"
        }).addTo(map);
        const satellite = L.tileLayer("https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}", {
            subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
            attribution: "© Google Satellite"
        });
        const terrain = L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
            attribution: "© OpenTopoMap contributors"
        });

        L.control.layers({
            OSM: osm,
            Satellite: satellite,
            Terrain: terrain
        }).addTo(map);

        // Layer พายุ
        const stormTrackLayer = L.layerGroup().addTo(map);

        // วาด Marker + Polygon + Polyline
        function markerStormTrack(stormTrackingData) {
            stormTrackLayer.clearLayers();
            const group = L.featureGroup(); // สำหรับ zoom to bounds

            stormTrackingData.forEach(storm => {
                const realLatLngs = [];
                const predictLatLngs = [];

                storm.path.forEach(point => {
                    const lat = parseFloat(point.latitude);
                    const lng = parseFloat(point.longitude);
                    const date = point.dateTimeTH;
                    const type = point.type;
                    const radius = point.area;
                    const isPredict = point.isPredictData;

                    const iconUrl = point.iconPath.startsWith('http') ? point.iconPath : "https://www.tmd.go.th" + point.iconPath;
                    const stormIcon = L.icon({
                        iconUrl,
                        iconSize: [30, 30],
                        iconAnchor: [15, 15],
                        popupAnchor: [0, -15]
                    });

                    const marker = L.marker([lat, lng], {
                            icon: stormIcon
                        })
                        .bindPopup(`<b>พายุ: ${storm.name}</b><br><b>วันที่:</b> ${date}<br><b>ประเภท:</b> ${type}`)
                        .addTo(stormTrackLayer);
                    group.addLayer(marker);

                    if (isPredict) {
                        const coords = turf.buffer(turf.point([lng, lat]), radius, {
                            units: 'meters'
                        }).geometry.coordinates[0].map(c => [c[1], c[0]]);
                        const polygon = L.polygon(coords, {
                                color: 'blue',
                                weight: 1,
                                fillOpacity: 0.3
                            })
                            .bindPopup(`<b>พายุพยากรณ์: ${storm.name}</b><br><b>วันที่:</b> ${date}<br><b>ประเภท:</b> ${type}<br><b>รัศมี:</b> ${radius} เมตร`)
                            .addTo(stormTrackLayer);
                        group.addLayer(polygon);
                        predictLatLngs.push([lat, lng]);
                    } else realLatLngs.push([lat, lng]);
                });

                if (realLatLngs.length > 1) {
                    const polylineReal = L.polyline(realLatLngs, {
                        color: 'black',
                        weight: 3
                    }).addTo(stormTrackLayer);
                    group.addLayer(polylineReal);
                }
                if (predictLatLngs.length && realLatLngs.length) {
                    const combinedPredictLine = [realLatLngs[realLatLngs.length - 1], ...predictLatLngs];
                    const polylinePredict = L.polyline(combinedPredictLine, {
                        color: 'blue',
                        weight: 3,
                        dashArray: '10,10'
                    }).addTo(stormTrackLayer);
                    group.addLayer(polylinePredict);
                }
            });

            // Zoom map to layer bounds
            if (group.getLayers().length > 0) map.fitBounds(group.getBounds(), {
                padding: [50, 50]
            });
        }

        // Load data from PHP
        async function loadStormData() {
            try {
                const res = await fetch("../../inc/getStormTrack.php");
                const data = await res.json();
                if (data && data.stormTrackingData) markerStormTrack(data.stormTrackingData);
            } catch (err) {
                console.error("Load storm error:", err);
            }
        }

        loadStormData();
    </script>
</body>

</html>