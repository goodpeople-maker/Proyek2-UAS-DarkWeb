// =========================
// Harga kamar
// =========================

// ================= INTRO =================

window.addEventListener("load", function () {

    const intro = document.getElementById("intro");

    setTimeout(function () {

        intro.style.display = "none";

    }, 4500);

});

const roomPrices = {
    deluxe: 3500000,
    suite: 5200000,
    "pool-villa": 7800000,
    presidential: 15000000
};

const roomLabels = {
    deluxe: "Deluxe Room",
    suite: "Suite Premium",
    "pool-villa": "Pool Villa",
    presidential: "Presidential Suite"
};

const themeStorageKey = "themePreference";
const themeToggleId = "theme-toggle";

const form = document.getElementById("reservationForm");
const checkIn = document.getElementById("tanggal-checkin");
const checkOut = document.getElementById("tanggal-checkout");
const roomType = document.querySelectorAll("input[name='room-type']");
const roomCount = document.getElementById("jumlah-kamar");
const totalText = document.getElementById("grandTotal");

function formatCurrency(value) {
    return "Rp " + value.toLocaleString("id-ID");
}

function getSelectedRoom() {
    const selected = document.querySelector("input[name='room-type']:checked");
    return selected ? selected.value : "pool-villa";
}

function hitungLamaMenginapFromDates(checkInDate, checkOutDate) {
    if (!checkInDate || !checkOutDate) {
        return 0;
    }

    const tgl1 = new Date(checkInDate);
    const tgl2 = new Date(checkOutDate);
    return Math.round((tgl2 - tgl1) / (1000 * 60 * 60 * 24));
}

function hitungTotal() {
    if (!totalText || !checkIn || !checkOut || !roomCount) {
        return 0;
    }

    if (checkIn.value === "" || checkOut.value === "") {
        totalText.textContent = "Rp 0";
        return 0;
    }

    const room = getSelectedRoom();
    const harga = roomPrices[room] || roomPrices["pool-villa"];
    const malam = hitungLamaMenginapFromDates(checkIn.value, checkOut.value);

    if (malam <= 0) {
        totalText.textContent = "Tanggal tidak valid";
        return 0;
    }

    const jumlah = parseInt(roomCount.value || "1", 10);
    const subtotal = harga * malam * jumlah;
    const pajak = subtotal * 0.11;
    const diskon = subtotal * 0.10;
    const total = subtotal + pajak - diskon;

    totalText.textContent = formatCurrency(total);
    return total;
}

if (checkIn) {
    checkIn.addEventListener("change", hitungTotal);
}

if (checkOut) {
    checkOut.addEventListener("change", hitungTotal);
}

if (roomCount) {
    roomCount.addEventListener("change", hitungTotal);
}

roomType.forEach(function (r) {
    r.addEventListener("change", hitungTotal);
});

function saveReservationToFile(data) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "reservation.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
}

function updateThemeToggleUI(theme) {
    const toggle = document.getElementById(themeToggleId);
    if (!toggle) {
        return;
    }

    const isDark = theme === "dark";
    toggle.textContent = isDark ? "☀️" : "🌙";
    toggle.setAttribute("aria-label", isDark ? "Aktifkan tema terang" : "Aktifkan tema gelap");
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("title", isDark ? "Aktifkan tema terang" : "Aktifkan tema gelap");
    toggle.classList.toggle("active", isDark);
}

function setTheme(theme) {
    const normalizedTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = normalizedTheme;
    document.documentElement.style.colorScheme = normalizedTheme;
    localStorage.setItem(themeStorageKey, normalizedTheme);
    updateThemeToggleUI(normalizedTheme);
}

function getInitialTheme() {
    const saved = localStorage.getItem(themeStorageKey);
    if (saved === "dark" || saved === "light") {
        return saved;
    }

    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function toggleTheme() {
    const current = document.documentElement.dataset.theme || getInitialTheme();
    setTheme(current === "dark" ? "light" : "dark");
}

function createThemeToggleButton() {
    const headerActions = document.querySelector(".header-actions");
    if (!headerActions || document.getElementById(themeToggleId)) {
        return;
    }

    const button = document.createElement("button");
    button.id = themeToggleId;
    button.type = "button";
    button.className = "btn btn-icon btn-theme";
    button.setAttribute("aria-label", "Ganti tema gelap-terang");
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", toggleTheme);

    const current = document.documentElement.dataset.theme || getInitialTheme();
    button.textContent = current === "dark" ? "☀️" : "🌙";

    if (headerActions.firstChild) {
        headerActions.insertBefore(button, headerActions.firstChild);
    } else {
        headerActions.appendChild(button);
    }

    updateThemeToggleUI(current);
}

function initializeTheme() {
    setTheme(getInitialTheme());
    createThemeToggleButton();

    if (window.matchMedia) {
        const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleSystemThemeChange = function (event) {
            if (!localStorage.getItem(themeStorageKey)) {
                setTheme(event.matches ? "dark" : "light");
            }
        };

        if (colorSchemeQuery.addEventListener) {
            colorSchemeQuery.addEventListener("change", handleSystemThemeChange);
        } else if (colorSchemeQuery.addListener) {
            colorSchemeQuery.addListener(handleSystemThemeChange);
        }
    }
}

initializeTheme();

function saveConfirmedReservation(data) {
    const storageKey = "confirmedReservations";
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    const entry = Object.assign({}, data, {
        id: "CNF-" + Date.now(),
        status: "Dikonfirmasi",
        confirmedAt: new Date().toISOString()
    });
    saved.push(entry);
    localStorage.setItem(storageKey, JSON.stringify(saved));
    return entry;
}

function getConfirmedReservations() {
    return JSON.parse(localStorage.getItem("confirmedReservations") || "[]");
}

function formatDateTime(dateString) {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const nama = document.getElementById("nama-depan").value.trim();
        const belakang = document.getElementById("nama-belakang").value.trim();
        const email = document.getElementById("email").value.trim();
        const telepon = document.getElementById("telepon").value.trim();

        if (nama === "") {
            alert("Nama depan wajib diisi");
            return;
        }

        if (belakang === "") {
            alert("Nama belakang wajib diisi");
            return;
        }

        if (!email.includes("@")) {
            alert("Email tidak valid");
            return;
        }

        if (telepon.length < 10) {
            alert("Nomor telepon tidak valid");
            return;
        }

        if (checkIn && checkOut && (checkIn.value === "" || checkOut.value === "")) {
            alert("Tanggal menginap wajib diisi");
            return;
        }

        if (checkIn && checkOut && new Date(checkOut.value) <= new Date(checkIn.value)) {
            alert("Check Out harus setelah Check In");
            return;
        }

        const total = hitungTotal();
        const selectedRoom = getSelectedRoom();
        const data = {
            nama: nama + " " + belakang,
            email,
            telepon,
            negara: document.getElementById("negara").value,
            hotel: "Villa Ayana Bali",
            room: roomLabels[selectedRoom] || selectedRoom,
            checkIn: checkIn ? checkIn.value : "",
            checkOut: checkOut ? checkOut.value : "",
            malam: hitungLamaMenginapFromDates(checkIn ? checkIn.value : "", checkOut ? checkOut.value : ""),
            dewasa: document.getElementById("tamu-dewasa").value,
            anak: document.getElementById("jumlah-anak").value,
            kamar: document.getElementById("jumlah-kamar").value,
            metodePembayaran: document.querySelector("input[name='metode-pembayaran']:checked")?.value || "",
            permintaanKhusus: document.getElementById("permintaan-khusus").value.trim(),
            total: typeof total === "number" ? formatCurrency(total) : "Rp 0"
        };

        localStorage.setItem("reservation", JSON.stringify(data));
        saveConfirmedReservation(data);
        saveReservationToFile(data);

        alert("Reservasi berhasil! Data tersimpan ke file reservation.json");
        window.location.href = "confirmation.html";
    });
}

function renderAdminConfirmedReservations() {
    const listEl = document.getElementById("admin-reservations-list");
    const totalEl = document.getElementById("admin-total-reservations");
    const confirmedEl = document.getElementById("admin-confirmed-count");
    if (!listEl) return;

    const reservations = getConfirmedReservations();
    if (totalEl) totalEl.textContent = reservations.length;
    if (confirmedEl) confirmedEl.textContent = reservations.filter(r => r.status === "Dikonfirmasi").length;

    if (reservations.length === 0) {
        listEl.innerHTML = "<p class='empty-message'>Tidak ada reservasi terkonfirmasi.</p>";
        return;
    }

    const rows = reservations.map(function (reservation) {
        return "<article class='admin-reservation-card'>" +
            "<div class='admin-reservation-row'><strong>Kode:</strong> " + reservation.id + "</div>" +
            "<div class='admin-reservation-row'><strong>Nama:</strong> " + reservation.nama + "</div>" +
            "<div class='admin-reservation-row'><strong>Hotel:</strong> " + reservation.hotel + "</div>" +
            "<div class='admin-reservation-row'><strong>Tipe Kamar:</strong> " + reservation.room + "</div>" +
            "<div class='admin-reservation-row'><strong>Check-in:</strong> " + reservation.checkIn + "</div>" +
            "<div class='admin-reservation-row'><strong>Check-out:</strong> " + reservation.checkOut + "</div>" +
            "<div class='admin-reservation-row'><strong>Total:</strong> " + reservation.total + "</div>" +
            "<div class='admin-reservation-row'><strong>Status:</strong> " + reservation.status + "</div>" +
            "<div class='admin-reservation-row'><strong>Terkonfirmasi:</strong> " + formatDateTime(reservation.confirmedAt) + "</div>" +
            "</article>";
    });
    listEl.innerHTML = rows.join("");
}

function saveRoleLoginData(role, data) {
    const storageKey = "loginEntries";
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    if (!saved[role]) {
        saved[role] = [];
    }
    saved[role].push(Object.assign({}, data, { savedAt: new Date().toISOString() }));
    localStorage.setItem(storageKey, JSON.stringify(saved));
}

const roleLoginForms = document.querySelectorAll(".role-login-form");
roleLoginForms.forEach(function (form) {
    form.addEventListener("submit", function (e) {
        // allow native validation to run before handling storage
        if (!form.checkValidity()) {
            return;
        }

        e.preventDefault();
        const role = form.dataset.role || form.querySelector("input[name='role']")?.value || "unknown";
        const data = {
            role,
            fields: {}
        };

        Array.from(form.elements).forEach(function (element) {
            if (!element.name || element.type === "submit" || element.type === "button" || element.type === "checkbox") {
                return;
            }
            data.fields[element.name] = element.value;
        });

        const remember = form.querySelector("input[type='checkbox']");
        if (remember) {
            data.remember = remember.checked;
        }

        saveRoleLoginData(role, data);
        localStorage.setItem("lastLoginRole", role);
        localStorage.setItem("lastLoginData", JSON.stringify(data));

        alert("Data login untuk role \"" + role + "\" telah disimpan.");
        window.location.href = form.action;
    });
});

const reservation = JSON.parse(localStorage.getItem("reservation") || "null");

if (reservation) {
    const namaEl = document.getElementById("nama");
    const emailEl = document.getElementById("emailUser");
    const teleponEl = document.getElementById("teleponUser");
    const checkInEl = document.getElementById("checkIn");
    const checkOutEl = document.getElementById("checkOut");
    const jumlahKamarEl = document.getElementById("jumlahKamar");
    const jumlahTamuEl = document.getElementById("jumlahTamu");
    const tipeKamarEl = document.getElementById("tipeKamar");
    const totalBayarEl = document.getElementById("totalBayar");
    const hotelEl = document.getElementById("hotel");
    const durasiEl = document.getElementById("durasiMenginap");

    if (namaEl) namaEl.textContent = reservation.nama;
    if (emailEl) emailEl.textContent = reservation.email;
    if (teleponEl) teleponEl.textContent = reservation.telepon;
    if (hotelEl) hotelEl.textContent = reservation.hotel || "Villa Ayana Bali";
    if (checkInEl) checkInEl.textContent = reservation.checkIn;
    if (checkOutEl) checkOutEl.textContent = reservation.checkOut;
    if (jumlahKamarEl) jumlahKamarEl.textContent = reservation.kamar;
    if (jumlahTamuEl) jumlahTamuEl.textContent = reservation.dewasa + " Dewasa, " + reservation.anak + " Anak";
    if (tipeKamarEl) tipeKamarEl.textContent = reservation.room;
    if (durasiEl) {
        const malam = reservation.malam || hitungLamaMenginapFromDates(reservation.checkIn, reservation.checkOut);
        durasiEl.textContent = malam + " Malam";
    }
    if (totalBayarEl) totalBayarEl.textContent = reservation.total;
}

renderAdminConfirmedReservations();
// ================= HERO AUTO SLIDER =================

document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".slide");

    if(slides.length === 0) return;

    let current = 0;

    function changeSlide(){

        slides[current].classList.remove("active");
        slides[current].classList.add("prev");

        current++;

        if(current >= slides.length){

            current = 0;

        }

        slides.forEach((slide,index)=>{

            if(index !== current){

                slide.classList.remove("prev");

            }

        });

        slides[current].classList.add("active");

    }

    setInterval(changeSlide,2000);

});

