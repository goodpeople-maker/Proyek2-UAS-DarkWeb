
/* INTRO SLIDER */

const introSlides=document.querySelectorAll(".intro-slide");
let introIndex=0;
setInterval(()=>{
introSlides[introIndex].classList.remove("active");
introIndex++;
if(introIndex>=introSlides.length){
introIndex=0;
}
introSlides[introIndex].classList.add("active");
},3000);
/* HILANGKAN INTRO */
window.addEventListener("load",()=>{
setTimeout(()=>{
document.getElementById("intro").style.opacity="0";
document.getElementById("intro").style.transition="1s";
setTimeout(()=>{
document.getElementById("intro").style.display="none";
},1000);
},5000);
// =========================
// Harga kamar
// =========================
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

function updateOrderSummary() {
    if (!document.getElementById("summaryHotel")) return;
    const hotel = localStorage.getItem("selectedHotel") || "Villa Ayana Bali";
    const room = getSelectedRoom();
    const roomName = roomLabels[room];
    const harga = roomPrices[room]
    const malam = hitungLamaMenginapFromDates(
        checkIn.value,
        checkOut.value
    );
    const kamar = parseInt(roomCount.value || 1);
    const subtotal = harga * malam * kamar;
    const pajak = subtotal * 0.11;
    const diskon = subtotal * 0.10;
    const total = subtotal + pajak - diskon;

    document.getElementById("summaryHotel").textContent = hotel;

    document.getElementById("summaryRoom").textContent = roomName;

    document.getElementById("summaryDate").textContent =
        checkIn.value + " - " + checkOut.value;

    document.getElementById("summaryNight").textContent =
        malam + " Malam";

    document.getElementById("summaryPriceText").textContent =
        `Harga Kamar (${malam} malam × ${kamar} kamar × ${formatCurrency(harga)})`;

    document.getElementById("summaryPrice").textContent =
        formatCurrency(subtotal);

    document.getElementById("summaryTax").textContent =
        formatCurrency(pajak);

    document.getElementById("summaryDiscount").textContent =
        "- " + formatCurrency(diskon);

    document.getElementById("grandTotal").textContent =
        formatCurrency(total);}
if (checkIn) {
    checkIn.addEventListener("change", hitungTotal);}
if (checkIn) {
    checkIn.addEventListener("change", updateOrderSummary);}
if (checkOut) {
    checkOut.addEventListener("change", updateOrderSummary);}
if (roomCount) {
    roomCount.addEventListener("change", updateOrderSummary);}
roomType.forEach(function(r){
    r.addEventListener("change", updateOrderSummary);});

updateOrderSummary();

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
        const hotelTerpilih =
            localStorage.getItem("selectedHotel") || "Villa Ayana Bali";
        const selectedRoom = getSelectedRoom();
        const harga = roomPrices[selectedRoom];
        const malam = hitungLamaMenginapFromDates(checkIn.value, checkOut.value);
        const jumlahKamar = parseInt(document.getElementById("jumlah-kamar").value);

        const subtotal = harga * malam * jumlahKamar;
        const pajak = subtotal * 0.11;
        const diskon = subtotal * 0.10;
        const totalBayar = subtotal + pajak - diskon;

        const data = {
            nama: nama + " " + belakang,
            email,
            telepon,

            hotel: hotelTerpilih,

            room: roomLabels[selectedRoom],

            checkIn: checkIn.value,
            checkOut: checkOut.value,

            malam: malam,

            kamar: jumlahKamar,

            dewasa: document.getElementById("tamu-dewasa").value,
            anak: document.getElementById("jumlah-anak").value,

            hargaPerMalam: harga,
            subtotal: subtotal,
            pajak: pajak,
            diskon: diskon,
            total: totalBayar,

            metodePembayaran:
                document.querySelector("input[name='metode-pembayaran']:checked")?.value,

            permintaanKhusus:
                document.getElementById("permintaan-khusus").value
        };

        localStorage.setItem("reservation", JSON.stringify(data));
        saveConfirmedReservation(data);
        alert("Reservasi berhasil!");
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
            "<div class='admin-reservation-card-header'>" +
            "<div><strong>" + reservation.id + "</strong></div>" +
            "<button type='button' class='btn btn-outline btn-sm btn-delete' data-id='" + reservation.id + "'>Hapus</button>" +
            "</div>" +
            "<div class='admin-reservation-row'><span><strong>Nama:</strong></span><span>" + reservation.nama + "</span></div>" +
            "<div class='admin-reservation-row'><span><strong>Hotel:</strong></span><span>" + reservation.hotel + "</span></div>" +
            "<div class='admin-reservation-row'><span><strong>Tipe Kamar:</strong></span><span>" + reservation.room + "</span></div>" +
            "<div class='admin-reservation-row'><span><strong>Check-in:</strong></span><span>" + reservation.checkIn + "</span></div>" +
            "<div class='admin-reservation-row'><span><strong>Check-out:</strong></span><span>" + reservation.checkOut + "</span></div>" +
            "<div class='admin-reservation-row'><span><strong>Total:</strong></span><span>" + formatCurrency(reservation.total) + "</span></div>" +
            "<div class='admin-reservation-row'><span><strong>Status:</strong></span><span>" + reservation.status + "</span></div>" +
            "<div class='admin-reservation-row'><span><strong>Terkonfirmasi:</strong></span><span>" + formatDateTime(reservation.confirmedAt) + "</span></div>" +
            "</article>";
    });
    listEl.innerHTML = rows.join("");
}

function deleteConfirmedReservation(id) {
    const storageKey = "confirmedReservations";
    const updated = getConfirmedReservations().filter(function (reservation) {
        return reservation.id !== id;
    });
    localStorage.setItem(storageKey, JSON.stringify(updated));
    renderAdminConfirmedReservations();
}

function handleAdminActionClick(event) {
    const button = event.target.closest(".btn-delete");
    if (!button) return;

    const id = button.dataset.id;
    if (!id) return;

    if (confirm("Yakin ingin menghapus reservasi ini?")) {
        deleteConfirmedReservation(id);
    }
}

function initializeAdminAddForm() {
    const form = document.getElementById("adminAddReservationForm");
    const toggle = document.getElementById("admin-add-toggle");
    const container = document.getElementById("admin-add-form-container");
    const listEl = document.getElementById("admin-reservations-list");

    if (toggle && container) {
        toggle.addEventListener("click", function () {
            container.classList.toggle("hidden");
            toggle.textContent = container.classList.contains("hidden") ? "Tambah Data Reservasi" : "Tutup Form";
        });
    }

    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = {
            nama: document.getElementById("nama-depan-admin").value.trim() + " " + document.getElementById("nama-belakang-admin").value.trim(),
            email: document.getElementById("email-admin").value.trim(),
            telepon: document.getElementById("telepon-admin").value.trim(),
            hotel: document.getElementById("hotel-admin").value.trim() || "Villa Ayana Bali",
            room: roomLabels[document.getElementById("room-type-admin").value] || "Pool Villa",
            checkIn: document.getElementById("checkin-admin").value,
            checkOut: document.getElementById("checkout-admin").value,
            malam: hitungLamaMenginapFromDates(document.getElementById("checkin-admin").value, document.getElementById("checkout-admin").value),
            kamar: parseInt(document.getElementById("jumlah-kamar-admin").value, 10) || 1,
            dewasa: document.getElementById("dewasa-admin").value,
            anak: document.getElementById("anak-admin").value,
            hargaPerMalam: roomPrices[document.getElementById("room-type-admin").value] || roomPrices["pool-villa"],
            subtotal: 0,
            pajak: 0,
            diskon: 0,
            total: 0,
            metodePembayaran: document.getElementById("pembayaran-admin").value,
            permintaanKhusus: document.getElementById("permintaan-khusus-admin").value,
            status: "Dikonfirmasi"
        };

        if (!formData.nama.trim() || !formData.email || !formData.telepon || !formData.checkIn || !formData.checkOut) {
            alert("Lengkapi semua data penting terlebih dahulu.");
            return;
        }

        if (new Date(formData.checkOut) <= new Date(formData.checkIn)) {
            alert("Check Out harus setelah Check In.");
            return;
        }

        formData.subtotal = formData.hargaPerMalam * formData.malam * formData.kamar;
        formData.pajak = formData.subtotal * 0.11;
        formData.diskon = formData.subtotal * 0.10;
        formData.total = formData.subtotal + formData.pajak - formData.diskon;

        saveConfirmedReservation(formData);
        renderAdminConfirmedReservations();
        form.reset();
        container.classList.add("hidden");
        if (toggle) {
            toggle.textContent = "Tambah Data Reservasi";
        }

        if (listEl) {
            listEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });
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
    if (totalBayarEl)
        totalBayarEl.textContent =
            formatCurrency(reservation.total);
}

const hargaKamarEl = document.getElementById("hargaKamar");
const pajakEl = document.getElementById("pajak");
const diskonEl = document.getElementById("diskon");

if (hargaKamarEl) {
    hargaKamarEl.innerHTML =
        formatCurrency(reservation.subtotal) +
        "<br><small>(" +
        reservation.malam +
        " malam × " +
        formatCurrency(reservation.hargaPerMalam) +
        ")</small>";
}

if (pajakEl) {
    pajakEl.textContent =
        formatCurrency(reservation.pajak);
}

if (diskonEl) {
    diskonEl.textContent =
        "- " + formatCurrency(reservation.diskon);
}

renderAdminConfirmedReservations();
initializeAdminAddForm();
document.addEventListener("click", handleAdminActionClick);

const checkinInput = document.getElementById("checkin-admin");
const checkoutInput = document.getElementById("checkout-admin");

if (checkinInput && checkoutInput) {
    checkinInput.addEventListener("change", function () {
        checkoutInput.min = this.value;
    });
}
document.addEventListener("DOMContentLoaded", () => {

    const slides = document.querySelectorAll(".hero-slider .slide");

    let current = 0;

    slides[current].classList.add("active");

    setInterval(() => {

        const next = (current + 1) % slides.length;

        slides[current].classList.add("prev");
        slides[next].classList.add("active");

        setTimeout(() => {
            slides[current].classList.remove("active");
            slides[current].classList.remove("prev");
            current = next;
        },1000);

    },4000);

});