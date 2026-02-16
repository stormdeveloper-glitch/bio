// 3D Tilt Effect
const cards = document.querySelectorAll('.portal-card');
const hub = document.getElementById('hub');

document.addEventListener('mousemove', (e) => {
    if (!hub.classList.contains('active-view')) {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        hub.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    }
});

function openProfile(id) {
    const view = document.getElementById(`${id}-view`);
    hub.parentElement.style.opacity = '0';
    hub.parentElement.style.transform = 'scale(0.8) translateZ(-500px)';

    setTimeout(() => {
        hub.parentElement.style.display = 'none';
        view.style.display = 'block';
        setTimeout(() => {
            view.classList.add('view-active');
        }, 50);
    }, 500);
}

function closeProfile(id) {
    const view = document.getElementById(`${id}-view`);
    view.classList.remove('view-active');

    setTimeout(() => {
        view.style.display = 'none';
        hub.parentElement.style.display = 'flex';
        setTimeout(() => {
            hub.parentElement.style.opacity = '1';
            hub.parentElement.style.transform = 'scale(1) translateZ(0)';
        }, 50);
    }, 500);
}

// Touch support for 3D tilt (Accelerometer)
if (window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', (e) => {
        const tiltX = e.beta / 2; // -180 to 180
        const tiltY = e.gamma / 2; // -90 to 90
        hub.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });
}

// Ramadan Calendar Logic
const ramadanData = {
    dates: [
        "19-Fevral", "20-Fevral", "21-Fevral", "22-Fevral", "23-Fevral", "24-Fevral", "25-Fevral", "26-Fevral", "27-Fevral", "28-Fevral",
        "1-Mart", "2-Mart", "3-Mart", "4-Mart", "5-Mart", "6-Mart", "7-Mart", "8-Mart", "9-Mart", "10-Mart",
        "11-Mart", "12-Mart", "13-Mart", "14-Mart", "15-Mart", "16-Mart", "17-Mart", "18-Mart", "19-Mart", "20-Mart"
    ],
    tashkent: {
        saharlik: ["05:54", "05:52", "05:51", "05:49", "05:48", "05:46", "05:45", "05:43", "05:42", "05:40", "05:39", "05:37", "05:35", "05:34", "05:32", "05:30", "05:29", "05:27", "05:25", "05:24", "05:22", "05:20", "05:18", "05:17", "05:15", "05:13", "05:11", "05:10", "05:08", "05:06"],
        iftorlik: ["18:03", "18:04", "18:05", "18:07", "18:08", "18:09", "18:10", "18:12", "18:13", "18:14", "18:15", "18:16", "18:17", "18:19", "18:20", "18:21", "18:22", "18:23", "18:24", "18:25", "18:27", "18:28", "18:29", "18:30", "18:31", "18:32", "18:33", "18:34", "18:36", "18:37"]
    },
    offsets: {
        fergana: { s: -10, i: -8 },
        andijan: { s: -12, i: -10 },
        namangan: { s: -10, i: -8 },
        samarkand: { s: 9, i: 9 },
        bukhara: { s: 18, i: 18 },
        khiva: { s: 33, i: 33 },
        tashkent: { s: 0, i: 0 }
    }
};

function addMinutes(time, mins) {
    let [h, m] = time.split(':').map(Number);
    let date = new Date(2026, 1, 19, h, m);
    date.setMinutes(date.getMinutes() + mins);
    return date.getHours().toString().padStart(2, '0') + ":" + date.getMinutes().toString().padStart(2, '0');
}

function updateCalendar() {
    const city = document.getElementById('city-select').value;
    const body = document.getElementById('calendar-body');
    const note = document.getElementById('calendar-note');
    if (!city || !body || !note) return;

    const offset = ramadanData.offsets[city];
    body.innerHTML = '';

    ramadanData.dates.forEach((date, index) => {
        const sTime = addMinutes(ramadanData.tashkent.saharlik[index], offset.s);
        const iTime = addMinutes(ramadanData.tashkent.iftorlik[index], offset.i);

        const row = document.createElement('tr');
        if (index === 0 || index === 29) row.className = 'highlight-day';

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${date}</td>
            <td>${sTime}</td>
            <td>${iTime}</td>
        `;
        body.appendChild(row);
    });

    const cityNames = {
        tashkent: "Toshkent",
        fergana: "Farg'ona",
        samarkand: "Samarqand",
        andijan: "Andijon",
        namangan: "Namangan",
        bukhara: "Buxoro",
        khiva: "Xiva"
    };
    note.innerText = `${cityNames[city]} vaqti bilan (Rasmiy)`;
}

// Real-Time Clock Logic
function updateClock() {
    const clockElement = document.getElementById('digital-clock');
    if (!clockElement) return;

    const now = new Date();
    const options = {
        timeZone: 'Asia/Tashkent',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    };

    const timeString = new Intl.DateTimeFormat('uz-UZ', options).format(now);
    clockElement.innerText = timeString;
}

setInterval(updateClock, 1000);

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    updateClock();
    if (document.getElementById('calendar-body')) {
        updateCalendar();
    }
});

// Click ripple effect for links
document.querySelectorAll('.tap-item, .social-row a, .portal-card').forEach(link => {
    link.addEventListener('click', function (e) {
        let x = e.clientX - e.target.offsetLeft;
        let y = e.clientY - e.target.offsetTop;
        let ripples = document.createElement('span');
        ripples.style.left = x + 'px';
        ripples.style.top = y + 'px';
        ripples.classList.add('ripple');
        this.appendChild(ripples);
        setTimeout(() => { ripples.remove() }, 1000);
    });
});

// Member list toggle
function toggleMemberList() {
    const list = document.getElementById('member-list');
    if (!list) return;
    if (list.style.display === 'none' || list.style.display === '') {
        list.style.display = 'grid';
    } else {
        list.style.display = 'none';
    }
}
