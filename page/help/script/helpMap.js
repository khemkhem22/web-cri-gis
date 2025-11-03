// เพิ่มที่ต้นไฟล์
class LoadingManager {
  constructor() {
    this.screen = document.getElementById("loadingScreen");
    this.progressBar = document.getElementById("progressBar");
    this.statusText = document.getElementById("loadingStatus");
    this.totalSteps = 18;
    this.completedSteps = 0;
  }

  updateProgress(message) {
    this.completedSteps++;
    const percentage = (this.completedSteps / this.totalSteps) * 100;
    this.progressBar.style.width = percentage + "%";
    this.statusText.textContent = message;
  }

  complete() {
    this.progressBar.style.width = "100%";
    this.statusText.textContent = "เสร็จสมบูรณ์!";

    setTimeout(() => {
      this.screen.classList.add("fade-out");
      setTimeout(() => {
        this.screen.style.display = "none";
      }, 500);
    }, 500);
  }
}

const loadingManager = new LoadingManager();

// ===================================
// CONSTANTS & CONFIGURATION
// ===================================
const MAP_CONFIG = {
  initialView: [19.9, 99.8],
  initialZoom: 9,
  searchZoom: 16,
};

const COLORS = {
  male: "blue",
  female: "pink",
  default: "gray",
  diabetes: { border: "#0080ff", fill: "#00bfff" },
  hypertension: { border: "red", fill: "#ff6666" },
  heart: { border: "purple", fill: "#cc66ff" },
  chronic: { border: "brown", fill: "#996633" },
  bedridden: { border: "#333", fill: "#666" },
  dialysis: { border: "teal", fill: "#00cccc" },
  other: { border: "orange", fill: "#ff9933" },
  psychiatric: { border: "black", fill: "#999999" },
  pregnant: { border: "pink", fill: "#ff99cc" },
  postpartum: { border: "#ff33cc", fill: "#ff99ff" },
};

const PM25_LEVELS = {
  1: { max: 15.0, color: "#90EE90", name: "ดีมาก" }, // เขียว
  2: { max: 25.0, color: "#ADFF2F", name: "ดี" }, // เขียวมะนาว
  3: { max: 37.5, color: "#FFD700", name: "ปานกลาง" }, // เหลือง
  4: { max: 75.0, color: "#FFA500", name: "เริ่มมีผลต่อสุขภาพ" }, // ส้ม
  5: { max: Infinity, color: "#DC143C", name: "มีผลกระทบต่อสุขภาพ" }, // แดง
  0: { color: "#CCCCCC", name: "ไม่มีข้อมูล" },
};
const WATER_SITUATION_LEVELS = {
  1: { color: "#90EE90", name: "ปกติ", icon: "💧" }, // เขียว
  2: { color: "#ADFF2F", name: "เฝ้าระวัง", icon: "⚠️" }, // เขียวมะนาว
  3: { color: "#FFD700", name: "น้ำเริ่มสูง", icon: "🌊" }, // เหลือง
  4: { color: "#FFA500", name: "น้ำสูงมาก", icon: "⚠️🌊" }, // ส้ม
  5: { color: "#DC143C", name: "วิกฤต (ล้นตลิ่ง)", icon: "🚨" }, // แดง
  0: { color: "#CCCCCC", name: "ไม่มีข้อมูล", icon: "❓" },
};

const EARTHQUAKE_LEVELS = {
  1: { max: 2.0, color: "#90EE90", name: "แผ่นดินไหวเล็กน้อย", radius: 5 }, // เขียว
  2: { max: 3.0, color: "#ADFF2F", name: "แผ่นดินไหวเล็ก", radius: 8 }, // เขียวมะนาว
  3: { max: 4.0, color: "#FFD700", name: "แผ่นดินไหวปานกลาง", radius: 10 }, // เหลือง
  4: { max: 5.0, color: "#FFA500", name: "แผ่นดินไหวรุนแรง", radius: 12 }, // ส้ม
  5: {
    max: Infinity,
    color: "#DC143C",
    name: "แผ่นดินไหวรุนแรงมาก",
    radius: 15,
  }, // แดง
};

// ===================================
// MAP INITIALIZATION
// ===================================
const map = L.map("map").setView(
  MAP_CONFIG.initialView,
  MAP_CONFIG.initialZoom
);

// Base Maps
const baseMaps = {
  "OSM Standard": L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors",
    }
  ).addTo(map),
  "OSM HOT": L.tileLayer(
    "https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png",
    {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors, HOT",
    }
  ),
  "Topo Map": L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
    maxZoom: 17,
    attribution: "Map data: &copy; OpenStreetMap contributors, SRTM",
  }),
  "Esri World Imagery": L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    { attribution: "Tiles &copy; Esri" }
  ),
};

// Base Maps Control
const baseLayersControl = L.control
  .layers(baseMaps, null, {
    position: "topright",
    collapsed: true,
  })
  .addTo(map);

const baseControlElement = baseLayersControl.getContainer();
baseControlElement.classList.add("base-layers-control");

// ===================================
// STATE MANAGEMENT
// ===================================
const state = {
  healthSurveyData: [],
  poiData: [],
  userPosition: null,
  currentRouteMarker: null,
  routingControl: null,
  routeLine: null,
  arrowDecorator: null,
  waterLevelData: [],
  earthquakeFaultData: [],
  earthquakeEventData: [],
  earthquakeHistoricalData: [], // ⭐ เพิ่มใหม่
};

const layers = {
  poi: L.layerGroup(),
  healthSurvey: L.layerGroup(),
  diabetes: L.layerGroup(),
  hypertension: L.layerGroup(),
  heart: L.layerGroup(),
  chronic: L.layerGroup(),
  bedridden: L.layerGroup(),
  dialysis: L.layerGroup(),
  otherDisease: L.layerGroup(),
  psychiatric: L.layerGroup(),
  pregnant: L.layerGroup(),
  postpartum: L.layerGroup(),
  provHealthFacilities: L.geoJSON(null),
  prov: L.geoJSON(null),
  amp: L.geoJSON(null),
  tmb: L.geoJSON(null),
  healthcare: L.layerGroup(),
  pm25: L.layerGroup(),
  hexGrid: null,
  healthSurveyHexgrid: null,
  pm25HealthRiskHexgrid: null,
  waterLevel: L.layerGroup(),
  waterLevelHexgrid: null,
  earthquakeFaults: L.layerGroup(),
  earthquake24h: L.layerGroup(), // ⭐ เปลี่ยนชื่อจาก earthquakeEvents
  earthquakeHistorical: L.layerGroup(), // ⭐ เพิ่มใหม่
  earthquakeHistoricalHexgrid: null, // ⭐ เพิ่มใหม่
  earthquakeComprehensiveRiskHexgrid: null, // ⭐ เปลี่ยนชื่อจาก earthquakeRiskHexgrid
};

const markers = {
  poi: {},
  health: {},
};

// ===================================
// DOM ELEMENTS
// ===================================
const elements = {
  layerSelect: document.getElementById("layerSelect"),
  agencySelect: document.getElementById("agencySelect"),
  locationSelect: document.getElementById("locationSelect"),
  searchBtn: document.getElementById("searchBtn"),
  resetBtn: document.getElementById("resetBtn"),
  checkboxes: {
    poi: document.getElementById("poi"),
    healthSurvey: document.getElementById("HealthSurvey"),
    prov: document.getElementById("prov"),
    amp: document.getElementById("amp"),
    tmb: document.getElementById("tmb"),
    healthcare: document.getElementById("Healthcare"),
    healthFacilities: document.getElementById("healthPromotingHospital"),
    healthSurveyHexgrid: document.getElementById("HealthSurveyHexgrid"),
  },
};

// ===================================
// GEOLOCATION
// ===================================
function initGeolocation() {
  if (!navigator.geolocation) {
    console.warn("เบราว์เซอร์ไม่รองรับ Geolocation");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      state.userPosition = L.latLng(pos.coords.latitude, pos.coords.longitude);
      console.log("ตำแหน่งผู้ใช้:", state.userPosition);
    },
    (err) => console.warn("ไม่สามารถรับตำแหน่งผู้ใช้ได้:", err.message)
  );
}

// ===================================
// POPUP CREATION
// ===================================
function createPopupContent(props, layerType) {
  const isCurrentMarker =
    state.currentRouteMarker &&
    state.currentRouteMarker.properties.gid === props.gid;
  const buttonLabel = isCurrentMarker ? "ปิดเส้นทาง" : "หาเส้นทาง";

  let content = '<div style="max-width: 250px;">';

  if (layerType === "health") {
    content += `
      <strong>ชื่อ:</strong> ${props.title || ""} ${props.name || "-"}<br>
      <strong>อายุ:</strong> ${props.age || "-"} ปี<br>
      <strong>สิทธิ์รักษา:</strong> ${props.health_rights || "-"}<br>
      <strong>เบอร์โทร:</strong> ${props.tel || "-"}<br>
      <strong>หน่วยงาน:</strong> ${props.agency || "-"}<br>
      <strong>โรค:</strong>
      ${props.hypertension === "yes" ? "ความดันโลหิตสูง " : ""}
      ${props.diabetes === "yes" ? "เบาหวาน " : ""}
      ${props.heart_disease === "yes" ? "โรคหัวใจ " : ""}
      ${
        props.other_disease && props.other_disease !== "no"
          ? props.other_disease
          : ""
      }<br>
      ${
        props.photo
          ? `<img src="${props.photo}" style="width: 100%; margin-top: 5px;">`
          : ""
      }
    `;
  } else if (layerType === "poi") {
    content += `
      <strong>ชื่อจุด:</strong> ${props.name || "ไม่มีข้อมูล"}<br>
      <strong>หน่วยงาน:</strong> ${props.agency || "-"}<br>
      <strong>วันที่เพิ่ม:</strong> ${props.created_at || "-"}<br>
      ${
        props.photo
          ? `<img src="${props.photo}" style="width: 100%; margin-top: 5px;">`
          : ""
      }
    `;
  }

  content += `<br>
                <div>
                  <button 
                    class="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-2 px-4 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-transform duration-300"
                    onclick="toggleRoute('${props.gid}', '${layerType}')">
                    ${buttonLabel}
                  </button>
                </div>
                `;
  return content;
}

// ===================================
// MARKER CREATION
// ===================================
function getMarkerColor(title) {
  if (title === "นาย") return COLORS.male;
  if (title === "นาง" || title === "นางสาว") return COLORS.female;
  return COLORS.default;
}

function createCircleMarker(coords, props, layerType) {
  const markerColor = getMarkerColor(props.title);

  const circleMarker = L.circleMarker([coords[1], coords[0]], {
    radius: 10,
    color: markerColor,
    fillColor: markerColor,
    weight: 1,
    opacity: 1,
    fillOpacity: 0.8,
  });

  circleMarker.properties = props;
  circleMarker.bindPopup(createPopupContent(props, layerType));

  circleMarker.on("popupopen", () => {
    circleMarker.setPopupContent(
      createPopupContent(circleMarker.properties, layerType)
    );
  });

  return circleMarker;
}

function createPoiMarker(coords, props) {
  const marker = L.marker([coords[1], coords[0]], {
    icon: L.icon({
      iconUrl: "../../imgs/location.png",
      iconSize: [30, 30],
    }),
  });

  marker.properties = props;
  marker.bindPopup(createPopupContent(props, "poi"));

  marker.on("popupopen", () => {
    marker.setPopupContent(createPopupContent(marker.properties, "poi"));
  });

  return marker;
}

// ===================================
// DATA LOADING
// ===================================
async function loadHealthSurveyData() {
  try {
    const response = await axios.get("./inc/getHealthSurvey.php");
    state.healthSurveyData = response.data;
    console.log("Health Survey Data:", state.healthSurveyData);

    state.healthSurveyData.features.forEach((feature) => {
      const coords = feature.geometry.coordinates;
      const props = feature.properties;
      props.gid = props.gid || feature.id || Math.random();

      const circleMarker = createCircleMarker(coords, props, "health");
      circleMarker.addTo(layers.healthSurvey);
      markers.health[props.gid] = circleMarker;
    });
  } catch (error) {
    console.error("Error loading health survey data:", error);
  }
}

async function loadPoiData() {
  try {
    const response = await axios.get("./inc/getPoi.php");
    state.poiData = response.data;
    console.log("POI Data:", state.poiData);

    state.poiData.features.forEach((feature) => {
      const coords = feature.geometry.coordinates;
      const props = feature.properties;
      props.gid = props.gid || feature.id || Math.random();

      const marker = createPoiMarker(coords, props);
      marker.addTo(layers.poi);
      markers.poi[props.gid] = marker;
    });
  } catch (error) {
    console.error("Error loading POI data:", error);
  }
}

// ===================================
// DISEASE LAYER CREATION
// ===================================
async function loadDiseaseData() {
  try {
    const response = await axios.get("./inc/getHealthSurvey.php");
    const data = response.data;

    const diseasePoints = {
      diabetes: [],
      hypertension: [],
      heart: [],
      chronic: [],
      bedridden: [],
      dialysis: [],
      other: [],
      psychiatric: [],
      pregnant: [],
      postpartum: [],
    };

    data.features.forEach((f) => {
      const p = f.properties;
      const [lon, lat] = f.geometry.coordinates;

      const addMarker = (condition, layer, color, label, points) => {
        if (condition) {
          layer.addLayer(
            L.circleMarker([lat, lon], {
              radius: 8,
              color: color.border,
              fillColor: color.fill,
              fillOpacity: 0.8,
            }).bindPopup(`👤 ${p.name}<br>${label}`)
          );
          points.push([lat, lon, 1]);
        }
      };

      addMarker(
        p.diabetes === "yes",
        layers.diabetes,
        COLORS.diabetes,
        "เบาหวาน",
        diseasePoints.diabetes
      );
      addMarker(
        p.hypertension === "yes",
        layers.hypertension,
        COLORS.hypertension,
        "ความดัน",
        diseasePoints.hypertension
      );
      addMarker(
        p.heart_disease === "yes",
        layers.heart,
        COLORS.heart,
        "โรคหัวใจ",
        diseasePoints.heart
      );
      addMarker(
        p.chronic_disease === "yes",
        layers.chronic,
        COLORS.chronic,
        "โรคเรื้อรัง",
        diseasePoints.chronic
      );
      addMarker(
        p.bedridden === "yes",
        layers.bedridden,
        COLORS.bedridden,
        "ผู้ป่วยติดเตียง",
        diseasePoints.bedridden
      );
      addMarker(
        p.dialysis === "yes",
        layers.dialysis,
        COLORS.dialysis,
        "ฟอกไต",
        diseasePoints.dialysis
      );
      addMarker(
        p.other_disease === "yes",
        layers.otherDisease,
        COLORS.other,
        "โรคอื่นๆ",
        diseasePoints.other
      );
      addMarker(
        p.is_psychiatric === "t",
        layers.psychiatric,
        COLORS.psychiatric,
        "จิตเวช",
        diseasePoints.psychiatric
      );
      addMarker(
        p.is_pregnant === "t",
        layers.pregnant,
        COLORS.pregnant,
        "ตั้งครรภ์",
        diseasePoints.pregnant
      );
      addMarker(
        p.is_postpartum === "t",
        layers.postpartum,
        COLORS.postpartum,
        "หลังคลอด",
        diseasePoints.postpartum
      );
    });

    function getColor(value, max) {
      const ratio = value / max;
      if (value === 0) return "#ffffff00"; // โปร่งใส
      else if (ratio > 0.75) return "#DC143C"; // แดง
      else if (ratio > 0.5) return "#FF4500"; // แดงส้ม
      else if (ratio > 0.25) return "#FFA500"; // ส้ม
      else return "#FFD700"; // เหลือง
    }

    const hexLayers = {};

    Object.keys(diseasePoints).forEach((key) => {
      const points = diseasePoints[key];

      if (points.length === 0) return;

      const fc = turf.featureCollection(
        points.map((pt) => turf.point([pt[1], pt[0]]))
      );

      const bbox = turf.bbox(fc);
      const hexGrid = turf.hexGrid(bbox, 1, { units: "kilometers" });

      hexGrid.features.forEach((cell) => {
        let count = 0;
        points.forEach((pt) => {
          const p = turf.point([pt[1], pt[0]]);
          if (turf.booleanPointInPolygon(p, cell)) count++;
        });
        cell.properties.count = count;
      });

      const filteredHex = turf.featureCollection(
        hexGrid.features.filter((f) => f.properties.count > 0)
      );

      hexLayers[key] = L.geoJSON(filteredHex, {
        style: (f) => ({
          fillColor: getColor(f.properties.count),
          color: "gray",
          weight: 1,
          fillOpacity: 0.6,
        }),
        onEachFeature: (feature, layer) => {
          layer.bindPopup(`${key}: ${feature.properties.count} ราย`);
        },
      });
    });

    return hexLayers;
  } catch (error) {
    console.error("Error loading disease data:", error);
    return {};
  }
}

// ===================================
// ROUTING
// ===================================
function clearRoute() {
  if (state.routingControl) {
    map.removeControl(state.routingControl);
    state.routingControl = null;
  }
  if (state.routeLine) {
    map.removeLayer(state.routeLine);
    state.routeLine = null;
  }
  if (state.arrowDecorator) {
    map.removeLayer(state.arrowDecorator);
    state.arrowDecorator = null;
  }
}

function hideOtherMarkers(targetMarker) {
  Object.values(markers.poi).forEach((m) => {
    if (m !== targetMarker && map.hasLayer(m)) map.removeLayer(m);
  });
  Object.values(markers.health).forEach((m) => {
    if (m !== targetMarker && map.hasLayer(m)) map.removeLayer(m);
  });
}

function showAllMarkers() {
  if (elements.checkboxes.poi.checked) {
    Object.values(markers.poi).forEach((m) => {
      if (!map.hasLayer(m)) map.addLayer(m);
    });
  }
  if (elements.checkboxes.healthSurvey.checked) {
    Object.values(markers.health).forEach((m) => {
      if (!map.hasLayer(m)) map.addLayer(m);
    });
  }
}

function toggleRoute(gid, layerType) {
  const marker = layerType === "poi" ? markers.poi[gid] : markers.health[gid];

  if (!marker) {
    alert("ไม่พบ marker");
    return;
  }

  if (
    state.currentRouteMarker &&
    state.currentRouteMarker.properties.gid === gid
  ) {
    clearRoute();
    state.currentRouteMarker = null;
    marker.setPopupContent(createPopupContent(marker.properties, layerType));
    showAllMarkers();
    marker.openPopup();
    return;
  }

  clearRoute();

  if (!state.userPosition) {
    alert("ไม่สามารถหาเส้นทางได้เนื่องจากไม่ทราบตำแหน่งของคุณ");
    return;
  }

  state.routingControl = L.Routing.control({
    waypoints: [state.userPosition, marker.getLatLng()],
    routeWhileDragging: false,
    createMarker: () => null,
    show: true,
    addWaypoints: false,
  }).addTo(map);

  state.routingControl.on("routesfound", (e) => {
    const coordinates = e.routes[0].coordinates;

    state.routeLine = L.polyline(coordinates, {
      color: "blue",
      weight: 5,
    }).addTo(map);

    state.arrowDecorator = L.polylineDecorator(state.routeLine, {
      patterns: [
        {
          offset: 25,
          repeat: 50,
          symbol: L.Symbol.arrowHead({
            pixelSize: 15,
            polygon: true,
            pathOptions: { stroke: true, color: "blue", weight: 3 },
          }),
        },
      ],
    }).addTo(map);

    hideOtherMarkers(marker);
    map.fitBounds(L.latLngBounds(coordinates), { padding: [50, 50] });
  });

  state.currentRouteMarker = marker;
  marker.setPopupContent(createPopupContent(marker.properties, layerType));
  setTimeout(() => marker.openPopup(), 600);
}

window.toggleRoute = toggleRoute;

// ===================================
// UI CONTROLS
// ===================================
function updateLayerOptions() {
  elements.layerSelect.innerHTML = '<option value="">เลือกชั้นข้อมูล</option>';

  if (elements.checkboxes.poi.checked) {
    const option = document.createElement("option");
    option.value = "poi";
    option.textContent = "POI";
    elements.layerSelect.appendChild(option);
  }

  if (elements.checkboxes.healthSurvey.checked) {
    const option = document.createElement("option");
    option.value = "health";
    option.textContent = "Health Survey";
    elements.layerSelect.appendChild(option);
  }

  elements.agencySelect.innerHTML = '<option value="">เลือก agency</option>';
  elements.locationSelect.innerHTML = '<option value="">เลือกจุด</option>';
}

function setupEventListeners() {
  elements.checkboxes.poi.addEventListener("change", (e) => {
    e.target.checked ? map.addLayer(layers.poi) : map.removeLayer(layers.poi);
    updateLayerOptions();
  });

  elements.checkboxes.healthSurvey.addEventListener("change", (e) => {
    e.target.checked
      ? map.addLayer(layers.healthSurvey)
      : map.removeLayer(layers.healthSurvey);
    updateLayerOptions();
  });

  elements.layerSelect.addEventListener("change", () => {
    const layer = elements.layerSelect.value;
    elements.agencySelect.innerHTML = '<option value="">เลือก agency</option>';
    elements.locationSelect.innerHTML = '<option value="">เลือกจุด</option>';

    const data =
      layer === "poi"
        ? state.poiData.features
        : state.healthSurveyData.features;
    const agencies = [...new Set(data.map((f) => f.properties.agency))];

    agencies.forEach((agency) => {
      const option = document.createElement("option");
      option.value = agency;
      option.textContent = agency;
      elements.agencySelect.appendChild(option);
    });
  });

  elements.agencySelect.addEventListener("change", () => {
    const layer = elements.layerSelect.value;
    const selectedAgency = elements.agencySelect.value;
    elements.locationSelect.innerHTML = '<option value="">เลือกจุด</option>';

    const data =
      layer === "poi"
        ? state.poiData.features
        : state.healthSurveyData.features;
    const filtered = data.filter((f) => f.properties.agency === selectedAgency);

    filtered.forEach((f) => {
      const option = document.createElement("option");
      option.value = f.properties.gid;
      option.textContent = f.properties.name || f.properties.title || "-";
      elements.locationSelect.appendChild(option);
    });
  });

  elements.searchBtn.addEventListener("click", () => {
    const layer = elements.layerSelect.value;
    const gid = elements.locationSelect.value;

    if (!layer || !gid) {
      alert("กรุณาเลือกให้ครบ");
      return;
    }

    const layerEnabled =
      (layer === "poi" && elements.checkboxes.poi.checked) ||
      (layer === "health" && elements.checkboxes.healthSurvey.checked);

    if (!layerEnabled) {
      alert("กรุณาเปิดชั้นข้อมูลก่อนค้นหา");
      return;
    }

    const marker = layer === "poi" ? markers.poi[gid] : markers.health[gid];
    if (marker) {
      map.setView(marker.getLatLng(), MAP_CONFIG.searchZoom);
      marker.openPopup();
    }
  });

  elements.resetBtn.addEventListener("click", () => {
    elements.layerSelect.value = "";
    elements.agencySelect.innerHTML = '<option value="">เลือก agency</option>';
    elements.locationSelect.innerHTML = '<option value="">เลือกจุด</option>';
    map.setView(MAP_CONFIG.initialView, MAP_CONFIG.initialZoom);
    clearRoute();
    state.currentRouteMarker = null;
    showAllMarkers();
  });
}

// ===================================
// ADMINISTRATIVE BOUNDARIES
// ===================================
async function loadAdministrativeBoundaries() {
  try {
    const response = await axios.get("./inc/getProv.php");
    layers.prov = L.geoJSON(response.data, {
      style: {
        color: "#9900FF",
        weight: 3,
        opacity: 0.65,
        dashArray: "10, 5",
        fillColor: "#C9A0FF",
        fillOpacity: 0.35,
      },
      onEachFeature: (feature, layer) => {
        layer.bindPopup(`
          <b>อำเภอ (TH):</b> ${feature.properties.amphoe_t}<br>
          <b>จังหวัด:</b> ${feature.properties.prov_nam_t}<br>
        `);
        layer.on({
          mouseover: (e) => e.target.setStyle({ weight: 5, color: "#FF00FF" }),
          mouseout: (e) => layers.amp.resetStyle(e.target),
        });
      },
    });
    elements.checkboxes.amp.disabled = false;
  } catch (error) {
    console.error("Error loading district data:", error);
  }

  try {
    const response = await axios.get("./inc/getTmb.php");
    layers.tmb = L.geoJSON(response.data, {
      style: {
        color: "#0000FF",
        weight: 3,
        opacity: 0.65,
        dashArray: "10, 5",
        fillColor: "#6495ED",
        fillOpacity: 0.35,
      },
      onEachFeature: (feature, layer) => {
        layer.bindPopup(`
          <b>ตำบล (TH):</b> ${feature.properties.tam_nam_t}<br>
          <b>อำเภอ:</b> ${feature.properties.amphoe_t}<br>
          <b>จังหวัด:</b> ${feature.properties.prov_nam_t}<br>
        `);
        layer.on({
          mouseover: (e) => e.target.setStyle({ weight: 5, color: "#228B22" }),
          mouseout: (e) => layers.tmb.resetStyle(e.target),
        });
      },
    });
    elements.checkboxes.tmb.disabled = false;
  } catch (error) {
    console.error("Error loading sub-district data:", error);
  }

  elements.checkboxes.prov.addEventListener("change", (e) => {
    e.target.checked ? map.addLayer(layers.prov) : map.removeLayer(layers.prov);
  });
  elements.checkboxes.amp.addEventListener("change", (e) => {
    e.target.checked ? map.addLayer(layers.amp) : map.removeLayer(layers.amp);
  });
  elements.checkboxes.tmb.addEventListener("change", (e) => {
    e.target.checked ? map.addLayer(layers.tmb) : map.removeLayer(layers.tmb);
  });
}

// ===================================
// HEALTH FACILITIES
// ===================================
async function loadHealthFacilities() {
  try {
    const response = await axios.get("./inc/getHealthFacilities.php");

    const icon = L.icon({
      iconUrl: "../../imgs/restitution.png",
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32],
    });

    layers.provHealthFacilities = L.geoJSON(response.data, {
      pointToLayer: (feature, latlng) => L.marker(latlng, { icon }),
      onEachFeature: (feature, layer) => {
        layer.bindPopup(`
          <b>ชื่อ:</b> ${feature.properties.agency}<br>
          <b>กระทรวง:</b> ${feature.properties.ministry}<br>
          <b>กรม:</b> ${feature.properties.department}<br>
        `);
      },
    });

    elements.checkboxes.healthFacilities.disabled = false;
    elements.checkboxes.healthFacilities.addEventListener("change", (e) => {
      e.target.checked
        ? map.addLayer(layers.provHealthFacilities)
        : map.removeLayer(layers.provHealthFacilities);
    });
  } catch (error) {
    console.error("Error loading health facilities:", error);
  }
}

// ===================================
// HEALTHCARE FACILITIES
// ===================================
function getHealthcareDivIcon(careType) {
  if (careType === "1") {
    return L.divIcon({
      className: "",
      html: '<div style="width:16px;height:16px;background-color:red;border:2px solid #800;"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });
  } else if (careType === "2") {
    return L.divIcon({
      className: "",
      html: '<div style="width:0;height:0;border-left:10px solid transparent;border-right:10px solid transparent;border-bottom:16px solid green;"></div>',
      iconSize: [20, 16],
      iconAnchor: [10, 16],
    });
  }
}

async function loadHealthcare() {
  try {
    const response = await axios.get("./inc/getHealthcare.php");

    response.data.features.forEach((feature) => {
      const coords = feature.geometry.coordinates;
      const props = feature.properties;

      const marker = L.marker([coords[1], coords[0]], {
        icon: getHealthcareDivIcon(props.care_type),
      }).bindPopup(`
        <strong>${props.name}</strong><br>
        Agency: ${props.agency}<br>
        Care Type: ${props.care_type}<br>
        <img src="${props.photo}" width="100">
      `);

      layers.healthcare.addLayer(marker);
    });

    elements.checkboxes.healthcare.addEventListener("change", (e) => {
      e.target.checked
        ? map.addLayer(layers.healthcare)
        : map.removeLayer(layers.healthcare);
    });
  } catch (error) {
    console.error("Error loading healthcare data:", error);
  }
}

// ===================================
// PM2.5 ANALYSIS
// ===================================
function getPM25Level(value) {
  if (value <= 15) return 1;
  if (value <= 25) return 2;
  if (value <= 37.5) return 3;
  if (value <= 75) return 4;
  return 5;
}

function calculateIDW(coord, points, power = 2) {
  let numerator = 0;
  let denominator = 0;

  for (const pt of points) {
    const dist = turf.distance(turf.point(coord), pt, { units: "kilometers" });

    if (dist === 0) {
      return pt.properties.value;
    }

    const weight = 1 / Math.pow(dist, power);
    numerator += pt.properties.value * weight;
    denominator += weight;
  }

  return denominator === 0 ? null : numerator / denominator;
}

function calculatePM25HealthRiskScore(
  pm25Value,
  patientCount,
  maxPatientCount
) {
  const pm25Score = Math.min(pm25Value / 75, 1);
  const patientScore = maxPatientCount > 0 ? patientCount / maxPatientCount : 0;
  const riskScore = pm25Score * 0.6 + patientScore * 0.4;
  return riskScore;
}

function getRiskColor(riskScore) {
  if (riskScore === 0) return "#ffffff00"; // โปร่งใส
  else if (riskScore >= 0.8) return "#DC143C"; // แดงเข้ม (Dark Red)
  else if (riskScore >= 0.6) return "#FF4500"; // แดงส้ม (Red Orange)
  else if (riskScore >= 0.4) return "#FFA500"; // ส้ม (Orange)
  else if (riskScore >= 0.2) return "#FFD700"; // เหลือง (Gold)
  else return "#90EE90"; // เขียวอ่อน (Light Green)
}

function getRiskLevel(riskScore) {
  if (riskScore >= 0.8) return "อันตรายมาก";
  else if (riskScore >= 0.6) return "อันตรายสูง";
  else if (riskScore >= 0.4) return "ปานกลาง";
  else if (riskScore >= 0.2) return "ต่ำ";
  else return "น้อยมาก";
}

async function createPM25HealthRiskHexgrid() {
  try {
    console.log("เริ่มสร้าง PM2.5 Health Risk Hexgrid");

    if (!layers.hexGrid) {
      console.warn("PM2.5 data not loaded yet");
      return null;
    }

    const pm25HexData = layers.hexGrid.toGeoJSON();
    const newHexGrid = turf.featureCollection([]);

    pm25HexData.features.forEach((hex) => {
      let patientCount = 0;

      state.healthSurveyData.features.forEach((patient) => {
        if (turf.booleanPointInPolygon(patient, hex)) {
          patientCount++;
        }
      });

      const newHex = turf.clone(hex);
      newHex.properties.patientCount = patientCount;
      newHexGrid.features.push(newHex);
    });

    const maxPatientCount = Math.max(
      ...newHexGrid.features.map((f) => f.properties.patientCount)
    );

    newHexGrid.features.forEach((hex) => {
      const pm25Value = hex.properties.pm25_avg || 0;
      const patientCount = hex.properties.patientCount || 0;

      const riskScore = calculatePM25HealthRiskScore(
        pm25Value,
        patientCount,
        maxPatientCount
      );

      hex.properties.riskScore = riskScore;
      hex.properties.riskLevel = getRiskLevel(riskScore);
      hex.properties.color = getRiskColor(riskScore);
    });

    const riskHexLayer = L.geoJSON(newHexGrid, {
      style: (feature) => ({
        fillColor: feature.properties.color,
        color: "#333",
        weight: 1,
        fillOpacity: 0.7,
      }),
      onEachFeature: (feature, layer) => {
        const props = feature.properties;
        layer.bindPopup(`
          <strong>ความเสี่ยงด้านสุขภาพ</strong><br>
          <b>ระดับความเสี่ยง:</b> ${props.riskLevel}<br>
          <b>คะแนนความเสี่ยง:</b> ${(props.riskScore * 100).toFixed(1)}%<br>
          <hr>
          <b>PM2.5:</b> ${
            props.pm25_avg ? props.pm25_avg.toFixed(2) : "N/A"
          } µg/m³<br>
          <b>จำนวนผู้ป่วย:</b> ${props.patientCount} ราย<br>
          <small style="color: #666;">*คำนวณจาก PM2.5 (60%) + ความหนาแน่นผู้ป่วย (40%)</small>
        `);
      },
    });

    console.log("สร้าง PM2.5 Health Risk Hexgrid สำเร็จ");
    return riskHexLayer;
  } catch (error) {
    console.error("Error creating PM2.5 Health Risk Hexgrid:", error);
    return null;
  }
}

async function loadAndProcessPM25Data() {
  try {
    console.log("เริ่มโหลดข้อมูล PM2.5");

    const [provResp, pm25Resp, pm25v2Resp] = await Promise.all([
      axios.get("./inc/getProv.php"),
      axios.get("./inc/getWeather.php"),
      axios.get("./inc/getPm25.php"),
    ]);

    const provinceBoundary = {
      type: "FeatureCollection",
      features: provResp.data.features,
    };

    const pm25DataAll = pm25Resp.data.pm25.data;
    const pm25DataV2 = pm25v2Resp.data;

    const pm25Filter = pm25DataAll.filter(
      (item) => item.geocode.province_name.th === "เชียงราย"
    );

    const pm25Filterv2 = pm25DataV2.filter((item) =>
      item.dustboy_name?.includes("เชียงราย")
    );

    const mergedData = [...pm25Filter, ...pm25Filterv2];

    const stationPoints = mergedData.map((item) => ({
      type: "Feature",
      geometry: {
        type: "Point",
        coordinates: [
          item.station?.tele_station_long || parseFloat(item.dustboy_lon),
          item.station?.tele_station_lat || parseFloat(item.dustboy_lat),
        ],
      },
      properties: {
        value: item.pm25_value || item.pm25 || 0,
      },
    }));

    stationPoints.forEach((feature) => {
      const [lng, lat] = feature.geometry.coordinates;
      const value = feature.properties.value;
      const level = getPM25Level(value);
      const color = PM25_LEVELS[level].color;

      const marker = L.circleMarker([lat, lng], {
        radius: 8,
        color: color,
        fillColor: color,
        fillOpacity: 0.8,
        weight: 1,
      }).bindPopup(
        `PM2.5: ${value} µg/m³<br>ระดับ: ${PM25_LEVELS[level].name}`
      );

      layers.pm25.addLayer(marker);
    });

    const hexGrid = turf.hexGrid(turf.bbox(provinceBoundary), 2, {
      units: "kilometers",
    });

    const hexInProvince = turf.featureCollection(
      hexGrid.features.filter((hex) =>
        turf.booleanIntersects(hex, provinceBoundary)
      )
    );

    hexInProvince.features.forEach((hex) => {
      const center = turf.centerOfMass(hex).geometry.coordinates;
      const pm25Value = calculateIDW(center, stationPoints);

      hex.properties.pm25_avg = pm25Value;

      const level = pm25Value !== null ? getPM25Level(pm25Value) : 0;
      hex.properties.level = level;
      hex.properties.color = PM25_LEVELS[level].color;
    });

    layers.hexGrid = L.geoJSON(hexInProvince, {
      style: (feature) => ({
        fillColor: feature.properties.color,
        color: "#999",
        weight: 1,
        fillOpacity: 0.6,
      }),
      onEachFeature: (feature, layer) => {
        if (feature.properties.pm25_avg !== null) {
          layer.bindPopup(
            `ค่าเฉลี่ย PM2.5: ${feature.properties.pm25_avg.toFixed(
              2
            )} µg/m³<br>` +
              `ระดับ: ${PM25_LEVELS[feature.properties.level].name}`
          );
        } else {
          layer.bindPopup("ไม่มีข้อมูล PM2.5");
        }
      },
    });

    console.log("สร้าง PM2.5 HexGrid เสร็จสิ้น");

    layers.pm25HealthRiskHexgrid = await createPM25HealthRiskHexgrid();

    const overlayMaps = {
      "สถานีวัด PM2.5": layers.pm25,
      "HexGrid PM2.5": layers.hexGrid,
      "ความเสี่ยง PM2.5 + ผู้ป่วย": layers.pm25HealthRiskHexgrid,
    };

    const pm25Control = L.control
      .layers(null, overlayMaps, {
        position: "topright",
        collapsed: true,
      })
      .addTo(map);

    const pm25ControlElement = pm25Control.getContainer();
    pm25ControlElement.classList.add("pm25-layers-control");

    console.log("เพิ่ม PM2.5 layers เข้า control สำเร็จ");
  } catch (error) {
    console.error("Error loading PM2.5 data:", error);
  }
}

// ===================================
// DISEASE TOGGLE SETUP
// ===================================
async function setupDiseaseToggles() {
  const heatmaps = await loadDiseaseData();

  const diseaseConfig = [
    { id: "diabetes", layer: layers.diabetes, heat: heatmaps.diabetes },
    {
      id: "hypertension",
      layer: layers.hypertension,
      heat: heatmaps.hypertension,
    },
    { id: "heart", layer: layers.heart, heat: heatmaps.heart },
    { id: "chronic", layer: layers.chronic, heat: heatmaps.chronic },
    { id: "bedridden", layer: layers.bedridden, heat: heatmaps.bedridden },
    { id: "dialysis", layer: layers.dialysis, heat: heatmaps.dialysis },
    { id: "other", layer: layers.otherDisease, heat: heatmaps.other },
    {
      id: "psychiatric",
      layer: layers.psychiatric,
      heat: heatmaps.psychiatric,
    },
    { id: "pregnant", layer: layers.pregnant, heat: heatmaps.pregnant },
    { id: "postpartum", layer: layers.postpartum, heat: heatmaps.postpartum },
  ];

  diseaseConfig.forEach(({ id, layer, heat }) => {
    const markerToggle = document.getElementById(`toggle-${id}`);
    const heatToggle = document.getElementById(`toggle-${id}-heat`);

    if (markerToggle) {
      markerToggle.onchange = function () {
        this.checked ? layer.addTo(map) : map.removeLayer(layer);
      };
    }

    if (heatToggle && heat) {
      heatToggle.onchange = function () {
        this.checked ? heat.addTo(map) : map.removeLayer(heat);
      };
    }
  });
}

// ===================================
// HEXGRID
// ===================================
function getColor(value, max) {
  const ratio = value / max;
  if (value === 0) return "#ffffff00";
  else if (ratio > 0.75) return "#800026";
  else if (ratio > 0.5) return "#BD0026";
  else if (ratio > 0.25) return "#E31A1C";
  else return "#FC4E2A";
}

function createHexLayer(healthSurveyData) {
  const bbox = turf.bbox(healthSurveyData);
  const bboxPolygon = turf.bboxPolygon(bbox);
  const expandedBboxPolygon = turf.buffer(bboxPolygon, 5, {
    units: "kilometers",
  });
  const expandedBbox = turf.bbox(expandedBboxPolygon);
  const hexGrid = turf.hexGrid(expandedBbox, 1, { units: "kilometers" });

  const filteredHex = { type: "FeatureCollection", features: [] };

  hexGrid.features.forEach((cell) => {
    let count = 0;
    healthSurveyData.features.forEach((pt) => {
      if (turf.booleanPointInPolygon(pt, cell)) count++;
    });
    if (count > 0) {
      cell.properties.count = count;
      filteredHex.features.push(cell);
    }
  });

  const maxCount = Math.max(
    ...filteredHex.features.map((f) => f.properties.count)
  );

  const hexGeoJSON = L.geoJSON(filteredHex, {
    style: (feature) => ({
      fillColor: getColor(feature.properties.count, maxCount),
      weight: 1,
      opacity: 1,
      color: "gray",
      fillOpacity: 0.6,
    }),
    onEachFeature: (feature, layer) => {
      layer.bindPopup(`จำนวนผู้ป่วย: ${feature.properties.count}`);
    },
  });

  const layer = L.layerGroup();
  layer.addLayer(hexGeoJSON);
  return layer;
}

// ===================================
// WATER LEVEL FUNCTIONS (เพิ่มส่วนนี้ทั้งหมด)
// ===================================
function getWaterLevelSituationColor(situationLevel) {
  return WATER_SITUATION_LEVELS[situationLevel] || WATER_SITUATION_LEVELS[0];
}

function calculateWaterLevelRiskScore(
  situationLevel,
  discharge,
  storagePercent
) {
  const situationScore = (situationLevel - 1) / 4;
  const storageScore = storagePercent
    ? Math.min((storagePercent - 100) / 50, 1)
    : 0;
  const dischargeScore = discharge ? Math.min(discharge / 500, 1) : 0;
  const riskScore =
    situationScore * 0.5 + storageScore * 0.3 + dischargeScore * 0.2;
  return Math.max(0, Math.min(1, riskScore));
}

// แก้ไขฟังก์ชัน loadWaterLevelData() ให้เก็บข้อมูลเป็น points สำหรับ IDW
async function loadWaterLevelData() {
  try {
    console.log("เริ่มโหลดข้อมูลระดับน้ำ");

    const response = await axios.get("./inc/getWaterLevel.php");
    const waterData = response.data.waterlevel_data.data;

    console.log(`โหลดข้อมูลระดับน้ำสำเร็จ: ${waterData.length} สถานี`);

    // กรองเฉพาะสถานีในจังหวัดเชียงราย
    const filteredData = waterData.filter(
      (item) => item.geocode?.province_name?.th === "เชียงราย"
    );

    console.log(`พบสถานีในเชียงราย: ${filteredData.length} สถานี`);

    // สร้าง station points สำหรับ IDW calculation
    const stationPoints = [];

    filteredData.forEach((item) => {
      const lat = item.station?.tele_station_lat;
      const lng = item.station?.tele_station_long;

      if (!lat || !lng) return;

      const situationLevel = item.situation_level || 0;
      const levelInfo = getWaterLevelSituationColor(situationLevel);

      // เพิ่มเข้า array สำหรับ IDW
      stationPoints.push({
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: [lng, lat],
        },
        properties: {
          value: situationLevel,
          stationName: item.station.tele_station_name.th,
          discharge: parseFloat(item.discharge) || 0,
          storagePercent: parseFloat(item.storage_percent) || 0,
        },
      });

      // สร้าง marker
      const isPulsing = situationLevel >= 4;
      const iconHtml = isPulsing
        ? `<div class="water-marker-pulse" style="background-color: ${levelInfo.color};">
             <span style="font-size: 16px;">${levelInfo.icon}</span>
           </div>`
        : `<div style="background-color: ${levelInfo.color}; 
                      width: 24px; height: 24px; 
                      border-radius: 50%; 
                      border: 2px solid white;
                      display: flex; 
                      align-items: center; 
                      justify-content: center;
                      box-shadow: 0 2px 4px rgba(0,0,0,0.3);">
             <span style="font-size: 14px;">${levelInfo.icon}</span>
           </div>`;

      const divIcon = L.divIcon({
        className: "water-level-marker",
        html: iconHtml,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      const marker = L.marker([lat, lng], { icon: divIcon });

      const popupContent = `
        <div style="min-width: 220px;">
          <h4 style="margin: 0 0 10px 0; color: ${
            levelInfo.color
          }; font-weight: bold;">
            ${levelInfo.icon} ${item.station.tele_station_name.th}
          </h4>
          <hr style="margin: 8px 0;">
          
          <div style="margin-bottom: 8px;">
            <strong>สถานะ:</strong> 
            <span style="color: ${levelInfo.color}; font-weight: bold;">
              ${levelInfo.name}
            </span>
          </div>
          
          ${
            item.waterlevel_msl
              ? `<div><strong>ระดับน้ำ (MSL):</strong> ${item.waterlevel_msl} ม.</div>`
              : ""
          }
          ${
            item.diff_wl_bank
              ? `<div style="color: ${
                  situationLevel >= 5 ? "red" : "inherit"
                };"><strong>${item.diff_wl_bank_text}:</strong> ${
                  item.diff_wl_bank
                } ม.</div>`
              : ""
          }
          ${
            item.discharge
              ? `<div><strong>อัตราการไหล:</strong> ${item.discharge} ลบ.ม./วินาที</div>`
              : ""
          }
          ${
            item.storage_percent
              ? `<div style="color: ${
                  parseFloat(item.storage_percent) > 150 ? "red" : "inherit"
                };"><strong>ความจุ:</strong> ${item.storage_percent}%</div>`
              : ""
          }
          ${
            item.river_name
              ? `<div><strong>แม่น้ำ:</strong> ${item.river_name}</div>`
              : ""
          }
          
          <div style="margin-top: 8px; font-size: 11px; color: #666;">
            <strong>อัพเดทล่าสุด:</strong> ${item.waterlevel_datetime}
          </div>
          
          <div style="margin-top: 8px; font-size: 10px; color: #999;">
            หน่วยงาน: ${item.agency.agency_name.th}
          </div>
        </div>
      `;

      marker.bindPopup(popupContent);
      layers.waterLevel.addLayer(marker);
    });

    state.waterLevelData = filteredData;
    state.waterLevelStationPoints = stationPoints;

    console.log("สร้าง Water Level markers เสร็จสิ้น");
  } catch (error) {
    console.error("Error loading water level data:", error);
  }
}

// ฟังก์ชันใหม่: สร้าง HexGrid ระดับน้ำแบบ IDW (เหมือน PM2.5)
async function createWaterLevelHexgrid() {
  try {
    console.log("เริ่มสร้าง Water Level HexGrid (IDW)");

    if (
      !state.waterLevelStationPoints ||
      state.waterLevelStationPoints.length === 0
    ) {
      console.warn("ไม่มีข้อมูลสถานีวัดน้ำ");
      return null;
    }

    // โหลด province boundary
    const provResp = await axios.get("./inc/getProv.php");
    const provinceBoundary = {
      type: "FeatureCollection",
      features: provResp.data.features,
    };

    // สร้าง hexgrid
    const hexGrid = turf.hexGrid(turf.bbox(provinceBoundary), 2, {
      units: "kilometers",
    });

    // กรองเฉพาะ hex ในจังหวัด
    const hexInProvince = turf.featureCollection(
      hexGrid.features.filter((hex) =>
        turf.booleanIntersects(hex, provinceBoundary)
      )
    );

    // คำนวณ IDW สำหรับแต่ละ hex
    hexInProvince.features.forEach((hex) => {
      const center = turf.centerOfMass(hex).geometry.coordinates;
      const waterLevel = calculateIDW(center, state.waterLevelStationPoints);

      hex.properties.waterLevel_avg = waterLevel;

      const level = waterLevel !== null ? Math.round(waterLevel) : 0;
      hex.properties.situationLevel = level;
      hex.properties.color =
        WATER_SITUATION_LEVELS[level]?.color || WATER_SITUATION_LEVELS[0].color;
      hex.properties.levelName =
        WATER_SITUATION_LEVELS[level]?.name || "ไม่มีข้อมูล";
    });

    // สร้าง layer
    const waterHexLayer = L.geoJSON(hexInProvince, {
      style: (feature) => ({
        fillColor: feature.properties.color,
        color: "#999",
        weight: 1,
        fillOpacity: 0.6,
      }),
      onEachFeature: (feature, layer) => {
        if (feature.properties.waterLevel_avg !== null) {
          layer.bindPopup(
            `<strong>ระดับน้ำเฉลี่ย:</strong> ${feature.properties.waterLevel_avg.toFixed(
              2
            )}<br>` + `<strong>สถานะ:</strong> ${feature.properties.levelName}`
          );
        } else {
          layer.bindPopup("ไม่มีข้อมูลระดับน้ำ");
        }
      },
    });

    console.log("สร้าง Water Level HexGrid (IDW) เสร็จสิ้น");
    return waterHexLayer;
  } catch (error) {
    console.error("Error creating water level hexgrid:", error);
    return null;
  }
}

// ฟังก์ชันใหม่: สร้าง HexGrid ความเสี่ยงน้ำท่วม + ผู้ป่วย
async function createWaterLevelPatientRiskHexgrid() {
  try {
    console.log("เริ่มสร้าง Water Level + Patient Risk Hexgrid");

    if (!layers.waterLevelHexgrid) {
      console.warn("ต้องสร้าง Water Level HexGrid ก่อน");
      return null;
    }

    const waterHexData = layers.waterLevelHexgrid.toGeoJSON();
    const newHexGrid = turf.featureCollection([]);

    // นับผู้ป่วยในแต่ละ hex
    waterHexData.features.forEach((hex) => {
      let patientCount = 0;

      state.healthSurveyData.features.forEach((patient) => {
        if (turf.booleanPointInPolygon(patient, hex)) {
          patientCount++;
        }
      });

      const newHex = turf.clone(hex);
      newHex.properties.patientCount = patientCount;
      newHexGrid.features.push(newHex);
    });

    // หา max สำหรับ normalize
    const maxPatientCount = Math.max(
      ...newHexGrid.features.map((f) => f.properties.patientCount)
    );

    const maxWaterLevel = Math.max(
      ...newHexGrid.features.map((f) => f.properties.waterLevel_avg || 0)
    );

    // คำนวณคะแนนความเสี่ยง
    newHexGrid.features.forEach((hex) => {
      const waterLevel = hex.properties.waterLevel_avg || 0;
      const patientCount = hex.properties.patientCount || 0;

      // Water level score (0-1)
      const waterScore = maxWaterLevel > 0 ? waterLevel / maxWaterLevel : 0;

      // Patient density score (0-1)
      const patientScore =
        maxPatientCount > 0 ? patientCount / maxPatientCount : 0;

      // Combined risk: น้ำท่วม 70%, ผู้ป่วย 30%
      const riskScore = waterScore * 0.7 + patientScore * 0.3;

      hex.properties.riskScore = riskScore;
      hex.properties.riskLevel = getRiskLevel(riskScore);
      hex.properties.riskColor = getRiskColor(riskScore);
    });

    // สร้าง layer
    const riskHexLayer = L.geoJSON(newHexGrid, {
      style: (feature) => ({
        fillColor: feature.properties.riskColor,
        color: "#333",
        weight: 1,
        fillOpacity: 0.7,
      }),
      onEachFeature: (feature, layer) => {
        const props = feature.properties;
        layer.bindPopup(`
          <strong>ความเสี่ยงน้ำท่วม + ผู้ป่วย</strong><br>
          <b>ระดับความเสี่ยง:</b> ${props.riskLevel}<br>
          <b>คะแนนความเสี่ยง:</b> ${(props.riskScore * 100).toFixed(1)}%<br>
          <hr>
          <b>ระดับน้ำเฉลี่ย:</b> ${
            props.waterLevel_avg ? props.waterLevel_avg.toFixed(2) : "N/A"
          }<br>
          <b>สถานะน้ำ:</b> ${props.levelName}<br>
          <b>จำนวนผู้ป่วย:</b> ${props.patientCount} ราย<br>
          <small style="color: #666;">*คำนวณจาก ระดับน้ำ (70%) + ความหนาแน่นผู้ป่วย (30%)</small>
        `);
      },
    });

    console.log("สร้าง Water Level + Patient Risk Hexgrid สำเร็จ");
    return riskHexLayer;
  } catch (error) {
    console.error("Error creating water level patient risk hexgrid:", error);
    return null;
  }
}

async function loadEarthquakeFaults() {
  try {
    console.log("เริ่มโหลดข้อมูลรอยเลื่อน");

    const response = await axios.get("./inc/getFault.php");
    state.earthquakeFaultData = response.data;

    // สร้าง GeoJSON layer
    const faultLayer = L.geoJSON(state.earthquakeFaultData, {
      style: (feature) => {
        const props = feature.properties;
        let color;

        // กำหนดสีตามความรุนแรง
        if (props.mce >= 7) color = "#8B0000"; // รุนแรงมาก
        else if (props.mce >= 6) color = "#DC143C"; // รุนแรง
        else if (props.mce >= 5) color = "#FF6347"; // ปานกลาง
        else color = "#FFA500"; // น้อย

        return {
          color: color,
          weight: 3,
          opacity: 0.8,
          dashArray: "5, 10",
        };
      },
      onEachFeature: (feature, layer) => {
        const props = feature.properties;
        layer.bindPopup(`
          <div style="min-width: 250px;">
            <h4 style="margin: 0 0 10px 0; color: #DC143C;">
              ⚠️ รอยเลื่อน ${props.f_name_t}
            </h4>
            <hr style="margin: 8px 0;">
            
            <div><strong>ชื่ออังกฤษ:</strong> ${props.f_name_e}</div>
            <div><strong>เขต:</strong> ${props.f_zone_t} (${
          props.f_zone_e
        })</div>
            <div><strong>ประเภท:</strong> ${props.type}</div>
            <div><strong>ทิศทาง:</strong> ${props.strike}</div>
            <div style="color: ${props.mce >= 6 ? "red" : "inherit"};">
              <strong>ขนาดสูงสุด (MCE):</strong> ${props.mce}
            </div>
            <div><strong>ความยาว:</strong> ${props.length_km} กม.</div>
            <div><strong>อัตราเลื่อนตัว:</strong> ${
              props.slip_rate
            } มม./ปี</div>
            <div><strong>รอบการเกิด:</strong> ${props.recurrence} ปี</div>
            <div><strong>อายุ:</strong> ${props.age_of_lf} พันปี</div>
            
            <div style="margin-top: 10px; padding: 8px; background: #fff3cd; border-radius: 4px;">
              <small><strong>⚠️ หมายเหตุ:</strong> รอยเลื่อนนี้สามารถก่อแผ่นดินไหวได้</small>
            </div>
          </div>
        `);

        // Highlight on hover
        layer.on({
          mouseover: (e) => {
            e.target.setStyle({ weight: 5, opacity: 1 });
          },
          mouseout: (e) => {
            faultLayer.resetStyle(e.target);
          },
        });
      },
    });

    layers.earthquakeFaults.addLayer(faultLayer);
    console.log(
      `โหลดรอยเลื่อนสำเร็จ: ${state.earthquakeFaultData.features.length} รอยเลื่อน`
    );
  } catch (error) {
    console.error("Error loading earthquake faults:", error);
  }
}

async function loadEarthquake24h() {
  try {
    console.log("เริ่มโหลดข้อมูลแผ่นดินไหว 24 ชม.");

    const response = await axios.get("./inc/getEarthquakes24h.php");
    let earthquakes = [];

    // รองรับหลายรูปแบบ response
    if (Array.isArray(response.data)) {
      // กรณีเป็น array โดยตรง (จาก document 3)
      earthquakes = response.data;
      console.log(`พบข้อมูล array โดยตรง: ${earthquakes.length} รายการ`);
    } else if (response.data?.DailyEarthquakes) {
      // กรณีมี wrapper DailyEarthquakes (TMD XML format)
      earthquakes = Array.isArray(response.data.DailyEarthquakes)
        ? response.data.DailyEarthquakes
        : [response.data.DailyEarthquakes];
      console.log(`พบข้อมูลจาก DailyEarthquakes: ${earthquakes.length} รายการ`);
    } else {
      console.warn("ไม่พบข้อมูลแผ่นดินไหวในรูปแบบที่รองรับ:", response.data);
    }

    state.earthquake24hData = earthquakes;

    console.log(`แผ่นดินไหว 24 ชม. ทั้งหมด: ${earthquakes.length} ครั้ง`);

    if (earthquakes.length === 0) {
      console.warn("ไม่มีข้อมูลแผ่นดินไหว 24 ชม.");
      return;
    }

    earthquakes.forEach((eq) => {
      // รองรับทั้ง 2 รูปแบบ field names
      const magnitude = parseFloat(eq.magnitude || eq.Magnitude || 0);
      const lat = parseFloat(eq.lat || eq.Latitude || 0);
      const lng = parseFloat(eq.long || eq.Longitude || 0);
      const depth = parseFloat(eq.deepUnderground || eq.Depth || 0);
      const origin = eq.origin || eq.OriginThai || "ไม่ระบุ";
      const dateTimeThai = eq.dateTimeTH || eq.DateTimeThai || "ไม่ระบุ";
      const dateTimeUTC = eq.dateTimeUTC || eq.DateTimeUTC || "ไม่ระบุ";

      if (!lat || !lng || isNaN(lat) || isNaN(lng)) {
        return;
      }

      let level;
      if (magnitude < 2.0) level = 1;
      else if (magnitude < 3.0) level = 2;
      else if (magnitude < 4.0) level = 3;
      else if (magnitude < 5.0) level = 4;
      else level = 5;

      const levelInfo = EARTHQUAKE_LEVELS[level];
      const isPulsing = magnitude >= 4.0;

      const iconHtml = `<div style="background-color: ${levelInfo.color}; 
                        width: 24px; 
                        height: 24px; 
                        border-radius: 50%; 
                        border: 2px solid #fff;
                        display: flex; 
                        align-items: center; 
                        justify-content: center;
                        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
                        font-size: 11px;
                        font-weight: bold;
                        color: #000;
                        opacity: 0.8;">
           ${magnitude.toFixed(1)}
         </div>`;

      const divIcon = L.divIcon({
        className: "earthquake-historical-marker",
        html: iconHtml,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      const marker = L.marker([lat, lng], { icon: divIcon });

      const popupContent = `
        <div style="min-width: 280px;">
          <h4 style="margin: 0 0 10px 0; color: ${
            levelInfo.color
          }; font-weight: bold;">
            แผ่นดินไหวขนาด ${magnitude}
          </h4>
          <hr style="margin: 8px 0;">
          
          <div style="margin-bottom: 8px;">
            <strong>ระดับ:</strong> 
            <span style="color: ${levelInfo.color}; font-weight: bold;">
              ${levelInfo.name}
            </span>
          </div>
          
          <div><strong>จุดศูนย์กลาง:</strong><br>${origin}</div>
          
          <div style="margin-top: 8px;">
            <strong>วันเวลา (ไทย):</strong><br>
            ${dateTimeThai}
          </div>
          
          <div style="margin-top: 8px;">
            <strong>ความลึก:</strong> ${depth} กม.<br>
            <strong>พิกัด:</strong> ${lat.toFixed(4)}, ${lng.toFixed(4)}
          </div>
          
          <div style="margin-top: 10px; font-size: 11px; color: #666;">
            <strong>UTC:</strong> ${dateTimeUTC}
          </div>
          
          <div style="margin-top: 8px;">
            <a href="https://earthquake.tmd.go.th/" target="_blank" 
               style="color: #007bff; text-decoration: none;">
              ดูข้อมูลเพิ่มเติมที่ TMD
            </a>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent);
      layers.earthquake24h.addLayer(marker);
    });

    console.log(`แสดงแผ่นดินไหว 24 ชม.: ${earthquakes.length} ครั้ง`);
  } catch (error) {
    console.error("Error loading earthquake events:", error);
    state.earthquake24hData = [];
  }
}

async function loadEarthquakeHistorical() {
  try {
    console.log("เริ่มโหลดข้อมูลแผ่นดินไหวย้อนหลัง");

    const response = await axios.get("./inc/getEarthquakes.php");

    let earthquakes = [];

    if (response.data?.DailyEarthquakes) {
      earthquakes = Array.isArray(response.data.DailyEarthquakes)
        ? response.data.DailyEarthquakes
        : [response.data.DailyEarthquakes];
      console.log(`พบข้อมูลจาก DailyEarthquakes: ${earthquakes.length} รายการ`);
    } else if (Array.isArray(response.data)) {
      earthquakes = response.data;
      console.log(`พบข้อมูล array โดยตรง: ${earthquakes.length} รายการ`);
    } else if (response.data?.earthquakes) {
      earthquakes = Array.isArray(response.data.earthquakes)
        ? response.data.earthquakes
        : [response.data.earthquakes];
      console.log(
        `พบข้อมูลจาก earthquakes property: ${earthquakes.length} รายการ`
      );
    } else {
      console.warn("ไม่พบข้อมูลแผ่นดินไหวในรูปแบบที่รองรับ:", response.data);
    }

    // กรองเฉพาะเชียงราย โดยเช็คจากชื่อสถานที่
    const chiangRaiEarthquakes = earthquakes.filter((eq) => {
      const origin = eq.origin || eq.OriginThai || "";

      // เช็คว่ามีคำว่า "เชียงราย" หรือ "ChiangRai" ในชื่อสถานที่
      return origin.includes("เชียงราย") || origin.includes("ChiangRai");
    });

    state.earthquakeHistoricalData = chiangRaiEarthquakes;

    console.log(`แผ่นดินไหวย้อนหลังทั้งหมด: ${earthquakes.length} รายการ`);
    console.log(`กรองเฉพาะเชียงราย: ${chiangRaiEarthquakes.length} รายการ`);

    if (chiangRaiEarthquakes.length === 0) {
      console.warn("ไม่มีข้อมูลแผ่นดินไหวย้อนหลังในเชียงราย");
      return;
    }

    chiangRaiEarthquakes.forEach((eq) => {
      const magnitude = parseFloat(eq.magnitude || eq.Magnitude || 0);
      const lat = parseFloat(eq.lat || eq.Latitude || 0);
      const lng = parseFloat(eq.lon || eq.long || eq.Longitude || 0);
      const depth = parseFloat(eq.depth || eq.deepUnderground || eq.Depth || 0);
      const origin = eq.origin || eq.OriginThai || "ไม่ระบุ";
      const dateTime = eq.dateTimeTH || eq.DateTimeThai || eq.date || "ไม่ระบุ";

      if (!lat || !lng || isNaN(lat) || isNaN(lng)) {
        return;
      }

      let level;
      if (magnitude < 2.0) level = 1;
      else if (magnitude < 3.0) level = 2;
      else if (magnitude < 4.0) level = 3;
      else if (magnitude < 5.0) level = 4;
      else level = 5;

      const levelInfo = EARTHQUAKE_LEVELS[level];

      const iconHtml = `<div style="background-color: ${levelInfo.color}; 
                        width: 24px; 
                        height: 24px; 
                        border-radius: 50%; 
                        border: 2px solid #fff;
                        display: flex; 
                        align-items: center; 
                        justify-content: center;
                        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
                        font-size: 11px;
                        font-weight: bold;
                        color: #000;
                        opacity: 0.8;">
           ${magnitude.toFixed(1)}
         </div>`;

      const divIcon = L.divIcon({
        className: "earthquake-historical-marker",
        html: iconHtml,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      const marker = L.marker([lat, lng], { icon: divIcon });

      const popupContent = `
        <div style="min-width: 250px;">
          <h4 style="margin: 0 0 10px 0; color: ${levelInfo.color};">
            แผ่นดินไหวขนาด ${magnitude.toFixed(1)}
          </h4>
          <hr style="margin: 8px 0;">
          
          <div><strong>จุดศูนย์กลาง:</strong><br>${origin}</div>
          <div style="margin-top: 8px;">
            <strong>วันที่:</strong> ${dateTime}
          </div>
          <div><strong>ความลึก:</strong> ${depth} กม.</div>
          <div><strong>พิกัด:</strong> ${lat.toFixed(4)}, ${lng.toFixed(
        4
      )}</div>
        </div>
      `;

      marker.bindPopup(popupContent);
      layers.earthquakeHistorical.addLayer(marker);
    });

    console.log(
      `แสดงแผ่นดินไหวย้อนหลังในเชียงราย: ${chiangRaiEarthquakes.length} ครั้ง`
    );
  } catch (error) {
    console.error("Error loading historical earthquakes:", error);
    state.earthquakeHistoricalData = [];
  }
}

async function createEarthquakeHistoricalHexgrid() {
  try {
    console.log("เริ่มสร้าง Earthquake Historical Hexgrid");

    if (
      !Array.isArray(state.earthquakeHistoricalData) ||
      state.earthquakeHistoricalData.length === 0
    ) {
      console.warn("ไม่มีข้อมูลแผ่นดินไหวย้อนหลัง");
      return null;
    }

    const provResp = await axios.get("./inc/getProv.php");
    const provinceBoundary = {
      type: "FeatureCollection",
      features: provResp.data.features,
    };

    const hexGrid = turf.hexGrid(turf.bbox(provinceBoundary), 2, {
      units: "kilometers",
    });

    const hexInProvince = turf.featureCollection(
      hexGrid.features.filter((hex) =>
        turf.booleanIntersects(hex, provinceBoundary)
      )
    );

    hexInProvince.features.forEach((hex) => {
      let earthquakeCount = 0;
      let totalMagnitude = 0;

      state.earthquakeHistoricalData.forEach((eq) => {
        // ✅ รองรับทั้ง 2 รูปแบบ
        const lat = parseFloat(eq.lat || eq.Latitude || 0);
        const lng = parseFloat(eq.lon || eq.long || eq.Longitude || 0);
        const magnitude = parseFloat(eq.magnitude || eq.Magnitude || 0);

        if (!lat || !lng || isNaN(lat) || isNaN(lng)) return;

        const point = turf.point([lng, lat]);
        if (turf.booleanPointInPolygon(point, hex)) {
          earthquakeCount++;
          totalMagnitude += magnitude;
        }
      });

      hex.properties.earthquakeCount = earthquakeCount;
      hex.properties.avgMagnitude =
        earthquakeCount > 0 ? totalMagnitude / earthquakeCount : 0;
    });

    const maxCount = Math.max(
      ...hexInProvince.features.map((f) => f.properties.earthquakeCount)
    );

    hexInProvince.features.forEach((hex) => {
      const count = hex.properties.earthquakeCount;
      const ratio = maxCount > 0 ? count / maxCount : 0;

      if (count === 0) {
        hex.properties.color = "#ffffff00";
      } else if (ratio > 0.75) {
        hex.properties.color = "#8B0000";
      } else if (ratio > 0.5) {
        hex.properties.color = "#DC143C";
      } else if (ratio > 0.25) {
        hex.properties.color = "#FF6347";
      } else {
        hex.properties.color = "#FFA500";
      }
    });

    const historicalHexLayer = L.geoJSON(hexInProvince, {
      style: (feature) => ({
        fillColor: feature.properties.color,
        color: "#333",
        weight: 1,
        fillOpacity: 0.6,
      }),
      onEachFeature: (feature, layer) => {
        const props = feature.properties;
        layer.bindPopup(`
          <strong>ประวัติแผ่นดินไหว</strong><br>
          <b>จำนวนครั้ง:</b> ${props.earthquakeCount} ครั้ง<br>
          <b>ขนาดเฉลี่ย:</b> ${props.avgMagnitude.toFixed(2)}
        `);
      },
    });

    console.log("สร้าง Earthquake Historical Hexgrid สำเร็จ");
    return historicalHexLayer;
  } catch (error) {
    console.error("Error creating historical hexgrid:", error);
    return null;
  }
}

async function createEarthquakeComprehensiveRiskHexgrid() {
  try {
    console.log("เริ่มสร้าง Comprehensive Earthquake Risk Hexgrid");

    // ✅ Validate ข้อมูลทั้งหมด
    if (
      !state.earthquakeFaultData.features ||
      state.earthquakeFaultData.features.length === 0
    ) {
      console.warn("ไม่มีข้อมูลรอยเลื่อน");
      return null;
    }

    if (!Array.isArray(state.earthquakeHistoricalData)) {
      console.warn("ข้อมูลแผ่นดินไหวย้อนหลังไม่ถูกต้อง");
      state.earthquakeHistoricalData = [];
    }

    if (!Array.isArray(state.earthquake24hData)) {
      console.warn("ข้อมูลแผ่นดินไหว 24 ชม. ไม่ถูกต้อง");
      state.earthquake24hData = [];
    }

    const provResp = await axios.get("./inc/getProv.php");
    const provinceBoundary = {
      type: "FeatureCollection",
      features: provResp.data.features,
    };

    const hexGrid = turf.hexGrid(turf.bbox(provinceBoundary), 2, {
      units: "kilometers",
    });

    const hexInProvince = turf.featureCollection(
      hexGrid.features.filter((hex) =>
        turf.booleanIntersects(hex, provinceBoundary)
      )
    );

    // คำนวณ 4 ปัจจัย
    hexInProvince.features.forEach((hex) => {
      const center = turf.centerOfMass(hex);

      // 1️⃣ ความเสี่ยงจากรอยเลื่อน (Fault Risk)
      let minFaultDistance = Infinity;
      let nearestFault = null;

      state.earthquakeFaultData.features.forEach((fault) => {
        let distance;
        try {
          if (fault.geometry.type === "LineString") {
            distance = turf.pointToLineDistance(center, fault, {
              units: "kilometers",
            });
          } else if (fault.geometry.type === "MultiLineString") {
            distance = Infinity;
            fault.geometry.coordinates.forEach((lineCoords) => {
              const lineString = turf.lineString(lineCoords);
              const d = turf.pointToLineDistance(center, lineString, {
                units: "kilometers",
              });
              if (d < distance) distance = d;
            });
          }

          if (distance < minFaultDistance) {
            minFaultDistance = distance;
            nearestFault = fault.properties;
          }
        } catch (err) {
          console.error("Error calculating fault distance:", err);
        }
      });

      let faultRiskScore = 0;
      if (minFaultDistance <= 5) faultRiskScore = 1.0;
      else if (minFaultDistance <= 10) faultRiskScore = 0.8;
      else if (minFaultDistance <= 15) faultRiskScore = 0.6;
      else if (minFaultDistance <= 20) faultRiskScore = 0.4;
      else if (minFaultDistance <= 30) faultRiskScore = 0.2;
      else faultRiskScore = 0.1;

      if (nearestFault?.mce) {
        faultRiskScore *= Math.min(nearestFault.mce / 7, 1.2);
        faultRiskScore = Math.min(faultRiskScore, 1);
      }

      // 2️⃣ ประวัติแผ่นดินไหว (Historical Earthquakes)
      let historicalCount = 0;
      let totalHistoricalMagnitude = 0;

      state.earthquakeHistoricalData.forEach((eq) => {
        // ✅ รองรับทั้ง 2 รูปแบบ
        const lat = parseFloat(eq.lat || eq.Latitude || 0);
        const lng = parseFloat(eq.lon || eq.long || eq.Longitude || 0);
        const magnitude = parseFloat(eq.magnitude || eq.Magnitude || 0);

        if (!lat || !lng || isNaN(lat) || isNaN(lng)) return;

        const point = turf.point([lng, lat]);
        if (turf.booleanPointInPolygon(point, hex)) {
          historicalCount++;
          totalHistoricalMagnitude += magnitude;
        }
      });

      const historicalScore = Math.min(historicalCount / 10, 1); // normalize

      // 3️⃣ แผ่นดินไหว 24 ชม. (Recent Activity)
      let recent24hCount = 0;
      let max24hMagnitude = 0;

      state.earthquake24hData.forEach((eq) => {
        const lat = parseFloat(eq.Latitude);
        const lng = parseFloat(eq.Longitude);
        const magnitude = parseFloat(eq.Magnitude);

        if (!lat || !lng) return;

        const point = turf.point([lng, lat]);
        if (turf.booleanPointInPolygon(point, hex)) {
          recent24hCount++;
          if (magnitude > max24hMagnitude) max24hMagnitude = magnitude;
        }
      });

      const recent24hScore = recent24hCount > 0 ? 1.0 : 0;

      // 4️⃣ จำนวนผู้ป่วย (Patient Density)
      let patientCount = 0;
      state.healthSurveyData.features.forEach((patient) => {
        if (turf.booleanPointInPolygon(patient, hex)) {
          patientCount++;
        }
      });

      // คำนวณคะแนนความเสี่ยงรวม
      // น้ำหนัก: รอยเลื่อน 35%, ประวัติ 25%, 24ชม 25%, ผู้ป่วย 15%
      const totalRisk =
        faultRiskScore * 0.35 +
        historicalScore * 0.25 +
        recent24hScore * 0.25 +
        (patientCount > 0 ? Math.min(patientCount / 20, 1) : 0) * 0.15;

      hex.properties.faultRisk = faultRiskScore;
      hex.properties.historicalRisk = historicalScore;
      hex.properties.recent24hRisk = recent24hScore;
      hex.properties.patientCount = patientCount;
      hex.properties.totalRisk = totalRisk;
      hex.properties.riskColor = getRiskColor(totalRisk);
      hex.properties.riskLevel = getRiskLevel(totalRisk);
      hex.properties.nearestFaultName = nearestFault?.f_name_t || "ไม่ทราบ";
      hex.properties.faultDistance = minFaultDistance;
      hex.properties.historicalCount = historicalCount;
      hex.properties.recent24hCount = recent24hCount;
      hex.properties.max24hMagnitude = max24hMagnitude;
    });

    const riskLayer = L.geoJSON(hexInProvince, {
      style: (feature) => ({
        fillColor: feature.properties.riskColor,
        color: "#333",
        weight: 1,
        fillOpacity: 0.75,
      }),
      onEachFeature: (feature, layer) => {
        const p = feature.properties;
        layer.bindPopup(`
          <strong>⚠️ ความเสี่ยงแผ่นดินไหวรวม</strong><br>
          <b>ระดับความเสี่ยง:</b> <span style="color: ${
            p.riskColor
          }; font-weight: bold;">${p.riskLevel}</span><br>
          <b>คะแนนรวม:</b> ${(p.totalRisk * 100).toFixed(1)}%<br>
          <hr>
          <b>🗺️ รอยเลื่อนใกล้ที่สุด:</b> ${p.nearestFaultName}<br>
          <b>📏 ระยะห่าง:</b> ${p.faultDistance.toFixed(2)} กม.<br>
          <b>📊 ประวัติแผ่นดินไหว:</b> ${p.historicalCount} ครั้ง<br>
          <b>🔴 แผ่นดินไหว 24 ชม.:</b> ${p.recent24hCount} ครั้ง ${
          p.max24hMagnitude > 0 ? `(สูงสุด ${p.max24hMagnitude})` : ""
        }<br>
          <b>👥 จำนวนผู้ป่วย:</b> ${p.patientCount} ราย<br>
          <hr>
          <small style="color: #666;">
            *คำนวณจาก: รอยเลื่อน 35% + ประวัติ 25% + 24ชม. 25% + ผู้ป่วย 15%
          </small>
        `);
      },
    });

    console.log("สร้าง Comprehensive Risk Hexgrid สำเร็จ");
    return riskLayer;
  } catch (error) {
    console.error("Error creating comprehensive risk hexgrid:", error);
    return null;
  }
}

async function createEarthquakeRiskHexgrid() {
  try {
    console.log("เริ่มสร้าง Earthquake Risk Hexgrid");

    if (
      !state.earthquakeFaultData.features ||
      state.earthquakeFaultData.features.length === 0
    ) {
      console.warn("ไม่มีข้อมูลรอยเลื่อน");
      return null;
    }

    const provResp = await axios.get("./inc/getProv.php");
    const provinceBoundary = {
      type: "FeatureCollection",
      features: provResp.data.features,
    };

    const hexGrid = turf.hexGrid(turf.bbox(provinceBoundary), 2, {
      units: "kilometers",
    });

    const hexInProvince = turf.featureCollection(
      hexGrid.features.filter((hex) =>
        turf.booleanIntersects(hex, provinceBoundary)
      )
    );

    // คำนวณความเสี่ยงจากรอยเลื่อน
    hexInProvince.features.forEach((hex) => {
      const center = turf.centerOfMass(hex);

      let minDistance = Infinity;
      let nearestFault = null;

      // ✅ แก้ไข: รองรับ MultiLineString
      state.earthquakeFaultData.features.forEach((fault) => {
        let distance;

        try {
          // ตรวจสอบประเภท geometry
          if (fault.geometry.type === "LineString") {
            distance = turf.pointToLineDistance(center, fault, {
              units: "kilometers",
            });
          } else if (fault.geometry.type === "MultiLineString") {
            // ✅ แปลง MultiLineString เป็น LineString หลายเส้น
            // แล้วหาระยะที่ใกล้ที่สุด
            distance = Infinity;
            fault.geometry.coordinates.forEach((lineCoords) => {
              const lineString = turf.lineString(lineCoords);
              const d = turf.pointToLineDistance(center, lineString, {
                units: "kilometers",
              });
              if (d < distance) distance = d;
            });
          } else {
            console.warn("Unsupported geometry type:", fault.geometry.type);
            return;
          }

          if (distance < minDistance) {
            minDistance = distance;
            nearestFault = fault.properties;
          }
        } catch (err) {
          console.error("Error calculating distance:", err, fault);
        }
      });

      // คำนวณคะแนนความเสี่ยงจากรอยเลื่อน
      let faultRiskScore;
      if (minDistance <= 5) faultRiskScore = 1.0;
      else if (minDistance <= 10) faultRiskScore = 0.8;
      else if (minDistance <= 15) faultRiskScore = 0.6;
      else if (minDistance <= 20) faultRiskScore = 0.4;
      else if (minDistance <= 30) faultRiskScore = 0.2;
      else faultRiskScore = 0.1;

      // ปรับตาม MCE
      if (nearestFault && nearestFault.mce) {
        const mceMultiplier = Math.min(nearestFault.mce / 7, 1.2);
        faultRiskScore *= mceMultiplier;
        faultRiskScore = Math.min(faultRiskScore, 1);
      }

      hex.properties.faultDistance = minDistance;
      hex.properties.faultRisk = faultRiskScore;
      hex.properties.nearestFaultName = nearestFault
        ? nearestFault.f_name_t
        : "ไม่ทราบ";
      hex.properties.nearestFaultMCE = nearestFault ? nearestFault.mce : 0;
    });

    // นับจำนวนผู้ป่วย
    hexInProvince.features.forEach((hex) => {
      let patientCount = 0;
      state.healthSurveyData.features.forEach((patient) => {
        if (turf.booleanPointInPolygon(patient, hex)) {
          patientCount++;
        }
      });
      hex.properties.patientCount = patientCount;
    });

    const maxPatientCount = Math.max(
      ...hexInProvince.features.map((f) => f.properties.patientCount)
    );

    // คำนวณความเสี่ยงรวม
    hexInProvince.features.forEach((hex) => {
      const faultScore = hex.properties.faultRisk;
      const patientScore =
        maxPatientCount > 0 ? hex.properties.patientCount / maxPatientCount : 0;

      const totalRisk = faultScore * 0.7 + patientScore * 0.3;

      hex.properties.totalRisk = totalRisk;
      hex.properties.riskColor = getRiskColor(totalRisk);
      hex.properties.riskLevel = getRiskLevel(totalRisk);
    });

    // สร้าง layer
    const earthquakeRiskLayer = L.geoJSON(hexInProvince, {
      style: (feature) => ({
        fillColor: feature.properties.riskColor,
        color: "#333",
        weight: 1,
        fillOpacity: 0.7,
      }),
      onEachFeature: (feature, layer) => {
        const props = feature.properties;
        layer.bindPopup(`
          <strong>⚠️ ความเสี่ยงแผ่นดินไหว</strong><br>
          <b>ระดับความเสี่ยง:</b> ${props.riskLevel}<br>
          <b>คะแนนความเสี่ยง:</b> ${(props.totalRisk * 100).toFixed(1)}%<br>
          <hr>
          <b>รอยเลื่อนที่ใกล้ที่สุด:</b> ${props.nearestFaultName}<br>
          <b>ระยะห่าง:</b> ${props.faultDistance.toFixed(2)} กม.<br>
          <b>MCE:</b> ${props.nearestFaultMCE}<br>
          <b>จำนวนผู้ป่วย:</b> ${props.patientCount} ราย<br>
          <small style="color: #666;">
            *คำนวณจาก ความเสี่ยงรอยเลื่อน (70%) + ผู้ป่วย (30%)
          </small>
        `);
      },
    });

    console.log("สร้าง Earthquake Risk Hexgrid สำเร็จ");
    return earthquakeRiskLayer;
  } catch (error) {
    console.error("Error creating earthquake risk hexgrid:", error);
    return null;
  }
}

// ลบฟังก์ชัน createWaterLevelRiskHexgrid() เดิมออก และแทนที่ใน initialize()
async function initialize() {
  try {
    loadingManager.updateProgress("กำลังเริ่มต้นระบบ...");

    initGeolocation();
    loadingManager.updateProgress("กำลังตรวจสอบตำแหน่ง...");

    await loadHealthSurveyData();
    loadingManager.updateProgress("โหลดข้อมูลสำรวจสุขภาพเสร็จสิ้น");

    await loadPoiData();
    loadingManager.updateProgress("โหลดจุดสำคัญเสร็จสิ้น");

    updateLayerOptions();
    setupEventListeners();
    loadingManager.updateProgress("ตั้งค่า UI เสร็จสิ้น");

    layers.healthSurveyHexgrid = createHexLayer(state.healthSurveyData);
    loadingManager.updateProgress("สร้าง Hexgrid เสร็จสิ้น");

    if (elements.checkboxes.healthSurveyHexgrid) {
      elements.checkboxes.healthSurveyHexgrid.addEventListener(
        "change",
        (e) => {
          e.target.checked
            ? map.addLayer(layers.healthSurveyHexgrid)
            : map.removeLayer(layers.healthSurveyHexgrid);
        }
      );
    }

    await loadAdministrativeBoundaries();
    loadingManager.updateProgress("โหลดขอบเขตการปกครองเสร็จสิ้น");

    await loadHealthFacilities();
    loadingManager.updateProgress("โหลดสถานพยาบาลเสร็จสิ้น");

    await loadHealthcare();
    loadingManager.updateProgress("โหลดศูนย์พักพิงเสร็จสิ้น");

    await setupDiseaseToggles();
    loadingManager.updateProgress("ตั้งค่าข้อมูลโรคเสร็จสิ้น");

    await loadAndProcessPM25Data();
    loadingManager.updateProgress("ประมวลผล PM2.5 + ความเสี่ยงเสร็จสิ้น");

    // === Water Level Layers (3 ชั้น) ===
    await loadWaterLevelData();
    loadingManager.updateProgress("โหลดข้อมูลสถานีวัดน้ำเสร็จสิ้น");

    layers.waterLevelHexgrid = await createWaterLevelHexgrid();
    loadingManager.updateProgress("สร้าง Water Level HexGrid เสร็จสิ้น");

    layers.waterLevelPatientRiskHexgrid =
      await createWaterLevelPatientRiskHexgrid();
    loadingManager.updateProgress(
      "สร้าง Water + Patient Risk Hexgrid เสร็จสิ้น"
    );

    // เพิ่ม Water Level Layer Control (3 ชั้น)
    const waterLevelOverlays = {
      สถานีวัดระดับน้ำ: layers.waterLevel,
      "HexGrid ระดับน้ำ (IDW)": layers.waterLevelHexgrid,
      "ความเสี่ยงน้ำท่วม + ผู้ป่วย": layers.waterLevelPatientRiskHexgrid,
    };

    const waterLevelControl = L.control
      .layers(null, waterLevelOverlays, {
        position: "topright",
        collapsed: true,
      })
      .addTo(map);

    waterLevelControl.getContainer().classList.add("waterlevel-layers-control");

    // === Earthquake Layers (5 ชั้น) ===

    // 1. รอยเลื่อน
    await loadEarthquakeFaults();
    loadingManager.updateProgress("โหลดข้อมูลรอยเลื่อนเสร็จสิ้น");

    // 2. แผ่นดินไหว 24 ชม.
    await loadEarthquake24h();
    loadingManager.updateProgress("โหลดแผ่นดินไหว 24 ชม. เสร็จสิ้น");

    // 3. แผ่นดินไหวย้อนหลัง
    await loadEarthquakeHistorical();
    loadingManager.updateProgress("โหลดแผ่นดินไหวย้อนหลังเสร็จสิ้น");

    // 4. HexGrid แผ่นดินไหวย้อนหลัง
    layers.earthquakeHistoricalHexgrid =
      await createEarthquakeHistoricalHexgrid();
    loadingManager.updateProgress("สร้าง Historical Hexgrid เสร็จสิ้น");

    // 5. HexGrid ความเสี่ยงรวม
    layers.earthquakeComprehensiveRiskHexgrid =
      await createEarthquakeComprehensiveRiskHexgrid();
    loadingManager.updateProgress("สร้าง Comprehensive Risk Hexgrid เสร็จสิ้น");

    // สร้าง Layer Control
    const earthquakeOverlays = {};

    if (layers.earthquakeFaults?.getLayers().length > 0) {
      earthquakeOverlays["1️⃣ รอยเลื่อน"] = layers.earthquakeFaults;
    }

    if (layers.earthquake24h?.getLayers().length > 0) {
      earthquakeOverlays["2️⃣ แผ่นดินไหว 24 ชม."] = layers.earthquake24h;
    }

    if (layers.earthquakeHistorical?.getLayers().length > 0) {
      earthquakeOverlays["3️⃣ แผ่นดินไหวย้อนหลัง"] = layers.earthquakeHistorical;
    }

    if (layers.earthquakeHistoricalHexgrid) {
      earthquakeOverlays["4️⃣ HexGrid ประวัติแผ่นดินไหว"] =
        layers.earthquakeHistoricalHexgrid;
    }

    if (layers.earthquakeComprehensiveRiskHexgrid) {
      earthquakeOverlays["5️⃣ HexGrid ความเสี่ยงรวม"] =
        layers.earthquakeComprehensiveRiskHexgrid;
    }

    if (Object.keys(earthquakeOverlays).length > 0) {
      const earthquakeControl = L.control
        .layers(null, earthquakeOverlays, {
          position: "topright",
          collapsed: true,
        })
        .addTo(map);

      earthquakeControl
        .getContainer()
        .classList.add("earthquake-layers-control");
    }

    console.log("Map initialization complete!");
    loadingManager.complete();
  } catch (error) {
    console.error("Error during initialization:", error);
    loadingManager.statusText.textContent = "เกิดข้อผิดพลาด: " + error.message;
  }
}

// Start the application
initialize();
