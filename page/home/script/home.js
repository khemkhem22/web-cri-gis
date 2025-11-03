/* ------------------------
    เก็บข้อมูล API ไว้ครั้งเดียว
------------------------ */
let weatherData = null;

/* สุ่มสีพื้นหลังจาก 4 สี (ฟ้า เขียว เหลือง ม่วง) */
function getRandomBgClass() {
  const colors = [
    "from-blue-50 to-blue-100", // ฟ้า
    "from-green-50 to-green-100", // เขียว
    "from-yellow-50 to-yellow-100", // เหลือง
    "from-purple-50 to-purple-100", // ม่วง
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

/* ดึงข้อมูลจาก PHP (API wrapper) */
async function fetchWeatherData() {
  if (weatherData) return weatherData; // ถ้ามีแล้ว ไม่ต้องดึงใหม่
  try {
    const res = await fetch("../../inc/getWeatherForecast7Days.php");
    weatherData = await res.json();
    return weatherData;
  } catch (err) {
    console.error("Error fetching weather data:", err);
    throw err;
  }
}

/* เติม select ด้วย ProvinceNameThai และตั้ง default เป็น เชียงราย */
async function loadProvinces() {
  try {
    const data = await fetchWeatherData();
    const select = document.getElementById("province");
    select.innerHTML = ""; // ล้าง option เดิมออก

    // สร้าง options จาก API
    data.Provinces.Province.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.ProvinceNameThai;
      opt.textContent = p.ProvinceNameThai;
      if (p.ProvinceNameThai === "เชียงราย") opt.selected = true;
      select.appendChild(opt);
    });

    // โหลด forecast สำหรับจังหวัดที่ถูกเลือก (default: เชียงราย)
    const initial =
      select.value ||
      (data.Provinces.Province[0] &&
        data.Provinces.Province[0].ProvinceNameThai);
    if (initial) loadForecast(initial);
  } catch (err) {
    document.getElementById("cards-container").innerHTML =
      "<p class='text-red-500'>❌ โหลดข้อมูลไม่ได้</p>";
  }
}

/* สร้างการ์ดโดยใช้ bgClass เดียวกันสำหรับทุกการ์ด */
function renderCards(provinceData, bgClass) {
  const container = document.getElementById("cards-container");
  container.innerHTML = ""; // ล้างของเก่า

  const forecast = provinceData.SevenDaysForecast;

  forecast.ForecastDate.forEach((date, i) => {
    const max = forecast?.MaximumTemperature?.[i] || "-";
    const min = forecast?.MinimumTemperature?.[i] || "-";
    const desc = forecast?.DescriptionThai?.[i] || "-";
    const rain = forecast?.PercentRainCover?.[i] || "-";
    const wind = forecast?.WindSpeed?.[i] || "-";
    const tempStatus = forecast?.TemperatureThai?.[i] || "-";
    const wave = forecast?.WaveHeightThai?.[i] || "-";

    // เลือกรูปตามคำอธิบาย
    let icon = "https://cdn-icons-png.flaticon.com/512/1163/1163624.png"; // default: ฝน/พายุ
    if (desc.includes("แดด"))
      icon = "https://cdn-icons-png.flaticon.com/512/1163/1163657.png";
    if (desc.includes("เมฆ"))
      icon = "https://cdn-icons-png.flaticon.com/512/1163/1163661.png";
    if (desc.includes("ฝน") && !desc.includes("ฟ้าคะนอง"))
      icon = "https://cdn-icons-png.flaticon.com/512/1163/1163624.png";

    const card = `
        <div class="bg-gradient-to-br ${bgClass} shadow-md hover:shadow-xl 
            rounded-xl p-4 transition transform hover:-translate-y-1 min-w-[90%] 
            snap-center lg:min-w-0">
            <div class="flex justify-between items-center border-b pb-1 mb-2 text-sm">
                <span class="font-semibold text-gray-600">วันที่</span>
                <span class="text-gray-800 font-bold">${date}</span>
            </div>
            <div class="flex items-center justify-between mb-2">
                <div class="flex flex-col items-center">
                    <img src="${icon}" alt="${desc}" class="w-12 h-12 mb-1">
                    <span class="text-gray-600 text-sm">${desc}</span>
                </div>
                <div class="text-right text-sm">
                    <p class="text-red-500 font-bold">สูงสุด ${max}°C</p>
                    <p class="text-blue-500 font-bold">ต่ำสุด ${min}°C</p>
                </div>
            </div>
            <div class="space-y-1 text-gray-700 text-sm">
                <div class="flex justify-between"><span>🌬️ ลม</span><span>${wind} กม./ชม.</span></div>
                <div class="flex justify-between"><span>🌧️ ฝน</span><span>${rain}%</span></div>
                <div class="flex justify-between"><span>🌡️ รวม</span><span>${tempStatus}</span></div>
                <div class="flex justify-between"><span>🌊 คลื่น</span><span>${wave}</span></div>
            </div>
        </div>`;
    container.innerHTML += card;
  });
}

/* โหลด forecast ของจังหวัดที่เลือก — จะสุ่ม bgClass ใหม่ทุกครั้งที่เลือกจังหวัด */
async function loadForecast(province = "เชียงราย") {
  try {
    if (!weatherData) await fetchWeatherData();

    const provinceData = weatherData.Provinces.Province.find(
      (p) => p.ProvinceNameThai === province
    );

    if (!provinceData) {
      document.getElementById("cards-container").innerHTML =
        "<p class='text-red-500'>❌ ไม่พบข้อมูลจังหวัด</p>";
      return;
    }

    // สุ่มสีพื้นหลัง 1 ค่า และใช้ค่านั้นกับการ์ดทั้งหมด
    const bgClass = getRandomBgClass();
    renderCards(provinceData, bgClass);
  } catch (err) {
    console.error("Error loading forecast:", err);
    document.getElementById("cards-container").innerHTML =
      "<p class='text-red-500'>❌ เกิดข้อผิดพลาด</p>";
  }
}

/* event listener สำหรับ select */
document.getElementById("province").addEventListener("change", (e) => {
  const selected = e.target.value;
  if (selected) loadForecast(selected);
});

/* เริ่มต้นโหลดเมื่อหน้าเปิด */
loadProvinces();

/* ------------------------
    เก็บข้อมูล API ไว้ครั้งเดียว
------------------------ */

let stormData = null;

/* ดึงข้อมูลพายุจาก PHP */
async function fetchStormData() {
  if (stormData) return stormData;
  try {
    const res = await fetch("../../inc/getStormTrack.php");
    stormData = await res.json();
    return stormData;
  } catch (err) {
    console.error("❌ Error fetching storm data:", err);
    throw err;
  }
}

/* อัปเดตการ์ด Storm */
function renderStormCard(storms) {
  const card = document.getElementById("stormCard");

  if (storms && storms.length > 0) {
    const storm = storms[0]; // เอาพายุลูกแรก
    const lastPath = storm.path[storm.path.length - 1];

    card.querySelector('[data-field="name"]').innerText = storm.name || "-";
    card.querySelector('[data-field="level"]').innerText = lastPath.type || "-";
    card.querySelector('[data-field="direction"]').innerText =
      lastPath.direction || "-";
    card.querySelector('[data-field="date"]').innerText =
      lastPath.dateTimeTH || "-";
  } else {
    card.querySelector('[data-field="name"]').innerText = "ไม่มี";
    card.querySelector('[data-field="level"]').innerText = "-";
    card.querySelector('[data-field="direction"]').innerText = "-";
    card.querySelector('[data-field="date"]').innerText = "-";
    document.getElementById("stormMapBtn").disabled = true;
  }
}

/* โหลด storm เมื่อหน้าเสร็จ */
async function initStormCard() {
  try {
    const data = await fetchStormData();
    if (data && data.stormTrackingData) {
      renderStormCard(data.stormTrackingData);
    } else {
      renderStormCard([]);
    }
  } catch (err) {
    console.error("❌ Error initializing storm card:", err);
    renderStormCard([]);
  }
}

document.addEventListener("DOMContentLoaded", initStormCard);

/* ------------------------
    เก็บข้อมูล API ไว้ครั้งเดียว
------------------------ */

let earthquakeData = null;

/* โหลดข้อมูลแผ่นดินไหวจาก PHP */
async function fetchEarthquakeData() {
  if (earthquakeData) return earthquakeData; // ถ้ามีแล้วไม่ต้องโหลดซ้ำ
  try {
    const res = await fetch("../../inc/getEarthquakes24h.php");
    earthquakeData = await res.json();
    return earthquakeData;
  } catch (err) {
    console.error("❌ Error fetching earthquake data:", err);
    throw err;
  }
}

/* ฟังก์ชันตรวจสอบว่าอยู่ในประเทศไทยหรือไม่ */
function isInThailand(origin) {
  return (
    origin.includes("ต.") || origin.includes("อ.") || origin.includes("จ.")
  );
}

/* อัปเดตการ์ด Earthquake */
function renderEarthquakeCard(events) {
  let inThailand = 0;
  let nearThailand = 0;

  events.forEach((eq) => {
    if (isInThailand(eq.origin)) {
      inThailand++;
    } else {
      nearThailand++;
    }
  });

  document.getElementById("eq-th").innerText = inThailand;
  document.getElementById("eq-near").innerText = nearThailand;
}

/* โหลด Earthquake Card เมื่อหน้าเปิด */
async function initEarthquakeCard() {
  try {
    const data = await fetchEarthquakeData();
    if (Array.isArray(data) && data.length > 0) {
      renderEarthquakeCard(data);
    } else {
      renderEarthquakeCard([]);
    }
  } catch (err) {
    console.error("❌ Error initializing earthquake card:", err);
    renderEarthquakeCard([]);
  }
}

document.addEventListener("DOMContentLoaded", initEarthquakeCard);

// ฝนสะสม 24 ชม.
axios
  .get("../../inc/getRain24h.php")
  .then(function (response) {
    const data = response.data.data;

    // กรองข้อมูลเฉพาะเชียงราย และฝน > 0
    const filtered = data.filter(
      (item) =>
        item.geocode?.province_name?.th === "เชียงราย" && item.rain_24h > 0
    );

    // คำนวณค่าเฉลี่ยฝนรวมจังหวัด
    const values = filtered.map((item) => item.rain_24h);
    let average = 0;
    if (values.length > 0) {
      average = values.reduce((sum, val) => sum + val, 0) / values.length;
    }

    // ฟังก์ชันคำนวณค่าเฉลี่ยฝนตาม key (เช่น amphoe_name หรือ tumbon_name)
    function averageRainByKey(dataArray, keyPath) {
      const grouped = {};
      dataArray.forEach((item) => {
        const keys = keyPath.split(".");
        let key = item;
        for (const k of keys) {
          key = key?.[k];
        }
        if (!key) return;
        if (!grouped[key]) {
          grouped[key] = { sum: 0, count: 0 };
        }
        grouped[key].sum += item.rain_24h;
        grouped[key].count += 1;
      });
      return Object.entries(grouped).map(([name, val]) => ({
        name,
        avgRain_24h: val.sum / val.count,
      }));
    }

    const avgRainByAmphoe = averageRainByKey(
      filtered,
      "geocode.amphoe_name.th"
    );
    const avgRainByTumbon = averageRainByKey(
      filtered,
      "geocode.tumbon_name.th"
    );

    // ฟังก์ชันแสดงค่าเฉลี่ยฝนที่เลือก
    function showAvg(selectId, displayId) {
      const select = document.getElementById(selectId);
      const display = document.getElementById(displayId);
      const selectedOpt = select.selectedOptions[0];
      const avg = selectedOpt?.dataset?.avg || "";
      display.textContent = avg ? avg + " มม." : "";
    }

    // เติม dropdown พร้อมตั้ง default เลือกแถวแรกและแสดงผล
    function populateSelect(selectId, data, displayId) {
      const select = document.getElementById(selectId);
      select.innerHTML = '<option value="">-- กรุณาเลือก --</option>';
      data.forEach((item) => {
        const opt = document.createElement("option");
        opt.value = item.name;
        opt.textContent = item.name;
        opt.dataset.avg = item.avgRain_24h.toFixed(2);
        select.appendChild(opt);
      });
      if (select.options.length > 1) {
        select.selectedIndex = 1;
        showAvg(selectId, displayId);
      }
      select.addEventListener("change", () => showAvg(selectId, displayId));
    }

    populateSelect("ampSelect", avgRainByAmphoe, "avgRainAmp");
    populateSelect("tmbSelect", avgRainByTumbon, "avgRainTmb");

    // แสดงค่าเฉลี่ยฝนรวมจังหวัด
    document.getElementById("avgRain").innerText = average.toFixed(1) + " มม.";

    // console.log ตรวจสอบข้อมูล
    console.log("ค่าเฉลี่ยฝน 24 ชม. แยกตามอำเภอ:", avgRainByAmphoe);
    console.log("ค่าเฉลี่ยฝน 24 ชม. แยกตามตำบล:", avgRainByTumbon);
    console.log("ค่าเฉลี่ยฝน 24 ชม. จังหวัดเชียงราย:", average.toFixed(2));
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });

// PM2.5
axios
  .get("../../inc/getWeather.php")
  .then(function (response) {
    const data = response.data.pm25.data;

    // กรองข้อมูลเฉพาะจังหวัดเชียงราย และ pm25_avg_24h > 0
    const filtered = data.filter(
      (item) =>
        item.geocode?.province_name?.th === "เชียงราย" && item.pm25_avg_24h > 0
    );

    // คำนวณค่าเฉลี่ยรวมจังหวัด
    const values = filtered.map((item) => item.pm25_avg_24h);
    let average = 0;
    if (values.length > 0) {
      average = values.reduce((sum, val) => sum + val, 0) / values.length;
    }

    // ฟังก์ชันคำนวณค่าเฉลี่ยตาม key เช่น amphoe_name หรือ tumbon_name
    function averageByKey(dataArray, keyPath) {
      const grouped = {};
      dataArray.forEach((item) => {
        const keys = keyPath.split(".");
        let key = item;
        for (const k of keys) {
          key = key?.[k];
        }
        if (!key) return;
        if (!grouped[key]) {
          grouped[key] = { sum: 0, count: 0 };
        }
        grouped[key].sum += item.pm25_avg_24h;
        grouped[key].count += 1;
      });
      return Object.entries(grouped).map(([name, val]) => ({
        name,
        avgValue: val.sum / val.count,
      }));
    }

    const avgPm25ByAmphoe = averageByKey(filtered, "geocode.amphoe_name.th");
    const avgPm25ByTumbon = averageByKey(filtered, "geocode.tumbon_name.th");

    // ฟังก์ชันแสดงค่าเฉลี่ยเมื่อเลือก dropdown
    function showAvg(selectId, displayId) {
      const select = document.getElementById(selectId);
      const display = document.getElementById(displayId);
      const selectedOpt = select.selectedOptions[0];
      const avg = selectedOpt?.dataset?.avg || "";
      display.textContent = avg ? avg + " µg/m³" : "";
    }

    // เติม dropdown พร้อมตั้ง default และแสดงค่าเฉลี่ย
    function populateSelect(selectId, data, displayId) {
      const select = document.getElementById(selectId);
      select.innerHTML = '<option value="">-- กรุณาเลือก --</option>';
      data.forEach((item) => {
        const opt = document.createElement("option");
        opt.value = item.name;
        opt.textContent = item.name;
        opt.dataset.avg = item.avgValue.toFixed(2);
        select.appendChild(opt);
      });
      if (select.options.length > 1) {
        select.selectedIndex = 1;
        showAvg(selectId, displayId);
      }
      select.addEventListener("change", () => showAvg(selectId, displayId));
    }

    populateSelect("pm25AmpSelect", avgPm25ByAmphoe, "avgPm25Amp");
    populateSelect("pm25TmbSelect", avgPm25ByTumbon, "avgPm25Tmb");

    // แสดงค่าเฉลี่ย PM2.5 รวมจังหวัด
    document.getElementById("avgPm25").innerText =
      average.toFixed(1) + " µg/m³";

    // debug
    console.log("ค่าเฉลี่ย PM2.5 แยกตามอำเภอ:", avgPm25ByAmphoe);
    console.log("ค่าเฉลี่ย PM2.5 แยกตามตำบล:", avgPm25ByTumbon);
    console.log("ค่าเฉลี่ย PM2.5 จังหวัดเชียงราย:", average.toFixed(2));
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });

//! Pm10
axios
  .get("../../inc/getWeather.php")
  .then(function (response) {
    const data = response.data.pm10.data;

    // กรองข้อมูลเฉพาะเชียงราย และ pm10_avg_24h > 0
    const filtered = data.filter(
      (item) =>
        item.geocode?.province_name?.th === "เชียงราย" && item.pm10_avg_24h > 0
    );

    // คำนวณค่าเฉลี่ยรวมจังหวัด
    const values = filtered.map((item) => item.pm10_avg_24h);
    let average = 0;
    if (values.length > 0) {
      average = values.reduce((sum, val) => sum + val, 0) / values.length;
    }

    // ฟังก์ชันคำนวณค่าเฉลี่ยตาม key เช่น amphoe_name หรือ tumbon_name
    function averageByKey(dataArray, keyPath) {
      const grouped = {};
      dataArray.forEach((item) => {
        const keys = keyPath.split(".");
        let key = item;
        for (const k of keys) {
          key = key?.[k];
        }
        if (!key) return;
        if (!grouped[key]) {
          grouped[key] = { sum: 0, count: 0 };
        }
        grouped[key].sum += item.pm10_avg_24h;
        grouped[key].count += 1;
      });
      return Object.entries(grouped).map(([name, val]) => ({
        name,
        avgValue: val.sum / val.count,
      }));
    }

    const avgPm10ByAmphoe = averageByKey(filtered, "geocode.amphoe_name.th");
    const avgPm10ByTumbon = averageByKey(filtered, "geocode.tumbon_name.th");

    // ฟังก์ชันแสดงค่าเฉลี่ยเมื่อเลือก dropdown
    function showAvg(selectId, displayId) {
      const select = document.getElementById(selectId);
      const display = document.getElementById(displayId);
      const selectedOpt = select.selectedOptions[0];
      const avg = selectedOpt?.dataset?.avg || "";
      display.textContent = avg ? avg + " µg/m³" : "";
    }

    // เติม dropdown พร้อมตั้ง default และแสดงค่าเฉลี่ย
    function populateSelect(selectId, data, displayId) {
      const select = document.getElementById(selectId);
      select.innerHTML = '<option value="">-- กรุณาเลือก --</option>';
      data.forEach((item) => {
        const opt = document.createElement("option");
        opt.value = item.name;
        opt.textContent = item.name;
        opt.dataset.avg = item.avgValue.toFixed(2);
        select.appendChild(opt);
      });
      if (select.options.length > 1) {
        select.selectedIndex = 1;
        showAvg(selectId, displayId);
      }
      select.addEventListener("change", () => showAvg(selectId, displayId));
    }

    populateSelect("pm10AmpSelect", avgPm10ByAmphoe, "avgPm10Amp");
    populateSelect("pm10TmbSelect", avgPm10ByTumbon, "avgPm10Tmb");

    // แสดงค่าเฉลี่ย PM10 รวมจังหวัด
    document.getElementById("avgPm10").innerText =
      average.toFixed(1) + " µg/m³";

    // debug log
    console.log("ค่าเฉลี่ย PM10 แยกตามอำเภอ:", avgPm10ByAmphoe);
    console.log("ค่าเฉลี่ย PM10 แยกตามตำบล:", avgPm10ByTumbon);
    console.log("ค่าเฉลี่ย PM10 จังหวัดเชียงราย:", average.toFixed(2));
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });

//Temp
axios
  .get("../../inc/getTemperature.php")
  .then(function (response) {
    const data = response.data.data?.data || [];

    // กรองเฉพาะเชียงราย และ temperature > 0
    const filtered = data.filter(
      (item) =>
        item.geocode?.province_name?.th === "เชียงราย" && item.temperature > 0
    );

    // ค่าเฉลี่ยรวมจังหวัด
    const values = filtered.map((item) => item.temperature);
    let average = 0;
    if (values.length > 0) {
      average = values.reduce((sum, val) => sum + val, 0) / values.length;
    }

    // ฟังก์ชันคำนวณค่าเฉลี่ยแยกตาม key
    function averageByKey(dataArray, keyPath, valueKey) {
      const grouped = {};
      dataArray.forEach((item) => {
        const keys = keyPath.split(".");
        let key = item;
        for (const k of keys) {
          key = key?.[k];
        }
        if (!key) return;
        if (!grouped[key]) {
          grouped[key] = { sum: 0, count: 0 };
        }
        grouped[key].sum += item[valueKey];
        grouped[key].count += 1;
      });
      return Object.entries(grouped).map(([name, val]) => ({
        name,
        avgValue: val.sum / val.count,
      }));
    }

    const avgTempByAmphoe = averageByKey(
      filtered,
      "geocode.amphoe_name.th",
      "temperature"
    );
    const avgTempByTumbon = averageByKey(
      filtered,
      "geocode.tumbon_name.th",
      "temperature"
    );

    // ฟังก์ชันแสดงผล
    function showAvg(selectId, displayId, unit = "°C") {
      const select = document.getElementById(selectId);
      const display = document.getElementById(displayId);
      const selectedOpt = select.selectedOptions[0];
      const avg = selectedOpt?.dataset?.avg || "";
      display.textContent = avg ? avg + " " + unit : "";
    }

    // เติม dropdown
    function populateSelect(selectId, data, displayId, unit = "°C") {
      const select = document.getElementById(selectId);
      select.innerHTML = '<option value="">-- กรุณาเลือก --</option>';
      data.forEach((item) => {
        const opt = document.createElement("option");
        opt.value = item.name;
        opt.textContent = item.name;
        opt.dataset.avg = item.avgValue.toFixed(2);
        select.appendChild(opt);
      });
      if (select.options.length > 1) {
        select.selectedIndex = 1;
        showAvg(selectId, displayId, unit);
      }
      select.addEventListener("change", () =>
        showAvg(selectId, displayId, unit)
      );
    }

    populateSelect("tempAmpSelect", avgTempByAmphoe, "avgTempAmp", "°C");
    populateSelect("tempTmbSelect", avgTempByTumbon, "avgTempTmb", "°C");

    // ค่าเฉลี่ยรวมจังหวัด
    document.getElementById("avgTemp").innerText = average.toFixed(1) + " °C";

    // debug
    console.log("อุณหภูมิเฉลี่ยแยกอำเภอ:", avgTempByAmphoe);
    console.log("อุณหภูมิเฉลี่ยแยกตำบล:", avgTempByTumbon);
    console.log("อุณหภูมิเฉลี่ยจังหวัดเชียงราย:", average.toFixed(2));
  })
  .catch(function (error) {
    console.error("เกิดข้อผิดพลาด:", error);
  });
