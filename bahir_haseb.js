const months = ["", "መስከረም", "ጥቅምት", "ኅዳር", "ታኅሣሥ", "ጥር", "የካቲት", "መጋቢት", "ሚያዝያ", "ግንቦት", "ሰኔ", "ሐምሌ", "ነሐሴ", "ጳጕሜን"];
const daysOfWeek = ["ቅዳሜ", "እሑድ", "ሰኞ", "ማክሰኞ", "ረቡዕ", "ኀሙስ", "ዓርብ"];
const dayTewsak = { "ቅዳሜ": 8, "እሑድ": 7, "ሰኞ": 6, "ማክሰኞ": 5, "ረቡዕ": 4, "ኀሙስ": 3, "ዓርብ": 2 };

function getDayName(monthIndex, dayNumber, tinteYon) {
    return daysOfWeek[(monthIndex * 2 + dayNumber + tinteYon) % 7];
}

function calculateBahireHasab() {
    const year = parseInt(document.getElementById("yearInput").value);
    if (isNaN(year) || year < 1) return;

    const ameteAlem = 5500 + year;
    const evangelists = ["ዘመነ ዮሐንስ", "ዘመነ ማቴዎስ", "ዘመነ ማርቆስ", "ዘመነ ሉቃስ"];
    const evangelist = evangelists[ameteAlem % 4];

    const meteneRabiet = Math.floor(ameteAlem / 4);
    const meskerem1Days = ["ሰኞ", "ማክሰኞ", "ረቡዕ", "ኀሙስ", "ዓርብ", "ቅዳሜ", "እሑድ"];
    const meskerem1Day = meskerem1Days[(ameteAlem + meteneRabiet) % 7];

    const tinteYonMap = { "ረቡዕ": 1, "ኀሙስ": 2, "ዓርብ": 3, "ቅዳሜ": 4, "እሑድ": 5, "ሰኞ": 6, "ማክሰኞ": 7 };
    const tinteYon = tinteYonMap[meskerem1Day];

    const medeb = ameteAlem % 19;
    const wenber = (medeb === 0) ? 18 : medeb - 1;
    const abektie = (11 * wenber) % 30;
    const metqie = (abektie === 0) ? 30 : (30 - abektie);

    const bealeMetqieMonth = (metqie > 14) ? 1 : 2;
    const bealeMetqieDayName = getDayName(bealeMetqieMonth, metqie, tinteYon);
    const mebajaHamerRaw = metqie + dayTewsak[bealeMetqieDayName];
    
    let mebajaHamer = mebajaHamerRaw % 30;
    if (mebajaHamer === 0) mebajaHamer = 30;

    let neneweMonth = (bealeMetqieMonth === 2 || mebajaHamerRaw > 30) ? 6 : 5;

    document.getElementById("newYearResult").innerHTML = 
        `የ${year} ዓ.ም አዲስ ዓመት (መስከረም 1) ፡- <u>ዕለተ ${meskerem1Day}</u> (${evangelist})`;

    document.getElementById("basicInfo").innerHTML = `
        <div class="card"><span>ዓመተ ዓለም</span><strong>${ameteAlem}</strong></div>
        <div class="card"><span>ወንበር</span><strong>${wenber}</strong></div>
        <div class="card"><span>አበቅቴ</span><strong>${abektie}</strong></div>
        <div class="card"><span>መጥቅዕ</span><strong>${metqie}</strong></div>
        <div class="card"><span>መባጃ ሐመር</span><strong>${mebajaHamer}</strong></div>
    `;

    const feasts = [
        { name: "ጾመ ነነዌ", tewsak: 0 },
        { name: "ዐቢይ ጾም", tewsak: 14 },
        { name: "ደብረ ዘይት", tewsak: 11 },
        { name: "ሆሳዕና", tewsak: 2 },
        { name: "ስቅለት", tewsak: 7 },
        { name: "ትንሣኤ", tewsak: 9 },
        { name: "ርክበ ካህናት", tewsak: 3 },
        { name: "ዕርገት", tewsak: 18 },
        { name: "ጰራቅሊጦስ", tewsak: 28 },
        { name: "ጾመ ሐዋርያት", tewsak: 29 },
        { name: "ጾመ ድኅነት", tewsak: 1 }
    ];

    let rows = "";
    feasts.forEach(f => {
        let total = mebajaHamer + f.tewsak;
        let mOffset = Math.floor((total - 1) / 30);
        let day = ((total - 1) % 30) + 1;
        let month = neneweMonth + mOffset;
        let dayName = getDayName(month, day, tinteYon);

        rows += `<tr>
            <td><strong>${f.name}</strong></td>
            <td>${months[month]} ${day}</td>
            <td>${dayName}</td>
        </tr>`;
    });

    document.getElementById("feastsTable").innerHTML = rows;
}

window.onload = calculateBahireHasab;
