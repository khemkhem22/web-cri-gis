//-------------------------------------------------------------------------------------------------------------------------------------
// กำหนดตัวแปรสำหรับเก็บข้อมูลและมาร์กเกอร์
// กำหนดตัวแปรสำหรับเก็บข้อมูลและมาร์กเกอร์
// กำหนดตัวแปรสำหรับเก็บข้อมูลและมาร์กเกอร์

// !
// ?
// TODO:
// เขื่อน----------------------------------------------------------------------------
let damData = [];
// let damCluster = L.markerClusterGroup();
// let damMarkers = [];
const damCluster = L.markerClusterGroup({
  iconCreateFunction: function (cluster) {
    const count = cluster.getChildCount();
    return L.divIcon({
      html: `<div class="custom-cluster-dam"><div>${count} อ่าง</div></div>`,
      className: "",
      iconSize: L.point(60, 60),
    });
  },
  showCoverageOnHover: false, // ปิด polygon สีฟ้าเวลา hover
  // spiderfyOnMaxZoom: false, // ปิดการ spiderfy เวลา zoom สุด
});
// เขื่อน----------------------------------------------------------------------------

// เขื่อน รายชม. --------------------------------------------------------------------
let damHourly = [];
const damHourlyCluster = L.markerClusterGroup({
  iconCreateFunction: function (cluster) {
    const count = cluster.getChildCount();
    return L.divIcon({
      html: `<div class="custom-cluster-dam"><div>${count} อ่าง</div></div>`,
      className: "",
      iconSize: L.point(60, 60),
    });
  },
  showCoverageOnHover: false, // ปิด polygon สีฟ้าเวลา hover
  // spiderfyOnMaxZoom: false, // ปิดการ spiderfy เวลา zoom สุด
});
// เขื่อน รายชม. --------------------------------------------------------------------

// เขื่อน ขนาดกลาง ------------------------------------------------------------------
let damMedium = [];
const damMediumCluster = L.markerClusterGroup({
  iconCreateFunction: function (cluster) {
    const count = cluster.getChildCount();
    return L.divIcon({
      html: `<div class="custom-cluster-dam"><div>${count} อ่าง</div></div>`,
      className: "",
      iconSize: L.point(60, 60),
    });
  },
  showCoverageOnHover: false, // ปิด polygon สีฟ้าเวลา hover
  // spiderfyOnMaxZoom: false, // ปิดการ spiderfy เวลา zoom สุด
});
// เขื่อน ขนาดกลาง ------------------------------------------------------------------

//สถานีวัดระดับน้ำ---------------------------------------------------------------------
let waterLevelData = [];
// let waterLevelCluster = L.markerClusterGroup();
// let waterLevelMarkers = [];
const waterLevelCluster = L.markerClusterGroup({
  iconCreateFunction: function (cluster) {
    const count = cluster.getChildCount();
    return L.divIcon({
      html: `<div class="custom-cluster-icon-water"><div>${count} สถานี</div></div>`,
      className: "",
      iconSize: L.point(60, 60),
    });
  },
  showCoverageOnHover: false,
  // spiderfyOnMaxZoom: false, // ปิดการ spiderfy เวลา zoom สุด
});
//สถานีวัดระดับน้ำ---------------------------------------------------------------------

//ฝนสะสม 24 ชั่วโมง------------------------------------------------------------------
let rain24hData = [];
let rain24hCluster = L.markerClusterGroup();
// let rain24hMarkers = [];
//ฝนสะสม 24 ชั่วโมง------------------------------------------------------------------

//ฝนวันนี้----------------------------------------------------------------------------
//วัดตั้งแต่ 7.00 ถึงเวลาปัจจุบัน
let rainTodayData = [];
let rainTodayCluster = L.markerClusterGroup();
// let rainTodayMarkers = [];
//ฝนวันนี้----------------------------------------------------------------------------

//ฝนเมื่อวาน-------------------------------------------------------------------------
let rainYesterdayData = [];
let rainYesterdayCluster = L.markerClusterGroup();
// let rainYesterdayMarkers = [];
//ฝนเมื่อวาน-------------------------------------------------------------------------

// ฝน 3 วัน-------------------------------------------------------------------------
let rain3dData = [];
let rain3dCluster = L.markerClusterGroup();
// let rain3dMarkers = [];
// ฝน 3 วัน-------------------------------------------------------------------------

//ฝน 5 วัน
let rain5dData = [];
let rain5dCluster = L.markerClusterGroup();
// let rain5dMarkers = [];

// ฝน 7 วัน
let rain7dData = [];
let rain7dCluster = L.markerClusterGroup();
// let rain7dMarkers = [];

// ฝน 15 วัน
let rain15dData = [];
let rain15dCluster = L.markerClusterGroup();
// let rain15dMarkers = [];

// ฝน 30 วัน
let rainMonthlyData = [];
let rainMonthlyCluster = L.markerClusterGroup();
// let rainMonthlyMarkers = [];

// ฝนรายปี
let rainYearlyData = [];
let rainYearlyCluster = L.markerClusterGroup();
// let rainYearlyMarkers = [];

let earthquakesData = [];
let earthquakesCluster = L.markerClusterGroup();

// อุณหภูมิสูงสุด
let temperatureMaxData = [];
let temperatureMaxCluster = L.markerClusterGroup();
// let temperatureMaxMarkers = [];

//ความชื้น
let humidData = [];
let humidCluster = L.markerClusterGroup();
// let humidMarkers = [];

// ความดัน
let pressureData = [];
let pressureCluster = L.markerClusterGroup();
// let pressureMarkers = [];

// ลม
let windData = [];
// let windMarkers = [];
let windCluster = L.markerClusterGroup();

// pm25
let pm25Data = [];
let pm25Cluster = L.markerClusterGroup();

// pm10
let pm10Data = [];
let pm10Cluster = L.markerClusterGroup();

//ไฟป่า3วัน
let forestFire3dData = [];
let forestFire3dMarker = [];

//ไฟป่า7วัน
let forestFire7dData = [];
let forestFire7dMarker = [];

//ไฟป่า30วัน
let forestFire30dData = [];
let forestFire30dMarker = [];
// let forestFire30dMarker = L.layerGroup();

//-------------------------------------------------------------------------------------------------------------------------------------
// สร้างแผนที่ด้วย Leaflet
// กำหนดตำแหน่งเริ่มต้นและซูม
const map = L.map("map").setView([19.872614891227336, 99.83887557184934], 9);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "OpenStreetMap",
}).addTo(map);
//-------------------------------------------------------------------------------------------------------------------------------------

// สร้างคลัสเตอร์สำหรับฝน 24 ชั่วโมง
// const rain24hCheckbox = document.getElementById("rain24h");
// rain24hCheckbox.disabled = true; // ปิดไว้ก่อนโหลดข้อมูล

// สร้างคลัสเตอร์สำหรับฝน 3 วัน
// const rain3dCheckbox = document.getElementById("rain3d");
// rain3dCheckbox.disabled = true; // ปิดไว้ก่อนโหลดข้อมูล

// const damCheckbox = document.getElementById("dam");
// damCheckbox.disabled = true; // ปิดไว้ก่อนโหลดข้อมูล

const waterLevelCheckbox = document.getElementById("waterLevel");
waterLevelCheckbox.disabled = true; // ปิดไว้ก่อนโหลดข้อมูล

const temperatureMaxCheckbox = document.getElementById("temperatureMax");
temperatureMaxCheckbox.disabled = true;

const humidCheckbox = document.getElementById("humid");
humidCheckbox.disabled = true;

const pressureCheckbox = document.getElementById("pressure");
pressureCheckbox.disabled = true;

const windCheckbox = document.getElementById("wind");
windCheckbox.disabled = true;

const provCheckbox = document.getElementById("prov");
provCheckbox.disabled = true;

const ampCheckbox = document.getElementById("amp");
ampCheckbox.disabled = true;

const tmbCheckbox = document.getElementById("tmb");
tmbCheckbox.disabled = true;

const railwayCheckbox = document.getElementById("railway");
railwayCheckbox.disabled = true; // ปิดไว้ก่อนโหลดข้อมูล

const roadCheckbox = document.getElementById("road");
roadCheckbox.disabled = true; // ปิดไว้ก่อนโหลดข้อมูล

const provHealthCheckbox = document.getElementById("provHealth");
provHealthCheckbox.disabled = true; // ปิดไว้ก่อนโหลดข้อมูล

const provHealthFacilitiesCheckbox = document.getElementById(
  "healthPromotingHospital"
);
provHealthFacilitiesCheckbox.disabled = true; // ปิดไว้ก่อนโหลดข้อมูล

const earthquakesCheckbox = document.getElementById("earthquakes");
earthquakesCheckbox.disabled = true; // ปิดไว้ก่อนโหลดข้อมูล

// const forestFire3dCheckbox = document.getElementById("forestfire3d");
// forestFire3dCheckbox.disabled = true;

// const forestFire7dCheckbox = document.getElementById("forestfire7d");
// forestFire7dCheckbox.disabled = true;

// const forestFire30dCheckbox = document.getElementById("forestfire30d");
// forestFire30dCheckbox.disabled = true;

// const burnAreaCheckbox = document.getElementById("burnarea");
// burnAreaCheckbox.disabled = true;

//-------------------------------------------------------------------------------------------------------------------------------------
/// WMS
/// WMS
/// WMS

const droughtriskareasindex7dCheckbox = document.getElementById(
  "droughtriskareasindex7d"
);

const Humiditydifferenceindex7dCheckbox = document.getElementById(
  "humiditydifferenceindex7d"
);

const SoilMoisture7dCheckbox = document.getElementById("soilmoisture7d");

const wmsforestFire1dCheckbox = document.getElementById("forestfire1dwms");

const wmsforestFire3dCheckbox = document.getElementById("forestfire3dwms");

const wmsforestFire7dCheckbox = document.getElementById("forestfire7dwms");

const wmsforestFire30dCheckbox = document.getElementById("forestfire30dwms");

const wmsBurnAreaCheckbox = document.getElementById("burnareawms");

const wmsBurnTraceAreaCheckbox = document.getElementById("burntracearea");

const wmsFoodArea3dCheckbox = document.getElementById("floodarea3dwms");

const wmsFoodArea7dCheckbox = document.getElementById("floodarea7dwms");

const wmsFoodArea30dCheckbox = document.getElementById("floodarea30dwms");

const wmsRepeatedlyFloodedAreasCheckbox = document.getElementById(
  "repeatedlyfloodedareaswms"
);

//-------------------------------------------------------------------------------------------------------------------------------------
/// WMS
/// WMS
/// WMS

const wmsDroughtRiskAreaIndex7d = L.tileLayer.wms(
  "./inc/getDroughtRiskAreaIndex7d.php",
  {
    layers: "6799acce8d739fff9dacee2f",
    format: "image/png",
    transparent: true,
    version: "1.1.1",
    crs: L.CRS.EPSG32647,
    attribution: "GISTDA",
    uppercase: true,
  }
);

const wmsHumiditydifferenceindex7d = L.tileLayer.wms(
  "./inc/getHumiditydifferenceindex7d.php",
  {
    layers: "6799acf27966ebcdded074a8",
    format: "image/png",
    transparent: true,
    version: "1.1.1",
    crs: L.CRS.EPSG32647,
    attribution: "GISTDA",
    uppercase: true,
  }
);

const wmsSoilMoisture = L.tileLayer.wms("./inc/getSoilMoisture7d.php", {
  layers: "6799ace4582fb798d9a87895",
  format: "image/png",
  transparent: true,
  version: "1.1.1",
  crs: L.CRS.EPSG32647,
  attribution: "GISTDA",
  uppercase: true,
});

Humiditydifferenceindex7dCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(wmsHumiditydifferenceindex7d);
  } else {
    map.removeLayer(wmsHumiditydifferenceindex7d);
  }
});

droughtriskareasindex7dCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(wmsDroughtRiskAreaIndex7d);
  } else {
    map.removeLayer(wmsDroughtRiskAreaIndex7d);
  }
});

SoilMoisture7dCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(wmsSoilMoisture);
  } else {
    map.removeLayer(wmsSoilMoisture);
  }
});

//! ไฟป่า 3d
const wmsForestFire3d = L.tileLayer.wms("./inc/getForestFire3dwms.php", {
  layers: "66c9a4cf1096e529d686a3d2",
  format: "image/png",
  transparent: true,
  version: "1.1.1",
  crs: L.CRS.EPSG32647,
  attribution: "GISTDA",
  uppercase: true,
});

wmsforestFire3dCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(wmsForestFire3d);
  } else {
    map.removeLayer(wmsForestFire3d);
  }
});
//! ไฟป่า 7d
const wmsForestFire7d = L.tileLayer.wms("./inc/getForestFire7dwms.php", {
  layers: "66c9a588ef0689bff43a581b",
  format: "image/png",
  transparent: true,
  version: "1.1.1",
  crs: L.CRS.EPSG32647,
  attribution: "GISTDA",
  uppercase: true,
});

wmsforestFire7dCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(wmsForestFire7d);
  } else {
    map.removeLayer(wmsForestFire7d);
  }
});
//! ไฟป่า 30d
const wmsForestFire30d = L.tileLayer.wms("./inc/getForestFire30dwms.php", {
  layers: "66c9a62bb16bb6c473603222",
  format: "image/png",
  transparent: true,
  version: "1.1.1",
  crs: L.CRS.EPSG32647,
  attribution: "GISTDA",
  uppercase: true,
});

wmsforestFire30dCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(wmsForestFire30d);
  } else {
    map.removeLayer(wmsForestFire30d);
  }
});

//! พื้นที่เผาไหม้ซ้ำซาก
const wmsBurnArea = L.tileLayer.wms("./inc/getBurnAreawms.php", {
  layers: "6799a6efa6bcbd0e268cf1ad",
  format: "image/png",
  transparent: true,
  version: "1.1.1",
  crs: L.CRS.EPSG32647,
  attribution: "GISTDA",
  uppercase: true,
});

wmsBurnAreaCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(wmsBurnArea);
  } else {
    map.removeLayer(wmsBurnArea);
  }
});

//! ข้อมูลพื้นที่ร่องรอยเผาไหม้ รายสัปดาห์
const wmsBurnTraceArea = L.tileLayer.wms("./inc/getBurnTraceArea.php", {
  layers: "6799a5846f832362f99030e5",
  format: "image/png",
  transparent: true,
  version: "1.1.1",
  crs: L.CRS.EPSG32647,
  attribution: "GISTDA",
  uppercase: true,
});

wmsBurnTraceAreaCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(wmsBurnTraceArea);
  } else {
    map.removeLayer(wmsBurnTraceArea);
  }
});

//!ข้อมูลพื้นที่น้ำท่วม 3 วันล่าสุด
const wmsFoodArea3d = L.tileLayer.wms("./inc/getFloodArea3dwms.php", {
  layers: "676e3d66d710b3b9a64a503e",
  format: "image/png",
  transparent: true,
  version: "1.1.1",
  crs: L.CRS.EPSG32647,
  attribution: "GISTDA",
  uppercase: true,
});

wmsFoodArea3dCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(wmsFoodArea3d);
  } else {
    map.removeLayer(wmsFoodArea3d);
  }
});

//!ข้อมูลพื้นที่น้ำท่วม 7 วันล่าสุด
const wmsFoodArea7d = L.tileLayer.wms("./inc/getFloodArea7dwms.php", {
  layers: "673bffd740c0fc078a820adb",
  format: "image/png",
  transparent: true,
  version: "1.1.1",
  crs: L.CRS.EPSG32647,
  attribution: "GISTDA",
  uppercase: true,
});

wmsFoodArea7dCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(wmsFoodArea7d);
  } else {
    map.removeLayer(wmsFoodArea7d);
  }
});

//!ข้อมูลพื้นที่น้ำท่วม 30 วันล่าสุด
const wmsFoodArea30d = L.tileLayer.wms("./inc/getFloodArea30dwms.php", {
  layers: "673c0081a9d1a551eebff626",
  format: "image/png",
  transparent: true,
  version: "1.1.1",
  crs: L.CRS.EPSG32647,
  attribution: "GISTDA",
  uppercase: true,
});

wmsFoodArea30dCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(wmsFoodArea30d);
  } else {
    map.removeLayer(wmsFoodArea30d);
  }
});

//!ข้อมูลพื้นที่น้ำท่วมซ้ำซาก
const wmsRepeatedlyFloodedAreas = L.tileLayer.wms(
  "./inc/getRepeatedlyFloodedAreas.php",
  {
    layers: "6799ab8c6f832362f99030e6",
    format: "image/png",
    transparent: true,
    version: "1.1.1",
    crs: L.CRS.EPSG32647,
    attribution: "GISTDA",
    uppercase: true,
  }
);

wmsRepeatedlyFloodedAreasCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(wmsRepeatedlyFloodedAreas);
  } else {
    map.removeLayer(wmsRepeatedlyFloodedAreas);
  }
});
//-------------------------------------------------------------------------------------------------------------------------------------
// DATABASE
// DATABASE
// DATABASE
// DATABASE

//จังหวัด--------------------------------------------------------------------------------------------------
let provData = L.geoJSON(null, {
  style: function (feature) {
    return {
      color: "#9900FF",
      weight: 3,
      opacity: 0.65,
      dashArray: "10, 5",
      fillColor: "#C9A0FF",
      fillOpacity: 0.35,
    };
  },
  onEachFeature: function (feature, layer) {
    layer.bindPopup(`
      <div>
        <b>ชื่อจังหวัด (TH) :</b> <span>${feature.properties.prov_nam_t}</span><br>
        <b>ชื่อจังหวัด (EN) :</b> <span>${feature.properties.prov_nam_e}</span><br>
        <b>พื้นที่ :</b> <span>${feature.properties.shape_area}</span><br>
        <b>ความยาว :</b> <span>${feature.properties.shape_leng}</span><br>
      </div>
    `);
    layer.on({
      mouseover: function (e) {
        // Highlight เมื่อ hover
        const layer = e.target;
        layer.setStyle({
          weight: 5,
          color: "#FF4081",
          dashArray: "",
          fillColor: "#CC33CC",
          fillOpacity: 0.5,
        });
        if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
          layer.bringToFront();
        }
      },
      mouseout: function (e) {
        // คืนค่า style เมื่อเมาส์ออก
        provData.resetStyle(e.target);
      },
    });
  },
});
axios
  .get("./inc/getProv.php")
  .then(function (response) {
    provData.clearLayers();
    provData.addData(response.data);
    provCheckbox.disabled = false; // เปิดให้กดได้หลังโหลดเสร็จ
    console.log("provData:จังหวัด", response.data);
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });

provCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(provData); // แสดง marker คลัสเตอร์ทั้งหมด
  } else {
    map.removeLayer(provData); // ซ่อน marker คลัสเตอร์ทั้งหมด
  }
});

//อำเภอ--------------------------------------------------------------------------------------------------
let ampData = L.geoJSON(null, {
  style: function (feature) {
    return {
      color: "#FF4500",
      weight: 3,
      opacity: 0.65,
      dashArray: "10, 5",
      fillColor: "#FF6347",
      fillOpacity: 0.35,
    };
  },
  onEachFeature: function (feature, layer) {
    layer.bindPopup(`
      <div>
          <b>ชื่ออำเภอ (TH) :</b> ${feature.properties.amphoe_t}<br>
          <b>ชื่ออำเภอ (EN) :</b> ${feature.properties.amphoe_e}<br>
          <b>จังหวัด (TH) :</b> ${feature.properties.prov_nam_t}<br>
          <b>จังหวัด (EN) :</b> ${feature.properties.prov_nam_e}<br>
          <b>พื้นที่ :</b> ${feature.properties.shape_area}<br>
          <b>ความยาว :</b> ${feature.properties.shape_leng}<br>
      </div>
    `);
    layer.on({
      mouseover: function (e) {
        // Highlight เมื่อ hover
        const layer = e.target;
        layer.setStyle({
          weight: 5,
          color: "#FF00FF",
          dashArray: "",
          fillColor: "#FF69B4",
          fillOpacity: 0.5,
        });
        if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
          layer.bringToFront();
        }
      },
      mouseout: function (e) {
        // คืนค่า style เมื่อเมาส์ออก
        ampData.resetStyle(e.target);
      },
    });
  },
});
axios
  .get("./inc/getAmp.php")
  .then(function (response) {
    ampData.clearLayers();
    ampData.addData(response.data);
    ampCheckbox.disabled = false; // เปิดให้กดได้หลังโหลดเสร็จ
    console.log("ampData:อำเภอ", response.data);
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });

ampCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(ampData); // แสดง marker คลัสเตอร์ทั้งหมด
  } else {
    map.removeLayer(ampData); // ซ่อน marker คลัสเตอร์ทั้งหมด
  }
});

//ตำบล---------------------------------------------------------------------------------------------------
let tmbData = L.geoJSON(null, {
  style: function (feature) {
    return {
      color: "#0000FF",
      weight: 3,
      opacity: 0.65,
      dashArray: "10, 5",
      fillColor: "#6495ED",
      fillOpacity: 0.35,
    };
  },
  onEachFeature: function (feature, layer) {
    layer.bindPopup(`
        <div>
            <b>ชื่อตำบล (TH):</b> ${feature.properties.tam_nam_t}<br>
            <b>อำเภอ (TH) :</b> ${feature.properties.amphoe_t}<br>
            <b>อำเภอ (EN) :</b> ${feature.properties.amphoe_e}<br>
            <b>จังหวัด (TH) :</b> ${feature.properties.prov_nam_t}<br>
            <b>จังหวัด (EN) :</b> ${feature.properties.prov_nam_e}<br>
            <b>พื้นที่ :</b> ${feature.properties.shape_area}<br>
            <b>ความยาว :</b> ${feature.properties.shape_leng}<br>
        </div>
    `);
    layer.on({
      mouseover: function (e) {
        // Highlight เมื่อ hover
        const layer = e.target;
        layer.setStyle({
          weight: 5,
          color: "#228B22",
          dashArray: "",
          fillColor: "#98FB98",
          fillOpacity: 0.5,
        });
        if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
          layer.bringToFront();
        }
      },
      mouseout: function (e) {
        // คืนค่า style เมื่อเมาส์ออก
        tmbData.resetStyle(e.target);
      },
    });
  },
});
axios
  .get("./inc/getTmb.php")
  .then(function (response) {
    tmbData.clearLayers();
    tmbData.addData(response.data);
    tmbCheckbox.disabled = false; // เปิดให้กดได้หลังโหลดเสร็จ
    console.log("tmbData:ตำบล", response.data);
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });

tmbCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(tmbData); // แสดง marker คลัสเตอร์ทั้งหมด
  } else {
    map.removeLayer(tmbData); // ซ่อน marker คลัสเตอร์ทั้งหมด
  }
});

//ทางรถไฟ------------------------------------------------------------------------------------------------
let railwayData = L.geoJSON(null, {
  style: function (feature) {
    return {
      color: "#7B68EE",
      weight: 4,
      opacity: 0.9,
      dashArray: "5, 5", // เส้นประที่เว้นระยะ 5px และ 5px
      lineCap: "round",
      lineJoin: "round",
    };
  },
  onEachFeature: function (feature, layer) {
    layer.bindPopup(`
      <div>
          <b>ชื่อ (TH):</b> ${feature.properties.name_t}<br>
          <b>ชื่อ (EN):</b> ${feature.properties.name_e}<br>
      </div>
    `);
  },
});
axios
  .get("./inc/getRailway.php")
  .then(function (response) {
    railwayData.clearLayers();
    railwayData.addData(response.data);
    railwayCheckbox.disabled = false; // เปิดให้กดได้หลังโหลดเสร็จ
    console.log("railwayData:ทางรถไฟ", response.data);
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });

railwayCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(railwayData); // แสดง marker คลัสเตอร์ทั้งหมด
  } else {
    map.removeLayer(railwayData); // ซ่อน marker คลัสเตอร์ทั้งหมด
  }
});

//ถนน----------------------------------------------------------------------------------------------------
let roadData = L.geoJSON(null, {
  style: function (feature) {
    return {
      color: "#FF8C00",
      weight: 4,
      opacity: 0.9,
      dashArray: "5, 5", // เส้นประที่เว้นระยะ 5px และ 5px
      lineCap: "round",
      lineJoin: "round",
    };
  },
  onEachFeature: function (feature, layer) {
    layer.bindPopup(`
      <div>
          <b>ชื่อ (TH):</b> ${feature.properties.rdlnnamt}<br>
      </div>
    `);
  },
});

axios
  .get("./inc/getRoad.php")
  .then(function (response) {
    roadData.clearLayers();
    roadData.addData(response.data);
    console.log("roadData:ถนน", response.data);
    roadCheckbox.disabled = false; // เปิดให้กดได้หลังโหลดเสร็จ
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });

roadCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(roadData); // แสดง marker คลัสเตอร์ทั้งหมด
  } else {
    map.removeLayer(roadData); // ซ่อน marker คลัสเตอร์ทั้งหมด
  }
});

//สาธารณสุขจังหวัด---------------------------------------------------------------------------------
let provHealthDataIcon = L.icon({
  iconUrl: "./imgs/hospital.png", // ที่อยู่ของรูปไอคอน
  iconSize: [32, 32], // ขนาดของไอคอน
  iconAnchor: [16, 32], // จุดยึดไอคอน (ตรงกลางล่างของไอคอน)
  popupAnchor: [0, -32], // จุดยึดสำหรับ popup (เช่น เมื่อต้องการให้ popup แสดงตำแหน่งที่ตรงกับ Marker)
});

let provHealthData = L.geoJSON(null, {
  pointToLayer: function (_feature, latlng) {
    // กำหนดไอคอนแบบกำหนดเองสำหรับแต่ละจุด
    return L.marker(latlng, { icon: provHealthDataIcon });
  },

  onEachFeature: function (feature, layer) {
    layer.bindPopup(`
      <div>
          <b>ชื่อ (TH):</b> ${feature.properties.name_t}<br>
          <b>จังหวัด:</b> ${feature.properties.province_t}<br>
      </div>
    `);
  },
});

axios
  .get("./inc/getProvincialHealth.php")
  .then(function (response) {
    provHealthData.clearLayers();
    provHealthData.addData(response.data);
    console.log("provHealthData:สาธารณสุขจังหวัด", response.data);
    provHealthCheckbox.disabled = false; // เปิดให้กดได้หลังโหลดเสร็จ
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });

provHealthCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(provHealthData); // แสดง marker คลัสเตอร์ทั้งหมด
  } else {
    map.removeLayer(provHealthData); // ซ่อน marker คลัสเตอร์ทั้งหมด
  }
});

//โรงพยาบาลส่งเสริมสุขภาพ-----------------------------------------------------------------------------
let provHealthFacilitiesDataIcon = L.icon({
  iconUrl: "./imgs/cardiogram.png", // ที่อยู่ของรูปไอคอน
  iconSize: [32, 32], // ขนาดของไอคอน
  iconAnchor: [16, 32], // จุดยึดไอคอน (ตรงกลางล่างของไอคอน)
  popupAnchor: [0, -32], // จุดยึดสำหรับ popup (เช่น เมื่อต้องการให้ popup แสดงตำแหน่งที่ตรงกับ Marker)
});

let provHealthFacilitiesData = L.geoJSON(null, {
  pointToLayer: function (_feature, latlng) {
    // กำหนดไอคอนแบบกำหนดเองสำหรับแต่ละจุด
    return L.marker(latlng, { icon: provHealthFacilitiesDataIcon });
  },

  onEachFeature: function (feature, layer) {
    layer.bindPopup(`
      <div>
          <b>ชื่อ (TH):</b> ${feature.properties.agency}<br>
          <b>ministry:</b> ${feature.properties.ministry}<br>
          <b>department:</b> ${feature.properties.department}<br>
      </div>
    `);
  },
});

axios
  .get("./inc/getHealthFacilities.php")
  .then(function (response) {
    provHealthFacilitiesData.clearLayers();
    provHealthFacilitiesData.addData(response.data);
    console.log(
      "provHealthFacilitiesData:โรงพยาบาลส่งเสริมสุขภาพ",
      response.data
    );
    provHealthFacilitiesCheckbox.disabled = false; // เปิดให้กดได้หลังโหลดเสร็จ
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });

provHealthFacilitiesCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(provHealthFacilitiesData); // แสดง marker คลัสเตอร์ทั้งหมด
  } else {
    map.removeLayer(provHealthFacilitiesData); // ซ่อน marker คลัสเตอร์ทั้งหมด
  }
});

//! ข้อมูลพื้นที่เผาไหม้ซ้ำซาก --------------------------------------------------------------------------------
//! ข้อมูลพื้นที่เผาไหม้ซ้ำซาก --------------------------------------------------------------------------------
//! ข้อมูลพื้นที่เผาไหม้ซ้ำซาก --------------------------------------------------------------------------------

// let burnAreaLayer = L.geoJSON(null, {
//   style: {
//     color: "#FF6600",
//     weight: 2,
//     opacity: 0.8,
//     fillColor: "#FF9933",
//     fillOpacity: 0.4,
//   },
//   onEachFeature: function (feature, layer) {
//     const p = feature.properties;
//     layer.bindPopup(`
//       <div>
//         <b>จังหวัด:</b> ${p.pv_tn || "-"}<br>
//         <b>อำเภอ:</b> ${p.ap_tn || "-"}<br>
//         <b>ตำบล:</b> ${p.tb_tn || "-"}<br>
//         <b>พื้นที่ (ไร่):</b> ${p.area_rai?.toFixed(2) || "-"}<br>
//         <b>ปี 2023:</b> ${p.y2023 === 1 ? "พบ" : "ไม่พบ"}<br>
//         <b>ปี 2024:</b> ${p.y2024 === 1 ? "พบ" : "ไม่พบ"}<br>
//         <b>ปี 2025:</b> ${p.y2025 === 1 ? "พบ" : "ไม่พบ"}
//       </div>
//     `);
//   },
// });

// //burnarea
// axios
//   .get("./inc/getBurnArea.php")
//   .then(function (response) {
//     const features = response.data.features;
//     burnAreaLayer.addData(features); // ← ใส่ข้อมูลลง layer
//     burnAreaCheckbox.disabled = false; // เปิด checkbox
//   })
//   .catch(function (error) {
//     console.error("เกิดข้อผิดพลาด:", error);
//   });

// burnAreaCheckbox.addEventListener("change", function () {
//   if (this.checked) {
//     map.addLayer(burnAreaLayer); // แสดง layer polygon
//   } else {
//     map.removeLayer(burnAreaLayer); // ซ่อน layer polygon
//   }
// });

//-------------------------------------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------------------------------------
//เขื่อน
axios
  .get("./inc/getDam.php")
  .then(function (response) {
    damData = response.data.dam.data.data; // ← ตรวจสอบว่าเป็น data หรือ data.data
    console.log("damData:เขื่อน", damData);
    updateDamMarkers(damData);
    // updateDamMarkers(damCluster);
    // damCheckbox.disabled = false; // เปิดให้กดได้หลังโหลดเสร็จ
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
//เขื่อน/ชม.
axios
  .get("./inc/getDamHourly.php")
  .then(function (response) {
    damHourly = response.data.data.dam_hourly; // ← ตรวจสอบว่าเป็น data หรือ data.data
    console.log("damHourly:เขื่อน", damHourly);
    updateDamHourlyMarkers(damHourly);
    // updateDamMarkers(damCluster);
    // damCheckbox.disabled = false; // เปิดให้กดได้หลังโหลดเสร็จ
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
//เขื่อนขนาดกลาง
axios
  .get("./inc/getDamMedium.php")
  .then(function (response) {
    damMedium = response.data.data.dam_medium; // ← ตรวจสอบว่าเป็น data หรือ data.data
    console.log("damMedium:เขื่อน", damMedium);
    updateDamMediumMarkers(damMedium);
    // updateDamMarkers(damCluster);
    // damCheckbox.disabled = false; // เปิดให้กดได้หลังโหลดเสร็จ
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
// สถานีวัดระดับน้ำ
axios
  .get("./inc/getWaterLevel.php")
  .then(function (response) {
    waterLevelData = response.data.waterlevel_data.data; // ← ตรวจสอบว่าเป็น data หรือ data.data
    console.log("waterLevelData:สถานีวัดระดับน้ำ", waterLevelData);
    updateWaterLevelMarkers(waterLevelData);
    waterLevelCheckbox.disabled = false; // เปิดให้กดได้หลังโหลดเสร็จ
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
// ฝนสะสม 24 ชั่วโมง
axios
  .get("./inc/getRain24h.php")
  .then(function (response) {
    rain24hData = response.data.data; // ← ตรวจสอบว่าเป็น data หรือ data.data
    console.log("rain24hData:ฝนสะสม 24 ชั่วโมง", rain24hData);

    updateRain24hMarkers(rain24hData);
    // rain24hCheckbox.disabled = false; // เปิดให้กดได้หลังโหลดเสร็จ
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
//ฝนวันนี้
axios
  .get("./inc/getRainToday.php")
  .then(function (response) {
    rainTodayData = response.data.data; // ← ตรวจสอบว่าเป็น data หรือ data.data
    console.log("rainTodayData:ฝนวันนี้", rainTodayData);
    updateRainTodaysMarkers(rainTodayData);
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
//ฝนเมื่อวาน
axios
  .get("./inc/getRainYesterday.php")
  .then(function (response) {
    rainYesterdayData = response.data.data; // ← ตรวจสอบว่าเป็น data หรือ data.data
    console.log("rainYesterdayData:ฝนเมื่อวาน", rainYesterdayData);
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
//ฝน 3 วัน
axios
  .get("./inc/getRain3d.php")
  .then(function (response) {
    rain3dData = response.data.data; // ← ตรวจสอบว่าเป็น data หรือ data.data
    console.log("rain3dData:ฝน 3 วัน", rain3dData);

    updateRain3dMarkers(rain3dData);
    // rain3dCheckbox.disabled = false; // เปิดให้กดได้หลังโหลดเสร็จ
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
//ฝน 5 วัน
axios
  .get("./inc/getRain5d.php")
  .then(function (response) {
    rain5dData = response.data.data; // ← ตรวจสอบว่าเป็น data หรือ data.data
    console.log("rain5dData:ฝน 5 วัน", rain5dData);
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
//ฝน 7 วัน
axios
  .get("./inc/getRain7d.php")
  .then(function (response) {
    rain7dData = response.data.data; // ← ตรวจสอบว่าเป็น data หรือ data.data
    console.log("rain7dData:ฝน 7 วัน", rain7dData);
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
//ฝน 15 วัน
axios
  .get("./inc/getRain15d.php")
  .then(function (response) {
    rain15dData = response.data.data; // ← ตรวจสอบว่าเป็น data หรือ data.data
    console.log("rain15dData:ฝน 15 วัน", rain15dData);
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
//ฝน 30 วัน
axios
  .get("./inc/getRainMonthly.php")
  .then(function (response) {
    rainMonthlyData = response.data.data; // ← ตรวจสอบว่าเป็น data หรือ data.data
    console.log("rainMonthlyData:ฝน 30 วัน/เดือน", rainMonthlyData);
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
//ฝนรายปี
axios
  .get("./inc/getRainYearly.php")
  .then(function (response) {
    rainYearlyData = response.data.data; // ← ตรวจสอบว่าเป็น data หรือ data.data
    console.log("rainYearlyData:ฝนรายปี", rainYearlyData);
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });

//อุณหภูมิสูงสุด
axios
  .get("./inc/getTemperature.php")
  .then(function (response) {
    temperatureMaxData = response.data.data.data; // ← ตรวจสอบว่าเป็น data หรือ data.data
    console.log("temperatureMaxData:อุณหภูมิสูงสุด", temperatureMaxData);
    updateTemperatureMaxMarkers(temperatureMaxData);
    temperatureMaxCheckbox.disabled = false;
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
// ความชื้น
axios
  .get("./inc/getHumid.php")
  .then(function (response) {
    humidData = response.data.data; // ← ตรวจสอบว่าเป็น data หรือ data.data
    console.log("humidData:ความชื้น", humidData);
    updateHumidMarkers(humidData);
    humidCheckbox.disabled = false;
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
// ความดัน
axios
  .get("./inc/getPressure.php")
  .then(function (response) {
    pressureData = response.data.data; // ← ตรวจสอบว่าเป็น data หรือ data.data
    console.log("pressureData:ความดัน", pressureData);
    updatePressureMarkers(pressureData);
    pressureCheckbox.disabled = false;
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
//ลม
axios
  .get("./inc/getWeather.php")
  .then(function (response) {
    windData = response.data.wind.data;
    console.log("windData:ลม", windData);
    updateWinddMarkers(windData);
    windCheckbox.disabled = false;
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
//pm25
axios
  .get("./inc/getWeather.php")
  .then(function (response) {
    pm25Data = response.data.pm25.data;
    console.log("pm25Data:pm25", pm25Data);
    updatePm25Markers(pm25Data);
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
//pm10
axios
  .get("./inc/getWeather.php")
  .then(function (response) {
    pm10Data = response.data.pm10.data;
    console.log("pm10Data:pm10", pm10Data);
    updatePm10Markers(pm10Data);
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
//แผ่นดินไหว
axios
  .get("./inc/getEarthquakes.php")
  .then(function (response) {
    earthquakesData = response.data.DailyEarthquakes; // ← ตรวจสอบว่าเป็น data หรือ data.data
    console.log("earthquakesData:แผ่นดินไหว", earthquakesData);
    updateEarthquakesMarkers(earthquakesData);
    earthquakesCheckbox.disabled = false; // เปิดให้กดได้หลังโหลดเสร็จ
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
//ไฟป่า 3 วัน
// axios
//   .get("./inc/getForestFire3d.php")
//   .then(function (response) {
//     const forestFire3dData = response.data.features;
//     console.log("forestFire3dData:ไฟป่า 3 วัน", forestFire3dData);
//     // updateForestFire3dMarkers(forestFire3dData);
//     updateForestFireMarkers(forestFire3dData, forestFire3dMarker);
//     forestFire3dCheckbox.disabled = false; // เปิดให้กดได้หลังโหลดเสร็จ
//   })
//   .catch(function (error) {
//     console.error("เกิดข้อผิดพลาด:", error);
//   });

//ไฟป่า 7 วัน
// axios
//   .get("./inc/getForestFire7d.php")
//   .then(function (response) {
//     const forestFire7dData = response.data.features;
//     console.log("forestFire7dData:ไฟป่า 7 วัน", forestFire7dData);
//     // updateForestFire3dMarkers(forestFire7dData);
//     updateForestFireMarkers(forestFire7dData, forestFire7dMarker);
//     forestFire7dCheckbox.disabled = false; // เปิดให้กดได้หลังโหลดเสร็จ
//   })
//   .catch(function (error) {
//     console.error("เกิดข้อผิดพลาด:", error);
//   });

//ไฟป่า 30 วัน
// axios
//   .get("./inc/getForestFire30d.php")
//   .then(function (response) {
//     forestFire30dData = response.data.features; // ← ตรวจสอบว่าเป็น data หรือ data.data
//     console.log("forestFire30dData:ไฟป่า 30 วัน", forestFire30dData);
//     // updateForestFire30dMarkers(forestFire30dData);
//     updateForestFireMarkers(forestFire30dData, forestFire30dMarker);
//     forestFire30dCheckbox.disabled = false; // เปิดให้กดได้หลังโหลดเสร็จ
//   })
//   .catch(function (error) {
//     console.error("เกิดข้อผิดพลาด:", error);
//   });

//-------------------------------------------------------------------------------------------------------------------------------------
//ตัวอย่างการเขียน//ตัวอย่างการเขียน//ตัวอย่างการเขียน//ตัวอย่างการเขียน
//ตัวอย่างการเขียน//ตัวอย่างการเขียน//ตัวอย่างการเขียน//ตัวอย่างการเขียน
//ตัวอย่างการเขียน//ตัวอย่างการเขียน//ตัวอย่างการเขียน//ตัวอย่างการเขียน

// function updateRain24hMarkers(rain24hData) {
//   rain24hData.forEach((data) => {
//     let lat = data.station.tele_station_lat;
//     let lng = data.station.tele_station_long;
//     let name = data.station.tele_station_name.th;
//     let rain = data.rain_24h;

//     let marker = L.marker([lat, lng]).bindPopup(
//       `<b>${name}</b><br>ฝน 24 ชม.: ${rain} มม.`
//     );

//     rain24hMarkers.push(marker);
//   });
// }

// function updateRain24hMarkers(rain24hData) {
//   // rain24hCluster.clearLayers(); // ล้าง marker เก่า (ถ้ามี)

//   rain24hData.forEach((data) => {
//     let lat = data.station.tele_station_lat;
//     let lng = data.station.tele_station_long;
//     let name = data.station.tele_station_name.th;
//     let rain = data.rain_24h;

//     let marker = L.marker([lat, lng]).bindPopup(
//       `<b>${name}</b><br>ฝน 24 ชม.: ${rain} มม.`
//     );

//     rain24hCluster.addLayer(marker); // เพิ่มลงคลัสเตอร์
//   });

//   // map.addLayer(rain24hCluster); // เพิ่มลงแผนที่ (ครั้งเดียวพอ)
// }

// rain24hCheckbox.addEventListener("change", function () {
//   if (this.checked) {
//     rain24hMarkers.forEach((marker) => marker.addTo(map));
//   } else {
//     rain24hMarkers.forEach((marker) => map.removeLayer(marker));
//   }
// });
//---------------------------------------------dam--------------------------------------------------------
//---------------------------------------------dam--------------------------------------------------------
//---------------------------------------------dam--------------------------------------------------------

function getDamIcon(dam_storage_percent) {
  let colorStoragePercent = "";
  let textStoragePercent = "";

  let backgroundGaugeColor = "#38ef7d"; // Default

  if (dam_storage_percent > 100) {
    textStoragePercent = "ล้นเขื่อน";
  } else if (dam_storage_percent > 80) {
    textStoragePercent = "มาก";
  } else if (dam_storage_percent > 50) {
    textStoragePercent = "ปานกลาง";
  } else if (dam_storage_percent > 30) {
    textStoragePercent = "น้อย";
  } else {
    textStoragePercent = "น้อยวิกฤต";
  }

  if (dam_storage_percent > 100) {
    colorStoragePercent = "#FF0000"; // แดง - ล้นเขื่อน
  } else if (dam_storage_percent > 80) {
    colorStoragePercent = "#FF8C00"; // ส้ม - มาก
  } else if (dam_storage_percent > 50) {
    colorStoragePercent = "#0000CD"; // น้ำเงิน - ปานกลาง
  } else if (dam_storage_percent > 30) {
    colorStoragePercent = "#32CD32"; // เขียว - น้อย
  } else {
    colorStoragePercent = "#FFFF00"; // เหลือง - น้อยวิกฤต
  }

  const description = `${dam_storage_percent.toFixed(1)}%`;

  // return L.divIcon({
  //   html: `<div class="damIcon">
  //             <div><img src="./imgs/hydro-dam.png" width="40" height="40"></div>
  //             <div>
  //               <div class="nameIcon">อ่างเก็บน้ำขนาดใหญ่</div>
  //               <div style="background-color:${colorStoragePercent};">${textStoragePercent}</div>
  //               <div class="gauge-container">
  //                 <div class="gauge-bar">${description}</div>
  //               </div>
  //             </div>
  //          </div>`,
  //   iconSize: [40, 40],
  //   iconAnchor: [45, 50],
  //   className: "",
  // });

  return L.divIcon({
    html: `<div class="damIcon">
              <div><img src="./imgs/hydro-dam.png" width="40" height="40"></div>
              <div>
                <div class="nameIcon">อ่างเก็บน้ำขนาดใหญ่</div>
                <div style="background-color:${colorStoragePercent};">${textStoragePercent}</div>
                <div class="gauge-container">
                  <div class="gauge-text">${description}</div>
                  <div class="gauge-bar" style="width:${dam_storage_percent}%; background-color: ${colorStoragePercent};"></div>
                </div>
              </div>
           </div>`,
    iconSize: [40, 40],
    iconAnchor: [45, 50],
    className: "",
  });
}

function updateDamMarkers(damData) {
  damData.forEach((data) => {
    let lat = data.dam.dam_lat;
    let lng = data.dam.dam_long;
    let name = data.dam.dam_name.th;
    let dam_storage = parseFloat(data.dam_storage);
    let dam_storage_percent = parseFloat(data.dam_storage_percent);
    let dam_inflow = parseFloat(data.dam_inflow);
    let dam_inflow_acc_percent = parseFloat(data.dam_inflow_acc_percent);
    let dam_inflow_acc = parseFloat(data.dam_inflow_acc);
    let dam_inflow_avg = parseFloat(data.dam_inflow_avg);
    let dam_uses_water = parseFloat(data.dam_uses_water);
    let dam_uses_water_percent = parseFloat(data.dam_uses_water_percent);
    let dam_uses_water_percent_calc = parseFloat(
      data.dam_uses_water_percent_calc
    );
    let dam_level = parseFloat(data.dam_level);
    let dam_released = parseFloat(data.dam_released);
    let dam_released_acc = parseFloat(data.dam_released_acc);
    let dam_spilled = parseFloat(data.dam_spilled);
    let dam_losses = parseFloat(data.dam_losses);
    let dam_evap = parseFloat(data.dam_evap);
    let max_storage = parseFloat(data.dam.max_storage);
    let normal_storage = parseFloat(data.dam.normal_storage);
    let uses_water = parseFloat(data.dam.uses_water);
    let basin = data.basin.basin_name.th;
    let agency_name = data.agency.agency_name.th;
    let province_name = data.geocode.province_name.th;
    let amphoe_name = data.geocode.amphoe_name.th;
    let tumbon_name = data.geocode.tumbon_name.th;
    let area_name = data.geocode.area_name.th;
    let url = data.cctv.url;

    let marker = L.marker([lat, lng], {
      icon: getDamIcon(dam_storage_percent),
    }).bindPopup(
      `<div class="popup">
          <div class="namePopup">
            ${name}<hr>
          </div>
        <div class="popupData">
              ปริมาณน้ำในเขื่อน: ${dam_storage} ล้าน ลบ.ม.
          <br>เปอร์เซ็นต์ปริมาณน้ำในเขื่อน: ${dam_storage_percent.toFixed(2)}%
          <br>ปริมาณน้ำไหลเข้าเขื่อน: ${dam_inflow} ล้าน ลบ.ม./วัน
          <br>เปอร์เซ็นต์ปริมาณน้ำไหลเข้าสะสม: ${dam_inflow_acc_percent.toFixed(
            2
          )}%
          <br>ปริมาณน้ำไหลเข้าในเขื่อนสะสม ${dam_inflow_acc} ล้าน ลบ.ม.
          <br>ค่าเฉลี่ยน้ำไหลเข้า: ${dam_inflow_avg} ล้าน ลบ.ม./ปี
          <br>น้ำที่ใช้ได้: ${dam_uses_water} ล้าน ลบ.ม.
          <br>ร้อยละน้ำใช้ได้: ${dam_uses_water_percent.toFixed(2)}%
          <br>ร้อยละน้ำใช้ได้(คำนวณจากข้อมูลใช้งานจริง): ${dam_uses_water_percent_calc.toFixed(
            2
          )}%
          <br>ระดับน้ำ: ${dam_level} เมตร
          <br>น้ำระบายออก: ${dam_released} ล้าน ลบ.ม.
          <br>น้ำระบายสะสม: ${dam_released_acc} ล้าน ลบ.ม.
          <br>น้ำล้นสปิลเวย์: ${dam_spilled} ล้าน ลบ.ม.
          <br>การสูญเสียน้ำ: ${dam_losses} ล้าน ลบ.ม.
          <br>การระเหย: ${dam_evap} ล้าน ลบ.ม.
          <br>ความจุสูงสุดของเขื่อน: ${max_storage} ล้าน ลบ.ม.
          <br>ความจุระดับปกติ: ${normal_storage} ล้าน ลบ.ม.
          <br>ปริมาณน้ำที่ใช้ได้ตามการวางแผน: ${uses_water} ล้าน ลบ.ม.
          <br>ลุ่มน้ำ: ${basin}
          <br>หน่วยงานรับผิดชอบ: ${agency_name}
          <br>จังหวัด/อำเภอ/ตำบล: ${province_name}/${amphoe_name}/${tumbon_name}
          <br>ภูมิภาค: ${area_name}
        </div>
      </div>`,
      {
        offset: L.point(0, -40),
      }
    );

    damCluster.addLayer(marker);
  });
}

// damCheckbox.addEventListener("change", function () {
//   if (this.checked) {
//     map.addLayer(damCluster); // แสดง marker คลัสเตอร์ทั้งหมด
//   } else {
//     map.removeLayer(damCluster); // ซ่อน marker คลัสเตอร์ทั้งหมด
//   }
// });

//---------------------------------------------damHourly--------------------------------------------------
//---------------------------------------------damHourly--------------------------------------------------
//---------------------------------------------damHourly--------------------------------------------------

function getDamHourlyIcon(dam_storage_percent) {
  let colorStoragePercent = "";
  let textStoragePercent = "";

  if (dam_storage_percent > 100) {
    textStoragePercent = "ล้นเขื่อน";
  } else if (dam_storage_percent > 80) {
    textStoragePercent = "มาก";
  } else if (dam_storage_percent > 50) {
    textStoragePercent = "ปานกลาง";
  } else if (dam_storage_percent > 30) {
    textStoragePercent = "น้อย";
  } else {
    textStoragePercent = "น้อยวิกฤต";
  }

  if (dam_storage_percent > 100) {
    colorStoragePercent = "#FF0000"; // แดง - ล้นเขื่อน
  } else if (dam_storage_percent > 80) {
    colorStoragePercent = "#FF8C00"; // ส้ม - มาก
  } else if (dam_storage_percent > 50) {
    colorStoragePercent = "#0000CD"; // น้ำเงิน - ปานกลาง
  } else if (dam_storage_percent > 30) {
    colorStoragePercent = "#32CD32"; // เขียว - น้อย
  } else {
    colorStoragePercent = "#FFFF00"; // เหลือง - น้อยวิกฤต
  }

  const description = `${dam_storage_percent.toFixed(1)}%`;

  return L.divIcon({
    html: `<div class="damIcon">
              <div><img src="./imgs/hydro-dam.png" width="40" height="40"></div>
              <div>
                <div class="nameIcon">อ่างเก็บน้ำขนาดใหญ่</div>
                <div style="background-color:${colorStoragePercent};">${textStoragePercent}</div>
                <div class="gauge-container">
                  <div class="gauge-text">${description}</div>
                  <div class="gauge-bar" style="width:${dam_storage_percent}%; background-color: ${colorStoragePercent};"></div>
                </div>
              </div>
           </div>`,
    iconSize: [40, 40],
    iconAnchor: [45, 50],
    className: "",
  });
}

function updateDamHourlyMarkers(damHourly) {
  damHourly.forEach((data) => {
    let lat = data.dam.dam_lat;
    let lng = data.dam.dam_long;
    let dam_date = data.dam_date;
    let name = data.dam.dam_name.th;
    let dam_storage = parseFloat(data.dam_storage);
    let dam_storage_percent = parseFloat(data.dam_storage_percent);
    let dam_inflow = parseFloat(data.dam_inflow);
    let dam_inflow_acc_percent = parseFloat(data.dam_inflow_acc_percent);
    let dam_uses_water = parseFloat(data.dam_uses_water);
    let dam_uses_water_percent = parseFloat(data.dam_uses_water_percent);
    let dam_level = parseFloat(data.dam_level);
    let dam_released = parseFloat(data.dam_released);
    let dam_spilled = parseFloat(data.dam_spilled);
    let dam_evap = parseFloat(data.dam_evap);
    let basin = data.basin.basin_name.th;
    let agency_name = data.agency.agency_name.th;
    let province_name = data.geocode.province_name.th;
    let amphoe_name = data.geocode.amphoe_name.th;
    let tumbon_name = data.geocode.tumbon_name.th;
    let area_name = data.geocode.area_name.th;

    let marker = L.marker([lat, lng], {
      icon: getDamHourlyIcon(dam_storage_percent),
    }).bindPopup(
      `<div class="popup">
          <div class="namePopup">
            ${name}<br>
            ${dam_date}
            <hr>
          </div>
        <div class="popupData">
              ปริมาณน้ำในเขื่อน: ${dam_storage} ล้าน ลบ.ม.
          <br>เปอร์เซ็นต์ปริมาณน้ำในเขื่อน: ${dam_storage_percent.toFixed(2)}%
          <br>ปริมาณน้ำไหลเข้าเขื่อน: ${dam_inflow} ล้าน ลบ.ม./วัน
          <br>เปอร์เซ็นต์ปริมาณน้ำไหลเข้าสะสม: ${dam_inflow_acc_percent.toFixed(
            2
          )}%         
          <br>น้ำที่ใช้ได้: ${dam_uses_water} ล้าน ลบ.ม.
          <br>ร้อยละน้ำใช้ได้: ${dam_uses_water_percent.toFixed(2)}%        
          <br>ระดับน้ำ: ${dam_level} เมตร
          <br>น้ำระบายออก: ${dam_released} ล้าน ลบ.ม.         
          <br>น้ำล้นสปิลเวย์: ${dam_spilled} ล้าน ลบ.ม.         
          <br>การระเหย: ${dam_evap} ล้าน ลบ.ม.
          <br>ลุ่มน้ำ: ${basin}
          <br>หน่วยงานรับผิดชอบ: ${agency_name}
          <br>จังหวัด/อำเภอ/ตำบล: ${province_name}/${amphoe_name}/${tumbon_name}
          <br>ภูมิภาค: ${area_name}
        </div>
      </div>`,
      {
        offset: L.point(0, -40),
      }
    );
    damHourlyCluster.addLayer(marker);
  });
}

//---------------------------------------------damMedium--------------------------------------------------
//---------------------------------------------damMedium--------------------------------------------------
//---------------------------------------------damMedium--------------------------------------------------

function getDamMediumIcon(dam_storage_percent) {
  let colorStoragePercent = "";
  let textStoragePercent = "";

  let backgroundGaugeColor = "#38ef7d"; // Default

  if (dam_storage_percent > 100) {
    textStoragePercent = "ล้นเขื่อน";
  } else if (dam_storage_percent > 80) {
    textStoragePercent = "มาก";
  } else if (dam_storage_percent > 50) {
    textStoragePercent = "ปานกลาง";
  } else if (dam_storage_percent > 30) {
    textStoragePercent = "น้อย";
  } else {
    textStoragePercent = "น้อยวิกฤต";
  }

  if (dam_storage_percent > 100) {
    colorStoragePercent = "#FF0000"; // แดง - ล้นเขื่อน
  } else if (dam_storage_percent > 80) {
    colorStoragePercent = "#FF8C00"; // ส้ม - มาก
  } else if (dam_storage_percent > 50) {
    colorStoragePercent = "#0000CD"; // น้ำเงิน - ปานกลาง
  } else if (dam_storage_percent > 30) {
    colorStoragePercent = "#32CD32"; // เขียว - น้อย
  } else {
    colorStoragePercent = "#FFFF00"; // เหลือง - น้อยวิกฤต
  }

  const description = `${dam_storage_percent.toFixed(1)}%`;

  return L.divIcon({
    html: `<div class="damIcon">
              <div><img src="./imgs/hydro-dam.png" width="40" height="40"></div>
              <div>
                <div class="nameIcon">อ่างเก็บน้ำขนาดกลาง</div>
                <div style="background-color:${colorStoragePercent};">${textStoragePercent}</div>
                <div class="gauge-container">
                  <div class="gauge-text">${description}</div>
                  <div class="gauge-bar" style="width:${dam_storage_percent}%; background-color: ${colorStoragePercent};"></div>
                </div>
              </div>
           </div>`,
    iconSize: [40, 40],
    iconAnchor: [45, 50],
    className: "",
  });
}

function updateDamMediumMarkers(damMedium) {
  damMedium.forEach((data) => {
    let lat = parseFloat(data?.dam?.dam_lat);
    let lng = parseFloat(data?.dam?.dam_long);

    // ✅ ตรวจสอบว่าพิกัดถูกต้องหรือไม่
    if (isNaN(lat) || isNaN(lng)) {
      console.warn(
        "⛔ ข้ามเขื่อนเนื่องจากไม่มีพิกัด:",
        data?.dam?.dam_name?.th || "ไม่ทราบชื่อ"
      );
      return; // ⛔ หยุดไม่สร้าง marker
    }

    let dam_date = data?.dam_date ?? "ไม่ระบุวันที่";
    let name = data?.dam?.dam_name?.th ?? "ไม่ระบุชื่อเขื่อน";

    let dam_storage = parseFloat(data.dam_storage ?? 0);
    let dam_storage_percent = parseFloat(data.dam_storage_percent ?? 0);
    let dam_inflow = parseFloat(data.dam_inflow ?? 0);
    let dam_uses_water = parseFloat(data.dam_uses_water ?? 0);
    let dam_released = parseFloat(data.dam_released ?? 0);

    let min_storage = parseFloat(data.dam.min_storage ?? 0);
    let normal_storage = parseFloat(data.dam.normal_storage ?? 0);

    let basin = data?.basin?.basin_name?.th ?? "ไม่ระบุลุ่มน้ำ";
    let agency_name = data?.agency?.agency_name?.th ?? "ไม่ระบุหน่วยงาน";
    let province_name = data?.geocode?.province_name?.th ?? "ไม่ระบุจังหวัด";
    let amphoe_name = data?.geocode?.amphoe_name?.th ?? "ไม่ระบุอำเภอ";
    let tumbon_name = data?.geocode?.tumbon_name?.th ?? "ไม่ระบุตำบล";
    let area_name = data?.geocode?.area_name?.th ?? "ไม่ระบุภูมิภาค";

    let marker = L.marker([lat, lng], {
      icon: getDamMediumIcon(dam_storage_percent),
    }).bindPopup(
      `
      <div class="popup">
          <div class="namePopup">
            ${name}<br>
            ${dam_date}
            <hr>
          </div>
        <div class="popupData">
              ปริมาณน้ำในเขื่อน: ${dam_storage} ล้าน ลบ.ม.
          <br>เปอร์เซ็นต์ปริมาณน้ำในเขื่อน: ${dam_storage_percent.toFixed(2)}%
          <br>ปริมาณน้ำไหลเข้าเขื่อน: ${dam_inflow} ล้าน ลบ.ม./วัน
          <br>น้ำที่ใช้ได้: ${dam_uses_water} ล้าน ลบ.ม.
          <br>น้ำระบายออก: ${dam_released} ล้าน ลบ.ม.
          <br>ปริมาณน้ำต่ำสุด ${min_storage} ล้าน ลบ.ม.
          <br>ความจุระดับปกติ ${normal_storage} ล้าน ลบ.ม.
          <br>ลุ่มน้ำ: ${basin}
          <br>หน่วยงานรับผิดชอบ: ${agency_name}
          <br>จังหวัด/อำเภอ/ตำบล: ${province_name}/${amphoe_name}/${tumbon_name}
          <br>ภูมิภาค: ${area_name}
        </div>
      </div>
      `,
      {
        offset: L.point(0, -40),
      }
    );
    damMediumCluster.addLayer(marker);
  });
}

//!--------------------------------------------waterLevel-------------------------------------------------
//!--------------------------------------------waterLevel-------------------------------------------------
//!--------------------------------------------waterLevel-------------------------------------------------
function getWaterLevelIcon(situation_level, description) {
  let iconPath = "./imgs/water-level.png";
  let color = "#cccccc"; // default = ไม่มีข้อมูล

  switch (situation_level) {
    case 1:
      color = "#FF9933"; // น้อยวิกฤต
      break;
    case 2:
      color = "#FFFF33"; // น้อย
      break;
    case 3:
      color = "#00bf00"; // ปกติ
      break;
    case 4:
      color = "#3399FF"; // มาก
      break;
    case 5:
      color = "#ff0000"; // ล้นตลิ่ง
      break;
  }

  if (!description) {
    description = "ไม่มีข้อมูล";
  }

  return L.divIcon({
    html: `<div class="waterLevelIcon">
              <div class="nameIcon">สถานีวัดระดับน้ำ</div>
              <img src="${iconPath}" width="40" height="40">
              <div style="background-color:${color}; padding:2px 4px; border-radius: 4px; color:#000;">
                ${description}
              </div>
            </div>`,
    iconSize: [40, 40],
    iconAnchor: [50, 50],
    className: "",
  });
}

function updateWaterLevelMarkers(waterLevelData) {
  waterLevelCluster.clearLayers();

  waterLevelData.forEach((data) => {
    const lat = data.station.tele_station_lat;
    const lng = data.station.tele_station_long;
    const name = data.station.tele_station_name.th;
    const level = parseFloat(data.waterlevel_msl);
    const diff_wl_bank = parseFloat(data.diff_wl_bank);
    const diff_wl_bank_text = data.diff_wl_bank_text;
    const situation_level = data.situation_level ?? null;

    // ข้อมูลเพิ่มเติม
    const province = data.geocode?.province_name?.th ?? "-";
    const amphoe = data.geocode?.amphoe_name?.th ?? "-";
    const tumbon = data.geocode?.tumbon_name?.th ?? "-";
    const river = data.river_name ?? "-";
    const time = data.waterlevel_datetime ?? "-";
    const level_prev = data.waterlevel_msl_previous ?? "-";
    const flow_rate = data.flow_rate ?? "-";
    const discharge = data.discharge ?? "-";
    const storage = data.storage_percent ?? "-";
    const agency = data.agency?.agency_name?.th ?? "-";
    const agency_short = data.agency?.agency_shortname?.th ?? "-";
    const basin = data.basin?.basin_name?.th ?? "-";
    const station_code = data.station?.tele_station_oldcode ?? "-";
    const ground = data.station?.ground_level ?? "-";
    const left_bank = data.station?.left_bank ?? "-";
    const right_bank = data.station?.right_bank ?? "-";
    const min_bank = data.station?.min_bank ?? "-";

    const popupContent = `
      <b>📍 สถานี:</b> ${name}<br>
      <b>📌 พิกัด:</b> ละติจูด ${lat}, ลองจิจูด ${lng}<br>
      <b>🏞️ แม่น้ำ:</b> ${river}<br>
      <b>🗺️ ที่ตั้ง:</b> ต.${tumbon} อ.${amphoe} จ.${province}<br>
      <hr>
      <b>🕒 เวลา:</b> ${time}<br>
      <b>📏 ระดับน้ำ (MSL):</b> ${level ?? "ไม่มีข้อมูล"} เมตร<br>
      <b>📉 ก่อนหน้า:</b> ${level_prev} เมตร<br>
      <b>📈 ความสูงจากตลิ่ง:</b> ${diff_wl_bank} เมตร (${diff_wl_bank_text})<br>
      <b>💧 อัตราการไหล:</b> ${flow_rate}<br>
      <b>💧 Discharge:</b> ${discharge}<br>
      <b>💦 ปริมาณน้ำในอ่าง:</b> ${storage}%<br>
      <hr>
      <b>🧱 ระดับตลิ่งซ้าย:</b> ${left_bank} เมตร<br>
      <b>🧱 ระดับตลิ่งขวา:</b> ${right_bank} เมตร<br>
      <b>🧱 ตลิ่งต่ำสุด:</b> ${min_bank} เมตร<br>
      <b>📉 ระดับพื้นดิน:</b> ${ground} เมตร<br>
      <hr>
      <b>🏢 หน่วยงาน:</b> ${agency} (${agency_short})<br>
      <b>🌊 ลุ่มน้ำ:</b> ${basin}<br>
      <b>🆔 รหัสสถานี:</b> ${station_code}
    `;

    const description = `${diff_wl_bank ?? "-"} ${diff_wl_bank_text ?? ""}`;

    const marker = L.marker([lat, lng], {
      icon: getWaterLevelIcon(situation_level, description),
    }).bindPopup(popupContent, {
      offset: L.point(0, -40),
    });

    waterLevelCluster.addLayer(marker);
  });
}

function initWaterLevelSelect(waterLevelData) {
  const provinceSelect = document.getElementById("provinceSelectWaterLevel");
  const amphoeSelect = document.getElementById("amphoeSelectWaterLevel");
  const stationSelect = document.getElementById("stationSelectWaterLevel");

  // 🔹 สร้างรายการจังหวัด
  const provinces = [
    ...new Set(waterLevelData.map((d) => d.geocode.province_name.th)),
  ].sort();
  provinces.forEach((province) => {
    const opt = document.createElement("option");
    opt.value = province;
    opt.textContent = province;
    provinceSelect.appendChild(opt);
  });

  // 🔹 เมื่อเลือกจังหวัด → โหลดอำเภอ
  provinceSelect.addEventListener("change", function () {
    const selectedProvince = this.value;

    amphoeSelect.innerHTML = `<option value="">-- เลือกอำเภอ --</option>`;
    stationSelect.innerHTML = `<option value="">-- เลือกสถานี --</option>`;
    stationSelect.disabled = true;

    if (!selectedProvince) {
      amphoeSelect.disabled = true;
      return;
    }

    amphoeSelect.disabled = false;

    const amphoes = [
      ...new Set(
        waterLevelData
          .filter((d) => d.geocode.province_name.th === selectedProvince)
          .map((d) => d.geocode.amphoe_name.th)
      ),
    ].sort();

    amphoes.forEach((amphoe) => {
      const opt = document.createElement("option");
      opt.value = amphoe;
      opt.textContent = amphoe;
      amphoeSelect.appendChild(opt);
    });
  });

  // 🔹 เมื่อเลือกอำเภอ → โหลดสถานี
  amphoeSelect.addEventListener("change", function () {
    const selectedProvince = provinceSelect.value;
    const selectedAmphoe = this.value;

    stationSelect.innerHTML = `<option value="">-- เลือกสถานี --</option>`;
    if (!selectedAmphoe) {
      stationSelect.disabled = true;
      return;
    }

    stationSelect.disabled = false;

    const stations = waterLevelData.filter(
      (d) =>
        d.geocode.province_name.th === selectedProvince &&
        d.geocode.amphoe_name.th === selectedAmphoe
    );

    stations.forEach((d) => {
      const opt = document.createElement("option");
      opt.value = JSON.stringify(d); // เก็บข้อมูลทั้งหมดใน option
      opt.textContent = d.station.tele_station_name.th;
      stationSelect.appendChild(opt);
    });
  });

  // 🔹 เมื่อเลือกสถานี → Zoom ไปยังแผนที่
  stationSelect.addEventListener("change", function () {
    const data = JSON.parse(this.value);
    zoomToWaterStation(data);
  });
}

function zoomToWaterStation(data) {
  const s = data.station;
  const lat = s.tele_station_lat;
  const lng = s.tele_station_long;

  // ซูมไปยังตำแหน่งสถานี (ไม่แสดง popup)
  map.setView([lat, lng], 13);
}

function clearWaterLevelSelect() {
  const provinceSelect = document.getElementById("provinceSelectWaterLevel");
  const amphoeSelect = document.getElementById("amphoeSelectWaterLevel");
  const stationSelect = document.getElementById("stationSelectWaterLevel");

  // ล้าง option ทั้งหมด
  provinceSelect.innerHTML = `<option value="">-- เลือกจังหวัด --</option>`;
  amphoeSelect.innerHTML = `<option value="">-- เลือกอำเภอ --</option>`;
  stationSelect.innerHTML = `<option value="">-- เลือกสถานี --</option>`;

  // ปิดการใช้งาน
  amphoeSelect.disabled = true;
  stationSelect.disabled = true;
}

function toggleWaterLevelSelectUI(show) {
  const container = document.getElementById("waterLevelSelectContainer");
  container.style.display = show ? "block" : "none";
}

function createLegendWaterLevel() {
  const legendData = [
    { range: "<=10", label: "น้อยวิกฤต", color: "#FF9933" },
    { range: ">10-30", label: "น้อย", color: "#FFFF33" },
    { range: ">30-70", label: "ปกติ", color: "#00bf00" },
    { range: ">70-100", label: "มาก", color: "#3399FF" },
    { range: ">100", label: "ล้นตลิ่ง", color: "#ff0000" },
  ];

  const container = document.getElementById("legendWaterLevel");
  container.innerHTML = ""; // ล้างของเก่า

  // กำหนด container เป็น flex แนวตั้ง
  container.style.display = "flex";
  container.style.flexDirection = "column"; // เปลี่ยนเป็นแนวตั้ง
  container.style.gap = "10px"; // ระยะห่างระหว่าง item แนวตั้ง
  container.innerHTML = "<div>เกณฑ์ระดับน้ำ</div>"; // หัวข้อ legend

  legendData.forEach(({ range, label, color }) => {
    const itemHTML = `
      <div style="display: flex; align-items: center; gap: 8px;">
        <div style="width: 20px; height: 20px; background-color: ${color}; border: 1px solid #000;"></div>
        <span>${range} : ${label}</span>
      </div>
    `;
    container.insertAdjacentHTML("beforeend", itemHTML);
  });
}

function clearLegendWaterLevel() {
  const container = document.getElementById("legendWaterLevel");
  container.innerHTML = ""; // ล้าง legend ทิ้ง
  container.style.display = "none"; // ซ่อน container (ถ้าต้องการ)
}

waterLevelCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(waterLevelCluster);
    initWaterLevelSelect(waterLevelData); // โหลด dropdown
    toggleWaterLevelSelectUI(true); // แสดง UI
    createLegendWaterLevel();
  } else {
    map.removeLayer(waterLevelCluster);
    clearWaterLevelSelect(); // ล้าง dropdown
    toggleWaterLevelSelectUI(false); // ซ่อน UI
    clearLegendWaterLevel();
  }
});

//---------------------------------------------earthquakes--------------------------------------------------
//---------------------------------------------earthquakes--------------------------------------------------
//---------------------------------------------earthquakes--------------------------------------------------
function updateEarthquakesMarkers(earthquakesData) {
  earthquakesCluster.clearLayers(); // ← ล้าง marker เก่า
  earthquakesData.forEach((data) => {
    let lat = data.Latitude;
    let lng = data.Longitude;
    let titleThai = data.TitleThai;
    let magnitude = parseFloat(data.Magnitude); // ตรวจสอบว่ามีค่า magnitude หรือไม่
    let depth = parseFloat(data.Depth); // ตรวจสอบว่ามีค่า depth หรือไม่
    let dateTimeThai = data.DateTimeThai; // วันที่และเวลาที่เกิดแผ่นดินไหว
    let originThai = data.OriginThai; // แหล่งที่มาของข้อมูลแผ่นดินไหว

    let marker = L.marker([lat, lng], {
      icon: L.icon({
        iconUrl: "./imgs/earthquake.png",
        iconSize: [30, 30],
        iconAnchor: [15, 30],
        popupAnchor: [0, -30],
      }),
    }).bindPopup(
      `<b>${titleThai}</b><br>
      ขนาด: ${magnitude}<br>
      ลึก: ${depth} กม.<br>
      วันที่: ${dateTimeThai}<br>`
      // {
      //   offset: L.point(0, -40), // เลื่อน popup ขึ้น 50 px
      // }
    );
    earthquakesCluster.addLayer(marker);
  });
}

earthquakesCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(earthquakesCluster); // แสดง marker คลัสเตอร์ทั้งหมด
  } else {
    map.removeLayer(earthquakesCluster); // ซ่อน marker คลัสเตอร์ทั้งหมด
  }
});

//---------------------------------------------temperatureMax-----------------------------------------------
//---------------------------------------------temperatureMax-----------------------------------------------
//---------------------------------------------temperatureMax-----------------------------------------------
function getIconTemperatureMax(temperature) {
  let iconPath = "./imgs/temperature.png";
  let color = "";

  if (!isNaN(temperature)) {
    if (temperature <= 8) {
      color = "#0000FF"; // หนาวจัด - น้ำเงิน
    } else if (temperature <= 16) {
      color = "#3399FF"; // หนาว - ฟ้า
    } else if (temperature <= 18) {
      color = "#66CCFF"; // ค่อนข้างหนาว - ฟ้าอ่อน
    } else if (temperature <= 35) {
      color = "#00BF00"; // เย็น - เขียว
    } else if (temperature <= 40) {
      color = "#FF9933"; // ร้อน - ส้ม
    } else {
      color = "#FF0000"; // ร้อนจัด - แดง
    }
  } else {
    color = "#999999"; // ไม่มีข้อมูล - เทา
  }

  return L.divIcon({
    html: `<div class="waterLevelIcon" style="text-align:center;">
              <div class="nameIcon" style="font-size:12px; margin-bottom:4px;">สถานีวัดระดับน้ำ</div>
              <img src="${iconPath}" width="40" height="40" alt="icon">
              <div style="background-color:${color}; padding:2px 6px; border-radius: 4px; color:#000; font-weight:bold; margin-top:4px;">
                ${temperature} °C
              </div>
            </div>`,
    iconSize: [40, 40],
    iconAnchor: [50, 50],
    className: "",
  });
}

function updateTemperatureMaxMarkers(temperatureMaxData) {
  temperatureMaxCluster.clearLayers();
  temperatureMaxData.forEach((data) => {
    let lat = data.station.tele_station_lat;
    let lng = data.station.tele_station_long;
    let name = data.station.tele_station_name.th;
    let temperature = parseFloat(data.temperature);

    const popupContent = `<b>${name}</b><br>อุณหภูมิสูงสุด: ${temperature} °C`;

    const marker = L.marker([lat, lng], {
      icon: getIconTemperatureMax(temperature),
    }).bindPopup(popupContent, {
      offset: L.point(0, -40),
    });

    temperatureMaxCluster.addLayer(marker);
  });
}

function initTemperatureMaxSelect(temperatureMaxData) {
  const provinceSelect = document.getElementById("provinceSelectTemp");
  const amphoeSelect = document.getElementById("amphoeSelectTemp");
  const stationSelect = document.getElementById("stationSelectTemp");

  // 🔹 สร้างรายการจังหวัด
  const provinces = [
    ...new Set(temperatureMaxData.map((d) => d.geocode.province_name.th)),
  ].sort();
  provinces.forEach((province) => {
    const opt = document.createElement("option");
    opt.value = province;
    opt.textContent = province;
    provinceSelect.appendChild(opt);
  });

  // 🔹 เมื่อเลือกจังหวัด → โหลดอำเภอ
  provinceSelect.addEventListener("change", function () {
    const selectedProvince = this.value;

    amphoeSelect.innerHTML = `<option value="">-- เลือกอำเภอ --</option>`;
    stationSelect.innerHTML = `<option value="">-- เลือกสถานี --</option>`;
    stationSelect.disabled = true;

    if (!selectedProvince) {
      amphoeSelect.disabled = true;
      return;
    }

    amphoeSelect.disabled = false;

    const amphoes = [
      ...new Set(
        temperatureMaxData
          .filter((d) => d.geocode.province_name.th === selectedProvince)
          .map((d) => d.geocode.amphoe_name.th)
      ),
    ].sort();

    amphoes.forEach((amphoe) => {
      const opt = document.createElement("option");
      opt.value = amphoe;
      opt.textContent = amphoe;
      amphoeSelect.appendChild(opt);
    });
  });

  // 🔹 เมื่อเลือกอำเภอ → โหลดสถานี
  amphoeSelect.addEventListener("change", function () {
    const selectedProvince = provinceSelect.value;
    const selectedAmphoe = this.value;

    stationSelect.innerHTML = `<option value="">-- เลือกสถานี --</option>`;
    if (!selectedAmphoe) {
      stationSelect.disabled = true;
      return;
    }

    stationSelect.disabled = false;

    const stations = temperatureMaxData.filter(
      (d) =>
        d.geocode.province_name.th === selectedProvince &&
        d.geocode.amphoe_name.th === selectedAmphoe
    );

    stations.forEach((d) => {
      const opt = document.createElement("option");
      opt.value = JSON.stringify(d); // เก็บข้อมูลทั้งหมดใน option
      opt.textContent = d.station.tele_station_name.th;
      stationSelect.appendChild(opt);
    });
  });

  // 🔹 เมื่อเลือกสถานี → Zoom ไปยังแผนที่
  stationSelect.addEventListener("change", function () {
    if (!this.value) return; // กรณีเลือกตัวเลือกว่าง
    const data = JSON.parse(this.value);
    zoomToTemperatureStation(data);
  });
}

function zoomToTemperatureStation(data) {
  const s = data.station;
  const lat = s.tele_station_lat;
  const lng = s.tele_station_long;

  // ซูมไปยังตำแหน่งสถานี (ไม่แสดง popup)
  map.setView([lat, lng], 13);
}

function clearTemperatureMaxSelect() {
  const provinceSelect = document.getElementById("provinceSelectTemp");
  const amphoeSelect = document.getElementById("amphoeSelectTemp");
  const stationSelect = document.getElementById("stationSelectTemp");

  // ล้าง option ทั้งหมด
  provinceSelect.innerHTML = `<option value="">-- เลือกจังหวัด --</option>`;
  amphoeSelect.innerHTML = `<option value="">-- เลือกอำเภอ --</option>`;
  stationSelect.innerHTML = `<option value="">-- เลือกสถานี --</option>`;

  // ปิดการใช้งาน
  amphoeSelect.disabled = true;
  stationSelect.disabled = true;
}

function toggleTemperatureMaxSelectUI(show) {
  const container = document.getElementById("temperatureMaxSelectContainer");
  container.style.display = show ? "block" : "none";
}

function createLegendTemperatureMax() {
  const legendData = [
    { range: "<=8°C", label: "หนาวจัด", color: "#0000FF" },
    { range: ">8-16°C", label: "หนาว", color: "#3399FF" },
    { range: ">16-18°C", label: "ค่อนข้างหนาว", color: "#66CCFF" },
    { range: ">18-35°C", label: "เย็น", color: "#00BF00" },
    { range: ">35-40°C", label: "ร้อน", color: "#FF9933" },
    { range: ">40°C", label: "ร้อนจัด", color: "#FF0000" },
  ];

  const container = document.getElementById("legendTemperatureMax");
  container.innerHTML = ""; // ล้างของเก่า

  // กำหนด container เป็น flex แนวตั้ง
  container.style.display = "flex";
  container.style.flexDirection = "column"; // เปลี่ยนเป็นแนวตั้ง
  container.style.gap = "10px"; // ระยะห่างระหว่าง item แนวตั้ง
  container.innerHTML = "<div>อุณหภูมิสูงสุด</div>"; // หัวข้อ legend

  legendData.forEach(({ range, label, color }) => {
    const itemHTML = `
    <div style="display:flex; align-items:center; center; gap: 8px;">
      <div style="width:20px; height:20px; background-color:${color}; border:1px solid #000;"></div>
      <span>${range} : ${label}</span>
    </div>
  `;
    container.insertAdjacentHTML("beforeend", itemHTML);
  });
}

function clearLegendTemperatureMax() {
  const container = document.getElementById("legendTemperatureMax");
  container.innerHTML = "";
  container.style.display = "none";
}

temperatureMaxCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(temperatureMaxCluster); // แสดง marker คลัสเตอร์ทั้งหมด
    initTemperatureMaxSelect(temperatureMaxData);
    toggleTemperatureMaxSelectUI(true);
    createLegendTemperatureMax();
  } else {
    map.removeLayer(temperatureMaxCluster); // ซ่อน marker คลัสเตอร์ทั้งหมด
    clearTemperatureMaxSelect();
    toggleTemperatureMaxSelectUI(false);
    clearLegendTemperatureMax();
  }
});

//---------------------------------------------Humid--------------------------------------------------------
//---------------------------------------------Humid--------------------------------------------------------
//---------------------------------------------Humid--------------------------------------------------------
const humidIcon = L.icon({
  iconUrl: "./imgs/humidity.png", // ลิงก์หรือ path ไปยังรูปไอคอน
  iconSize: [32, 32], // ขนาดของ icon [width, height]
  iconAnchor: [16, 32], // จุดยึดของ icon (ฐานอยู่ตรงไหน)
  popupAnchor: [0, -32], // ตำแหน่งของ popup เทียบกับ icon
});

function updateHumidMarkers(humidData) {
  humidCluster.clearLayers();
  humidData.forEach((data) => {
    let lat = data.station.tele_station_lat;
    let lng = data.station.tele_station_long;
    let name = data.station.tele_station_name.th;
    let humid = parseFloat(data.humid);

    let marker = L.marker([lat, lng], { icon: humidIcon }).bindPopup(
      `<b>${name}</b><br>ความชื้น: ${humid}`
    );
    humidCluster.addLayer(marker);
  });
}

humidCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(humidCluster); // แสดง marker คลัสเตอร์ทั้งหมด
  } else {
    map.removeLayer(humidCluster); // ซ่อน marker คลัสเตอร์ทั้งหมด
  }
});
//---------------------------------------------Pressure-----------------------------------------------------
//---------------------------------------------Pressure-----------------------------------------------------
//---------------------------------------------Pressure-----------------------------------------------------
const pressureIcon = L.icon({
  iconUrl: "./imgs/air.png", // ลิงก์หรือ path ไปยังรูปไอคอน
  iconSize: [32, 32], // ขนาดของ icon [width, height]
  iconAnchor: [16, 32], // จุดยึดของ icon (ฐานอยู่ตรงไหน)
  popupAnchor: [0, -32], // ตำแหน่งของ popup เทียบกับ icon
});

function updatePressureMarkers(pressureData) {
  pressureCluster.clearLayers();
  pressureData.forEach((data) => {
    let lat = data.station.tele_station_lat;
    let lng = data.station.tele_station_long;
    let name = data.station.tele_station_name.th;
    let pressure = parseFloat(data.pressure);

    let marker = L.marker([lat, lng], { icon: pressureIcon }).bindPopup(
      `<b>${name}</b><br>ความดัน: ${pressure}`,
      {
        //offset: L.point(0, -40), // เลื่อน popup ขึ้น 50 px
      }
    );
    pressureCluster.addLayer(marker);
  });
}

pressureCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(pressureCluster); // แสดง marker คลัสเตอร์ทั้งหมด
  } else {
    map.removeLayer(pressureCluster); // ซ่อน marker คลัสเตอร์ทั้งหมด
  }
});

//---------------------------------------------Wind---------------------------------------------------------
//---------------------------------------------Wind---------------------------------------------------------
//---------------------------------------------Wind---------------------------------------------------------

// Markersธรรมดา Markersธรรมดา Markersธรรมดา Markersธรรมดา Markersธรรมดา--------------------------------------
// function updateWinddMarkers(windData) {
//   windData.forEach((data) => {
//     let lat = data.station.tele_station_lat;
//     let lng = data.station.tele_station_long;
//     let name = data.station.tele_station_name.th;
//     let windSpeed = parseFloat(data.wind_speed);

//     let marker = L.marker([lat, lng]).bindPopup(
//       `<b>${name}</b><br>ลม: ${windSpeed}`
//     );
//     windMarkers.push(marker);
//   });
// }

// windCheckbox.addEventListener("change", function () {
//   if (this.checked) {
//     windMarkers.forEach((marker) => marker.addTo(map));
//   } else {
//     windMarkers.forEach((marker) => map.removeLayer(marker));
//   }
// });

// ClusterMarkers  ClusterMarkers  ClusterMarkers ClusterMarkers ClusterMarkers------------------------------

const windIcon = L.icon({
  iconUrl: "./imgs/wind-turbine.png", // ลิงก์หรือ path ไปยังรูปไอคอน
  iconSize: [32, 32], // ขนาดของ icon [width, height]
  iconAnchor: [16, 32], // จุดยึดของ icon (ฐานอยู่ตรงไหน)
  popupAnchor: [0, -32], // ตำแหน่งของ popup เทียบกับ icon
});

function updateWinddMarkers(windData) {
  windCluster.clearLayers();
  windData.forEach((data) => {
    let lat = data.station.tele_station_lat;
    let lng = data.station.tele_station_long;
    let name = data.station.tele_station_name.th;
    let windSpeed = parseFloat(data.wind_speed);

    let marker = L.marker([lat, lng], { icon: windIcon }).bindPopup(
      `<b>${name}</b><br>ลม: ${windSpeed}`
    );
    windCluster.addLayer(marker);
  });
}

windCheckbox.addEventListener("change", function () {
  if (this.checked) {
    map.addLayer(windCluster); // แสดง marker คลัสเตอร์ทั้งหมด
  } else {
    map.removeLayer(windCluster); // ซ่อน marker คลัสเตอร์ทั้งหมด
  }
});

//---------------------------------------------PM25---------------------------------------------------------
//---------------------------------------------PM25---------------------------------------------------------
//---------------------------------------------PM25---------------------------------------------------------

function getPm25Icon(pm25) {
  let iconUrl = "";

  if (pm25 <= 15.0) {
    iconUrl = "./imgs/happy-face.png"; // ดีมาก
  } else if (pm25 <= 25.0) {
    iconUrl = "./imgs/smiling-face.png"; // ดี
  } else if (pm25 <= 37.5) {
    iconUrl = "./imgs/face.png"; // ปานกลาง
  } else if (pm25 <= 75.0) {
    iconUrl = "./imgs/unamused.png"; // เริ่มมีผลต่อสุขภาพ
  } else {
    iconUrl = "./imgs/mask.png"; // มีผลกระทบต่อสุขภาพ
  }

  return L.icon({
    iconUrl: iconUrl,
    iconSize: [32, 32], // ปรับขนาดตามต้องการ
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
}

function updatePm25Markers(pm25Data) {
  pm25Cluster.clearLayers();
  pm25Data.forEach((data) => {
    let lat = data.station.tele_station_lat;
    let lng = data.station.tele_station_long;
    let name = data.station.tele_station_name.th;
    let pm25Value = parseFloat(data.pm25_value);

    let icon = getPm25Icon(pm25Value);

    let marker = L.marker([lat, lng], { icon: icon }).bindPopup(
      `<b>${name}</b><br>ค่าฝุ่น PM2.5: ${pm25Value} µg/m³`
    );

    pm25Cluster.addLayer(marker);
  });
}

//---------------------------------------------PM10---------------------------------------------------------
//---------------------------------------------PM10---------------------------------------------------------
//---------------------------------------------PM10---------------------------------------------------------

function getPm10Icon(pm10) {
  let iconUrl = "";

  if (pm10 <= 50) {
    iconUrl = "./imgs/happy-face.png"; // ดีมาก
  } else if (pm10 <= 80) {
    iconUrl = "./imgs/smiling-face.png"; // ดี
  } else if (pm10 <= 120) {
    iconUrl = "./imgs/face.png"; // ปานกลาง
  } else if (pm10 <= 180) {
    iconUrl = "./imgs/unamused.png"; // เริ่มมีผลต่อสุขภาพ
  } else {
    iconUrl = "./imgs/mask.png"; // มีผลกระทบต่อสุขภาพ
  }

  return L.icon({
    iconUrl: iconUrl,
    iconSize: [32, 32], // ขนาดไอคอน
    iconAnchor: [16, 32], // จุดยึดที่ฐานของไอคอน
    popupAnchor: [0, -32], // จุดแสดง popup
  });
}

function updatePm10Markers(pm10Data) {
  pm10Cluster.clearLayers();
  pm10Data.forEach((data) => {
    let lat = data.station.tele_station_lat;
    let lng = data.station.tele_station_long;
    let name = data.station.tele_station_name.th;
    let pm10Value = parseFloat(data.pm10_value);

    let icon = getPm10Icon(pm10Value); // เรียกใช้ฟังก์ชันที่เราเพิ่งสร้าง

    let marker = L.marker([lat, lng], { icon: icon }).bindPopup(
      `<b>${name}</b><br>ค่าฝุ่น PM10: ${pm10Value} µg/m³`
    );

    pm10Cluster.addLayer(marker);
  });
}

//---------------------------------------------RAIN 24 HOUR-------------------------------------------------
//---------------------------------------------RAIN 24 HOUR-------------------------------------------------
//---------------------------------------------RAIN 24 HOUR-------------------------------------------------

function getRain24hIcon(rain) {
  let iconPath = "";
  let description = "";
  let colorRain = "";

  if (rain === 0) {
    colorRain = "white";
  } else if (rain > 0 && rain <= 10) {
    colorRain = "#99CCFF";
  } else if (rain > 10 && rain <= 20) {
    colorRain = "#00ff7f";
  } else if (rain > 20 && rain <= 35) {
    colorRain = "#00bf00";
  } else if (rain > 35 && rain <= 50) {
    colorRain = "#ffff00";
  } else if (rain > 50 && rain <= 70) {
    colorRain = "#ff7f00";
  } else if (rain > 70 && rain <= 90) {
    colorRain = "#bf5f00";
  } else {
    colorRain = "#ff0000";
  }

  if (rain === 0) {
    iconPath = "./imgs/sun.png"; // ไม่มีฝน
  } else {
    iconPath = "./imgs/moderate-rain.gif"; // ฝนตกหนัก
  }

  if (rain === 0) {
    description = "ไม่มีฝนสะสม";
  } else if (rain > 0 && rain <= 10) {
    description = "ฝนสะสมเล็กน้อย";
  } else if (rain > 10 && rain <= 35) {
    description = "ฝนสะสมปานกลาง";
  } else if (rain > 35 && rain <= 90) {
    description = "ฝนสะสมหนัก";
  } else {
    description = "ฝนสะสมหนักมาก";
  }

  return L.divIcon({
    html: `<div class="rain">
              <div>ฝนสะสม 24 ชม.</div>
              <div><img src="${iconPath}" width="40" height="40" style="background: transparent;"></div>
              <div style="background-color:${colorRain};">${description}</div>
            </div>`,
    iconSize: [40, 40], // กำหนดให้ตรงกับขนาดภาพจริง
    iconAnchor: [55, 65], // จุดยึดไว้ตรงกลางด้านล่างของไอคอน (ครึ่งความกว้าง, ความสูงเต็ม)
    className: "", // ไม่มีคลาส CSS พื้นหลัง
  });
}

function updateRain24hMarkers(rain24hData) {
  rain24hCluster.clearLayers(); // ← ล้าง marker เก่า

  rain24hData.forEach((data) => {
    let lat = data.station.tele_station_lat;
    let lng = data.station.tele_station_long;
    let name = data.station.tele_station_name.th;
    let rain = parseFloat(data.rain_24h);
    let rainfall_datetime = data.rainfall_datetime;
    let agency = data.agency.agency_name.th;
    let area_name = data.geocode.area_name.th;
    let amphoe_name = data.geocode.amphoe_name.th;
    let tumbon_name = data.geocode.tumbon_name.th;
    let province_name = data.geocode.province_name.th;
    let basin = data.basin.basin_name.th;

    let marker = L.marker([lat, lng], {
      icon: getRain24hIcon(rain),
    }).bindPopup(
      `
      <div>
      <div class="popup">
          <div class="namePopup">
            ${name}<br>
            ${rainfall_datetime}
            <hr>
          </div>
        <div class="popupData">
          ปริมาณฝนสะสม 24 ชั่วโมง: ${rain} มม.
          <br>หน่วยงาน: ${agency}
          <br>ลุ่มน้ำ: ${basin}
          <br>ภูมิภาค: ${area_name}
          <br>จังหวัด/อำเภอ/ตำบล: ${province_name}/${amphoe_name}/${tumbon_name}
      </div>
      `,
      {
        offset: L.point(0, -40), // เลื่อน popup ขึ้น 50 px
      }
    );

    rain24hCluster.addLayer(marker);
  });
}

// rain24hCheckbox.addEventListener("change", function () {
//   if (this.checked) {
//     map.addLayer(rain24hCluster); // แสดง marker คลัสเตอร์ทั้งหมด
//   } else {
//     map.removeLayer(rain24hCluster); // ซ่อน marker คลัสเตอร์ทั้งหมด
//   }
// });

//---------------------------------------------RAIN Todays-------------------------------------------------
//---------------------------------------------RAIN Todays-------------------------------------------------
//---------------------------------------------RAIN Todays-------------------------------------------------

function getRainToday(rain) {
  let iconPath = "";
  let description = "";
  let colorRain = "";

  if (rain === 0) {
    colorRain = "white";
  } else if (rain > 0 && rain <= 10) {
    colorRain = "#99CCFF";
  } else if (rain > 10 && rain <= 20) {
    colorRain = "#00ff7f";
  } else if (rain > 20 && rain <= 35) {
    colorRain = "#00bf00";
  } else if (rain > 35 && rain <= 50) {
    colorRain = "#ffff00";
  } else if (rain > 50 && rain <= 70) {
    colorRain = "#ff7f00";
  } else if (rain > 70 && rain <= 90) {
    colorRain = "#bf5f00";
  } else {
    colorRain = "#ff0000";
  }

  if (rain === 0) {
    iconPath = "./imgs/sun.png"; // ไม่มีฝน
  } else {
    iconPath = "./imgs/moderate-rain.gif"; // ฝนตกหนัก
  }

  if (rain === 0) {
    description = "ไม่มีฝนสะสม";
  } else if (rain > 0 && rain <= 10) {
    description = "ฝนสะสมเล็กน้อย";
  } else if (rain > 10 && rain <= 35) {
    description = "ฝนสะสมปานกลาง";
  } else if (rain > 35 && rain <= 90) {
    description = "ฝนสะสมหนัก";
  } else {
    description = "ฝนสะสมหนักมาก";
  }

  return L.divIcon({
    html: `<div class="rain">
              <div>ฝนวันนี้</div>
              <div><img src="${iconPath}" width="40" height="40" style="background: transparent;"></div>
              <div style="background-color:${colorRain};">${description}</div>
            </div>`,
    iconSize: [40, 40], // กำหนดให้ตรงกับขนาดภาพจริง
    iconAnchor: [55, 65], // จุดยึดไว้ตรงกลางด้านล่างของไอคอน (ครึ่งความกว้าง, ความสูงเต็ม)
    className: "", // ไม่มีคลาส CSS พื้นหลัง
  });
}

function updateRainTodaysMarkers(rainTodayData) {
  rainTodayCluster.clearLayers();
  rainTodayData.forEach((data) => {
    let lat = data.station.tele_station_lat;
    let lng = data.station.tele_station_long;
    let name = data.station.tele_station_name.th;
    let rain = parseFloat(data.rainfall_value);

    let marker = L.marker([lat, lng], {
      icon: getRainToday(rain),
    }).bindPopup(
      `<b>${name}</b><br>ฝนวันนี้: ${rain} มม.<br>เวลา: ${data.rainfall_datetime}`,
      {
        offset: L.point(0, -40), // เลื่อน popup ขึ้น 50 px
      }
    );
    rainTodayCluster.addLayer(marker);
  });
}

//---------------------------------------------RAIN 3 DAYS-------------------------------------------------
//---------------------------------------------RAIN 3 DAYS-------------------------------------------------
//---------------------------------------------RAIN 3 DAYS-------------------------------------------------

function getRain3dIcon(rain) {
  let iconPath = "";
  let description = "";
  let colorRain = "";

  if (rain === 0) {
    colorRain = "white";
  } else if (rain > 0 && rain <= 10) {
    colorRain = "#99CCFF";
  } else if (rain > 10 && rain <= 20) {
    colorRain = "#00ff7f";
  } else if (rain > 20 && rain <= 35) {
    colorRain = "#00bf00";
  } else if (rain > 35 && rain <= 50) {
    colorRain = "#ffff00";
  } else if (rain > 50 && rain <= 70) {
    colorRain = "#ff7f00";
  } else if (rain > 70 && rain <= 90) {
    colorRain = "#bf5f00";
  } else {
    colorRain = "#ff0000";
  }

  if (rain === 0) {
    iconPath = "./imgs/sun.png"; // ไม่มีฝน
  } else {
    iconPath = "./imgs/moderate-rain.gif"; // ฝนตกหนัก
  }

  if (rain === 0) {
    description = "ไม่มีฝนสะสม 3 วัน";
  } else if (rain > 0 && rain <= 10) {
    description = "ฝนตกเล็กน้อย สะสม 3 วัน";
  } else if (rain > 10 && rain <= 35) {
    description = "ฝนตกปานกลาง สะสม 3 วัน";
  } else if (rain > 35 && rain <= 90) {
    description = "ฝนตกหนัก สะสม 3 วัน";
  } else {
    description = "ฝนตกหนักมาก สะสม 3 วัน";
  }

  return L.divIcon({
    html: `<div style="text-align: center; color: black; font-weight: bold; font-size: 14px;">
              <div>ฝน 3 วัน</div>
              <img src="${iconPath}" width="40" height="40" style="background: transparent;">
              <div style="background-color:${colorRain};">${description}</div>
            </div>`,
    iconSize: [40, 40], // กำหนดให้ตรงกับขนาดภาพจริง
    iconAnchor: [20, 65], // จุดยึดไว้ตรงกลางด้านล่างของไอคอน (ครึ่งความกว้าง, ความสูงเต็ม)
    className: "", // ไม่มีคลาส CSS พื้นหลัง
  });
}

function updateRain3dMarkers(rain3dData) {
  rain3dCluster.clearLayers(); // ← ล้าง marker เก่า

  rain3dData.forEach((data) => {
    let lat = data.station.tele_station_lat;
    let lng = data.station.tele_station_long;
    let name = data.station.tele_station_name.th;
    let rain = parseFloat(data.rain_3d);

    let marker = L.marker([lat, lng], {
      icon: getRain3dIcon(rain),
    }).bindPopup(`<b>${name}</b><br>ฝน 24 ชม.: ${rain} มม.`, {
      offset: L.point(0, -40), // เลื่อน popup ขึ้น 50 px
    });

    rain3dCluster.addLayer(marker);
  });
}

// rain3dCheckbox.addEventListener("change", function () {
//   if (this.checked) {
//     map.addLayer(rain3dCluster); // แสดง marker คลัสเตอร์ทั้งหมด
//   } else {
//     map.removeLayer(rain3dCluster); // ซ่อน marker คลัสเตอร์ทั้งหมด
//   }
// });

//--------------------------------------------- ไฟป่า ------------------------------------------------------
//--------------------------------------------- ไฟป่า ------------------------------------------------------
//--------------------------------------------- ไฟป่า ------------------------------------------------------
//!! การดึงข้อมูลไฟป่า 3D และ 30D แยกแต่ละฟังก์ชัน
//!! การดึงข้อมูลไฟป่า 3D และ 30D แยกแต่ละฟังก์ชัน
//!! การดึงข้อมูลไฟป่า 3D และ 30D แยกแต่ละฟังก์ชัน
//!!----------------------------------------------------------------------------------
// function updateForestFire3dMarkers(forestFire3dData) {
//   forestFire3dMarker.forEach((marker) => map.removeLayer(marker));

//   forestFire3dData.forEach((feature) => {
//     const props = feature.properties;
//     const coords = feature.geometry.coordinates;

//     const lat = props.latitude || coords[1];
//     const lng = props.longitude || coords[0];

//     const name = `จุดความร้อนจาก ${props.instrument || "ไม่ระบุเครื่องมือ"}`;
//     const fireDate = props.acq_date || "ไม่ระบุวันที่";
//     const fireTime = props.acq_time || "ไม่ระบุเวลา";
//     const province = props.changwat || props.pv_tn || "ไม่ระบุจังหวัด";
//     const district = props.amphoe || props.ap_tn || "-";
//     const subdistrict = props.tambol || props.tb_tn || "-";
//     const village = props.village || "-";
//     const landUse = props.lu_name || "-";
//     const landUseDesc = props.lu_hp_name || "-";
//     const confidence = props.confidence || "-";
//     const frp = props.frp !== undefined ? props.frp.toFixed(2) : "-";
//     const brightness = props.bright_ti4 || "-";
//     const direction = props.v_direct || "-";
//     const distance =
//       props.v_dist !== undefined ? `${props.v_dist.toFixed(2)} กม.` : "-";
//     const gmap = props.linkgmap
//       ? `<a href="${props.linkgmap}" target="_blank">เปิดแผนที่</a>`
//       : "ไม่พบลิงก์";

//     const marker = L.marker([lat, lng]).bindPopup(
//       `<b>${name}</b><br>
//       วันที่: ${fireDate} เวลา: ${fireTime}<br>
//       จังหวัด: ${province}<br>
//       อำเภอ: ${district} ตำบล: ${subdistrict} หมู่บ้าน: ${village}<br>
//       ประเภทที่ดิน: ${landUse} (${landUseDesc})<br>
//       ค่าความร้อน FRP: ${frp}, Brightness: ${brightness}<br>
//       ความมั่นใจ: ${confidence}<br>
//       ทิศทางการมอง: ${direction}, ระยะทาง: ${distance}<br>
//       ${gmap}`
//     );

//     forestFire3dMarker.push(marker);
//   });
// }

// forestFire3dCheckbox.addEventListener("change", function () {
//   if (this.checked) {
//     forestFire3dMarker.forEach((marker) => marker.addTo(map));
//   } else {
//     forestFire3dMarker.forEach((marker) => map.removeLayer(marker));
//   }
// });

//!!----------------------------------------------------------------------------------
//!!----------------------------------------------------------------------------------
//!!----------------------------------------------------------------------------------

// function updateForestFire30dMarkers(forestFire30dData) {
//   forestFire30dMarker.forEach((marker) => map.removeLayer(marker));

//   forestFire30dData.forEach((feature) => {
//     const props = feature.properties;
//     const coords = feature.geometry.coordinates;

//     const lat = props.latitude || coords[1];
//     const lng = props.longitude || coords[0];

//     const name = `จุดความร้อนจาก ${props.instrument || "ไม่ระบุเครื่องมือ"}`;
//     const fireDate = props.acq_date || "ไม่ระบุวันที่";
//     const fireTime = props.acq_time || "ไม่ระบุเวลา";
//     const province = props.changwat || props.pv_tn || "ไม่ระบุจังหวัด";
//     const district = props.amphoe || props.ap_tn || "-";
//     const subdistrict = props.tambol || props.tb_tn || "-";
//     const village = props.village || "-";
//     const landUse = props.lu_name || "-";
//     const landUseDesc = props.lu_hp_name || "-";
//     const confidence = props.confidence || "-";
//     const frp = props.frp !== undefined ? props.frp.toFixed(2) : "-";
//     const brightness = props.bright_ti4 || "-";
//     const direction = props.v_direct || "-";
//     const distance =
//       props.v_dist !== undefined ? `${props.v_dist.toFixed(2)} กม.` : "-";
//     const gmap = props.linkgmap
//       ? `<a href="${props.linkgmap}" target="_blank">เปิดแผนที่</a>`
//       : "ไม่พบลิงก์";

//     const marker = L.marker([lat, lng]).bindPopup(
//       `<b>${name}</b><br>
//       วันที่: ${fireDate} เวลา: ${fireTime}<br>
//       จังหวัด: ${province}<br>
//       อำเภอ: ${district} ตำบล: ${subdistrict} หมู่บ้าน: ${village}<br>
//       ประเภทที่ดิน: ${landUse} (${landUseDesc})<br>
//       ค่าความร้อน FRP: ${frp}, Brightness: ${brightness}<br>
//       ความมั่นใจ: ${confidence}<br>
//       ทิศทางการมอง: ${direction}, ระยะทาง: ${distance}<br>
//       ${gmap}`
//     );

//     forestFire30dMarker.push(marker);
//   });
// }

// forestFire30dCheckbox.addEventListener("change", function () {
//   if (this.checked) {
//     forestFire30dMarker.forEach((marker) => marker.addTo(map));
//   } else {
//     forestFire30dMarker.forEach((marker) => map.removeLayer(marker));
//   }
// });
//!!----------------------------------------------------------------------------------
//!!----------------------------------------------------------------------------------
//!!----------------------------------------------------------------------------------

// function updateForestFireMarkers(data, markerList) {
//   markerList.forEach((marker) => map.removeLayer(marker));
//   markerList.length = 0;

//   data.forEach((feature) => {
//     const props = feature.properties;
//     const coords = feature.geometry.coordinates;

//     const lat = props.latitude || coords[1];
//     const lng = props.longitude || coords[0];

//     const name = `จุดความร้อนจาก ${props.instrument || "ไม่ระบุเครื่องมือ"}`;
//     const fireDate = props.acq_date || "ไม่ระบุวันที่";
//     const fireTime = props.acq_time || "ไม่ระบุเวลา";
//     const province = props.changwat || props.pv_tn || "ไม่ระบุจังหวัด";
//     const district = props.amphoe || props.ap_tn || "-";
//     const subdistrict = props.tambol || props.tb_tn || "-";
//     const village = props.village || "-";
//     const landUse = props.lu_name || "-";
//     const landUseDesc = props.lu_hp_name || "-";
//     const confidence = props.confidence || "-";
//     const frp = props.frp !== undefined ? props.frp.toFixed(2) : "-";
//     const brightness = props.bright_ti4 || "-";
//     const direction = props.v_direct || "-";
//     const distance =
//       props.v_dist !== undefined ? `${props.v_dist.toFixed(2)} กม.` : "-";
//     const gmap = props.linkgmap
//       ? `<a href="${props.linkgmap}" target="_blank">เปิดแผนที่</a>`
//       : "ไม่พบลิงก์";

//     const marker = L.marker([lat, lng]).bindPopup(`
//       <b>${name}</b><br>
//       วันที่: ${fireDate} เวลา: ${fireTime}<br>
//       จังหวัด: ${province}<br>
//       อำเภอ: ${district} ตำบล: ${subdistrict} หมู่บ้าน: ${village}<br>
//       ประเภทที่ดิน: ${landUse} (${landUseDesc})<br>
//       ค่าความร้อน FRP: ${frp}, Brightness: ${brightness}<br>
//       ความมั่นใจ: ${confidence}<br>
//       ทิศทางการมอง: ${direction}, ระยะทาง: ${distance}<br>
//       ${gmap}
//     `);

//     markerList.push(marker);
//   });
// }

//! ฟังก์ชันสำหรับเปิด/ปิดมาร์กเกอร์ไฟป่า 3 วัน
// forestFire3dCheckbox.addEventListener("change", function () {
//   if (this.checked) {
//     forestFire3dMarker.forEach((marker) => marker.addTo(map));
//   } else {
//     forestFire3dMarker.forEach((marker) => map.removeLayer(marker));
//   }
// });

//! ฟังก์ชันสำหรับเปิด/ปิดมาร์กเกอร์ไฟป่า 7 วัน
// forestFire7dCheckbox.addEventListener("change", function () {
//   if (this.checked) {
//     forestFire7dMarker.forEach((marker) => marker.addTo(map));
//   } else {
//     forestFire7dMarker.forEach((marker) => map.removeLayer(marker));
//   }
// });

//! ฟังก์ชันสำหรับเปิด/ปิดมาร์กเกอร์ไฟป่า 30 วัน
// forestFire30dCheckbox.addEventListener("change", function () {
//   if (this.checked) {
//     forestFire30dMarker.forEach((marker) => marker.addTo(map));
//   } else {
//     forestFire30dMarker.forEach((marker) => map.removeLayer(marker));
//   }
// });

// ฟังก์ชันสำหรับเปิด/ปิดมาร์กเกอร์ฝน --------------------------------------------------------------------------
// ฟังก์ชันสำหรับเปิด/ปิดมาร์กเกอร์ฝน --------------------------------------------------------------------------
// ฟังก์ชันสำหรับเปิด/ปิดมาร์กเกอร์ฝน --------------------------------------------------------------------------

function toggleRainMarkers() {
  const selectLayer = document.getElementById("searchRainLayer");
  const checkbox = document.getElementById("showRain");

  // เก็บสถานะ layer ปัจจุบันที่แสดงอยู่
  let currentLayer = null;

  const layers = {
    rain24h: rain24hCluster,
    rain3d: rain3dCluster,
    rainTodays: rainTodayCluster,
  };

  // เมื่อเลือกประเภทข้อมูล
  selectLayer.addEventListener("change", () => {
    const selected = selectLayer.value;

    // ปิด layer เดิม (ถ้ามี)
    if (currentLayer && map.hasLayer(currentLayer)) {
      map.removeLayer(currentLayer);
    }

    // ถ้าเลือกอันใหม่
    if (selected && layers[selected]) {
      currentLayer = layers[selected];
      checkbox.disabled = false;

      if (checkbox.checked) {
        map.addLayer(currentLayer);
      }
    } else {
      checkbox.disabled = true;
      checkbox.checked = false;
      currentLayer = null;
    }
  });

  // เมื่อกด checkbox เพื่อเปิด/ปิด
  checkbox.addEventListener("change", () => {
    if (!currentLayer) return;

    if (checkbox.checked) {
      map.addLayer(currentLayer);
    } else {
      map.removeLayer(currentLayer);
    }
  });
}
// เรียกใช้ฟังก์ชันเพื่อเริ่มต้นการทำงาน
toggleRainMarkers();

// ฟังก์ชันสำหรับเปิด/ปิดมาร์กเกอร์PM25 ------------------------------------------------------------------------
// ฟังก์ชันสำหรับเปิด/ปิดมาร์กเกอร์PM25 ------------------------------------------------------------------------
// ฟังก์ชันสำหรับเปิด/ปิดมาร์กเกอร์PM25 ------------------------------------------------------------------------

function togglePm25Markers() {
  const selectLayer = document.getElementById("searchPmLayer");
  const checkbox = document.getElementById("showPm");

  // เก็บสถานะ layer ปัจจุบันที่แสดงอยู่
  let currentLayer = null;

  const layers = {
    pm25: pm25Cluster,
    pm10: pm10Cluster,
  };

  // เมื่อเลือกประเภทข้อมูล
  selectLayer.addEventListener("change", () => {
    const selected = selectLayer.value;

    // ปิด layer เดิม (ถ้ามี)
    if (currentLayer && map.hasLayer(currentLayer)) {
      map.removeLayer(currentLayer);
    }

    // ถ้าเลือกอันใหม่
    if (selected && layers[selected]) {
      currentLayer = layers[selected];
      checkbox.disabled = false;

      if (checkbox.checked) {
        map.addLayer(currentLayer);
      }
    } else {
      checkbox.disabled = true;
      checkbox.checked = false;
      currentLayer = null;
    }
  });

  // เมื่อกด checkbox เพื่อเปิด/ปิด
  checkbox.addEventListener("change", () => {
    if (!currentLayer) return;

    if (checkbox.checked) {
      map.addLayer(currentLayer);
    } else {
      map.removeLayer(currentLayer);
    }
  });
}
// เรียกใช้ฟังก์ชันเพื่อเริ่มต้นการทำงาน
togglePm25Markers();

// ฟังก์ชันสำหรับเปิด/ปิดมาร์กเกอร์Dam -------------------------------------------------------------------------
// ฟังก์ชันสำหรับเปิด/ปิดมาร์กเกอร์Dam -------------------------------------------------------------------------
// ฟังก์ชันสำหรับเปิด/ปิดมาร์กเกอร์Dam -------------------------------------------------------------------------

function toggleDamMarkers() {
  const selectLayer = document.getElementById("searchDamLayer");
  const checkbox = document.getElementById("showDam");

  // เก็บสถานะ layer ปัจจุบันที่แสดงอยู่
  let currentLayer = null;

  const layers = {
    damData: damCluster,
    damHourly: damHourlyCluster,
    damMedium: damMediumCluster,
  };

  // เมื่อเลือกประเภทข้อมูล
  selectLayer.addEventListener("change", () => {
    const selected = selectLayer.value;

    // ปิด layer เดิม (ถ้ามี)
    if (currentLayer && map.hasLayer(currentLayer)) {
      map.removeLayer(currentLayer);
    }

    // ถ้าเลือกอันใหม่
    if (selected && layers[selected]) {
      currentLayer = layers[selected];
      checkbox.disabled = false;

      if (checkbox.checked) {
        map.addLayer(currentLayer);
      }
    } else {
      checkbox.disabled = true;
      checkbox.checked = false;
      currentLayer = null;
    }
  });

  // เมื่อกด checkbox เพื่อเปิด/ปิด
  checkbox.addEventListener("change", () => {
    if (!currentLayer) return;

    if (checkbox.checked) {
      map.addLayer(currentLayer);
    } else {
      map.removeLayer(currentLayer);
    }
  });
}
// เรียกใช้ฟังก์ชันเพื่อเริ่มต้นการทำงาน
toggleDamMarkers();
