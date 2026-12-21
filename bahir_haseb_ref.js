const months = ["", "መስከረም", "ጥቅምት", "ኅዳር", "ታኅሣሥ", "ጥር", "የካቲት", "መጋቢት", "ሚያዝያ", "ግንቦት", "ሰኔ", "ሐምሌ", "ነሐሴ", "ጳጕሜን"];
const daysOfWeek = ["ቅዳሜ", "እሑድ", "ሰኞ", "ማክሰኞ", "ረቡዕ", "ኀሙስ", "ዓርብ"];

const dayTewsak = {
    "ቅዳሜ": 8, "እሑድ": 7, "ሰኞ": 6, "ማክሰኞ": 5, "ረቡዕ": 4, "ኀሙስ": 3, "ዓርብ": 2
};

const dayNightLength = {
    1: { day: "12:00", night: "12:00" }, 2: { day: "11:00", night: "13:00" },
    3: { day: "10:00", night: "14:00" }, 4: { day: "9:00", night: "15:00" },
    5: { day: "10:00", night: "14:00" }, 6: { day: "11:00", night: "13:00" },
    7: { day: "12:00", night: "12:00" }, 8: { day: "13:00", night: "11:00" },
    9: { day: "14:00", night: "10:00" }, 10: { day: "15:00", night: "9:00" },
    11: { day: "14:00", night: "10:00" }, 12: { day: "13:00", night: "11:00" },
    13: { day: "13:00", night: "11:00" }
};

const governingStars = {
    1: "ናርኤል", 2: "ምልክኤል", 3: "ምልክኤል", 4: "ምልክኤል",
    5: "ሕልመልሜሌክ", 6: "ሕልመልሜሌክ", 7: "ሕልመልሜሌክ",
    8: "ምልኤል", 9: "ምልኤል", 10: "ምልኤል",
    11: "ናርኤል", 12: "ናርኤል", 13: "ናርኤል"
};

let globalAbektie = 0;
let globalTinteYon = 0;
let globalEvangelist = "";
let globalNextEvangelist = "";

function toGeez(num) {
    if (num <= 0) return "";
    const ones = ["", "፩", "፪", "፫", "፬", "፭", "፮", "፯", "፰", "፱"];
    const tens = ["", "፲", "፳", "፴", "፵", "፶", "፷", "፸", "፹", "፺"];
    
    if (num < 10) return ones[num];
    if (num < 100) return tens[Math.floor(num / 10)] + ones[num % 10];
    if (num < 10000) {
        let hundreds = Math.floor(num / 100);
        let rem = num % 100;
        let prefix = (hundreds === 1) ? "" : toGeez(hundreds);
        return prefix + "፻" + toGeez(rem);
    }
    return num.toString();
}

function getDayName(monthIndex, dayNumber, tinteYon) {
    let rem = (monthIndex * 2 + dayNumber + tinteYon) % 7;
    return daysOfWeek[rem];
}

function getPagumenDays(ameteAlem) {
    if (ameteAlem % 600 === 599) return 7;
    if (ameteAlem % 4 === 3) return 6;
    return 5;
}

function getLunarAge(ameteAlem) {
    let q228 = Math.floor(ameteAlem / 228);
    let r228 = ameteAlem % 228;
    let y1 = q228 * 7;

    let q19 = Math.floor(r228 / 19);
    let r19 = r228 % 19;
    let m1 = q19 * 7;
    let y2 = Math.floor(m1 / 12);
    let m2 = m1 % 12;

    let d1 = r19 * 11;
    let m3 = Math.floor(d1 / 30);
    let d2 = d1 % 30;

    let totalMonths = m2 + m3;
    let extraYears = Math.floor(totalMonths / 12);
    let finalMonths = totalMonths % 12;
    let finalYears = ameteAlem + y1 + y2 + extraYears;

    return `${finalYears} ዓመት ከ${finalMonths} ወር ከ${d2} ቀን`;
}

function calculateBahireHasab() {
    const ameteMihret = parseInt(document.getElementById("yearInput").value);
    if (isNaN(ameteMihret) || ameteMihret < 1) {
        alert("እባክዎ ትክክለኛ ዓመተ ምሕረት ያስገቡ!");
        return;
    }

    const ameteFida = 5500;
    const ameteAlem = ameteFida + ameteMihret;

    const evangelists = ["ቅዱስ ዮሐንስ", "ቅዱስ ማቴዎስ", "ቅዱስ ማርቆስ", "ቅዱስ ሉቃስ"];
    const evangelistRem = ameteAlem % 4;
    globalEvangelist = evangelists[evangelistRem];
    globalNextEvangelist = evangelists[(evangelistRem + 1) % 4];

    const meteneRabiet = Math.floor(ameteAlem / 4);
    const meskerem1Days = ["ሰኞ", "ማክሰኞ", "ረቡዕ", "ኀሙስ", "ዓርብ", "ቅዳሜ", "እሑድ"];
    const meskerem1Rem = (ameteAlem + meteneRabiet) % 7;
    const meskerem1Day = meskerem1Days[meskerem1Rem];

    const tinteYonMap = { "ረቡዕ": 1, "ኀሙስ": 2, "ዓርብ": 3, "ቅዳሜ": 4, "እሑድ": 5, "ሰኞ": 6, "ማክሰኞ": 7 };
    globalTinteYon = tinteYonMap[meskerem1Day];

    const medeb = ameteAlem % 19;
    const wenber = (medeb === 0) ? 18 : medeb - 1;
    const abektie = (11 * wenber) % 30;
    const metqie = (abektie === 0) ? 30 : (30 - abektie);
    globalAbektie = abektie;

    const bealeMetqieMonth = (metqie > 14) ? 1 : 2;
    const bealeMetqieDayName = getDayName(bealeMetqieMonth, metqie, globalTinteYon);
    const mebajaHamerRaw = metqie + dayTewsak[bealeMetqieDayName];
    
    let mebajaHamer = mebajaHamerRaw % 30;
    if (mebajaHamer === 0) mebajaHamer = 30;

    let neneweMonth = (bealeMetqieMonth === 2 || mebajaHamerRaw > 30) ? 6 : 5;
    const pagumenDays = getPagumenDays(ameteAlem);
    const lunarAge = getLunarAge(ameteAlem);

    document.getElementById("basicInfo").innerHTML = `
        <div class="card"><span>ዓመተ ዓለም (በፀሐይ)</span><strong>${ameteAlem} ዓመት</strong></div>
        <div class="card"><span>የዓለም ዕድሜ (በጨረቃ)</span><strong>${lunarAge}</strong></div>
        <div class="card"><span>ወንጌላዊ</span><strong>ዘመነ ${globalEvangelist}</strong></div>
        <div class="card"><span>መስከረም 1</span><strong>${meskerem1Day}</strong></div>
        <div class="card"><span>መደብ / ወንበር</span><strong>${medeb} / ${wenber}</strong></div>
        <div class="card"><span>አበቅቴ / መጥቅዕ</span><strong>${abektie} / ${metqie}</strong></div>
        <div class="card"><span>በዓለ መጥቅዕ</span><strong>${months[bealeMetqieMonth]} ${metqie} (${bealeMetqieDayName})</strong></div>
        <div class="card"><span>መባጃ ሐመር / ጳጕሜን</span><strong>${mebajaHamer} / ${pagumenDays} ቀን</strong></div>
    `;

    const feasts = [
        { name: "ጾመ ነነዌ", tewsak: 0, range: "ጥር 17 - የካቲት 21" },
        { name: "ዐቢይ ጾም", tewsak: 14, range: "የካቲት 1 - መጋቢት 5" },
        { name: "ደብረ ዘይት", tewsak: 11, range: "የካቲት 28 - ሚያዝያ 2" },
        { name: "ሆሳዕና", tewsak: 2, range: "መጋቢት 19 - ሚያዝያ 23" },
        { name: "ስቅለት", tewsak: 7, range: "መጋቢት 24 - ሚያዝያ 28" },
        { name: "ትንሣኤ", tewsak: 9, range: "መጋቢት 26 - ሚያዝያ 30" },
        { name: "ርክበ ካህናት", tewsak: 3, range: "ሚያዝያ 20 - ግንቦት 24" },
        { name: "ዕርገት", tewsak: 18, range: "ግንቦት 5 - ሰኔ 9" },
        { name: "ጰራቅሊጦስ", tewsak: 28, range: "ግንቦት 15 - ሰኔ 19" },
        { name: "ጾመ ሐዋርያት", tewsak: 29, range: "ግንቦት 16 - ሰኔ 20" },
        { name: "ጾመ ድኅነት", tewsak: 1, range: "ግንቦት 18 - ሰኔ 22" }
    ];

    let tableHTML = "";
    feasts.forEach(feast => {
        let totalDays = mebajaHamer + feast.tewsak;
        let monthOffset = Math.floor((totalDays - 1) / 30);
        let finalDay = ((totalDays - 1) % 30) + 1;
        let finalMonth = neneweMonth + monthOffset;
        let dayName = getDayName(finalMonth, finalDay, globalTinteYon);

        tableHTML += `
            <tr>
                <td><strong>${feast.name}</strong></td>
                <td>${feast.tewsak === 0 ? "-" : feast.tewsak}</td>
                <td>${months[finalMonth]} ${finalDay}</td>
                <td>${dayName}</td>
                <td style="font-size: 13px; color: #555;">${feast.range}</td>
            </tr>
        `;
    });

    document.getElementById("feastsTable").innerHTML = tableHTML;
    findSpecificDay();
}

function findSpecificDay() {
    const month = parseInt(document.getElementById("monthSelect").value);
    let day = parseInt(document.getElementById("dayInput").value);
    const year = parseInt(document.getElementById("yearInput").value);
    const ameteAlem = 5500 + year;
    const maxDay = (month === 13) ? getPagumenDays(ameteAlem) : 30;

    if (isNaN(day) || day < 1) day = 1;
    if (day > maxDay) {
        day = maxDay;
        document.getElementById("dayInput").value = maxDay;
    }

    const dayName = getDayName(month, day, globalTinteYon);
    const hitsets = Math.min(6, Math.ceil(month / 2));
    
    let serkeLelit = (globalAbektie + hitsets + day) % 30;
    if (serkeLelit === 0) serkeLelit = 30;
    
    let serkeWerih = (serkeLelit + 4) % 30;
    if (serkeWerih === 0) serkeWerih = 30;

    const dl = dayNightLength[month];
    const star = governingStars[month];

    document.getElementById("specificDayResult").innerHTML = `
        ${months[month]} ${day} ቀን ${year} ዓ.ም ፡- <u>ዕለተ ${dayName}</u> <br>
        <span class="sub-result">
            ሠርቀ መዓልት፡ <strong>${day}</strong> | 
            ሠርቀ ሌሊት፡ <strong>${serkeLelit}</strong> | 
            ሠርቀ ወርኅ (ጨረቃ)፡ <strong>${serkeWerih}</strong> <br>
            የወሩ መዓልት/ሌሊት፡ <strong>${dl.day} / ${dl.night}</strong> | 
            የወሩ ኮከብ፡ <strong>${star}</strong>
        </span>
    `;

    const nextMonthName = (month === 13) ? "መስከረም" : months[month + 1];
    document.getElementById("asrkotText").innerHTML = `
        «ሃሌ ሉያ በዘንዜከር ሐሳባተ ሕጉ ወትእዛዛቲሁ ለእግዚእነ ወአምላክነ ወመድኀኒነ ኢየሱስ ክርስቶስ እንዘ ሀሎነ በዘመነ <strong>${globalEvangelist}</strong> ወንጌላዊ ቡሩክ ያብጽሐነ እስከ ዘመነ <strong>${globalNextEvangelist}</strong> ፍሥሓ ዜናዊ፤ <strong>${toGeez(5500)}</strong> ኮነ ዓመተ ፍዳ፣ <strong>${toGeez(year)}</strong> ኮነ ዓመተ ምሕረት፣ <strong>${toGeez(ameteAlem)}</strong> ኮነ ዓመተ ዓለም፤ <strong>${toGeez(day)}</strong> ሠርቀ መዓልት፣ <strong>${toGeez(serkeLelit)}</strong> ሠርቀ ሌሊት፣ <strong>${toGeez(serkeWerih)}</strong> ሠርቀ ወርኅ፤ ዮም ሠረቀ ለነ ወርኀ <strong>${months[month]}</strong> ቡሩክ ያብጽሐነ እስከ ወርኀ <strong>${nextMonthName}</strong> በሰላመ እግዚአብሔር አሜን።»
    `;

    renderCalendarGrid(month, day, maxDay, year);
}

function renderCalendarGrid(month, selectedDay, maxDay, year) {
    document.getElementById("calendarTitle").innerText = `፫. የ${months[month]} ${year} ዓ.ም የቀን መቁጠሪያ`;
    
    const firstDayRem = (month * 2 + 1 + globalTinteYon) % 7;
    const startCol = (firstDayRem === 0) ? 6 : firstDayRem - 1;

    let html = "<tr>";
    for (let i = 0; i < startCol; i++) {
        html += "<td></td>";
    }

    let currentCol = startCol;
    for (let d = 1; d <= maxDay; d++) {
        let classes = [];
        if (currentCol === 0) classes.push("sunday");
        if (d === selectedDay) classes.push("selected-day");

        html += `<td class="${classes.join(" ")}" onclick="selectDateFromGrid(${d})" style="cursor:pointer;">
                    ${d} <br><span style="font-size:11px; color:#666;">(${toGeez(d)})</span>
                 </td>`;

        currentCol++;
        if (currentCol === 7 && d < maxDay) {
            html += "</tr><tr>";
            currentCol = 0;
        }
    }

    while (currentCol > 0 && currentCol < 7) {
        html += "<td></td>";
        currentCol++;
    }
    html += "</tr>";

    document.getElementById("calendarGrid").innerHTML = html;
}

function selectDateFromGrid(day) {
    document.getElementById("dayInput").value = day;
findSpecificDay();
}
window.onload = calculateBahireHasab;
