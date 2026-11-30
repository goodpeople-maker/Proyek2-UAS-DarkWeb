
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
// Data reservasi dan utilitas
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

<<<<<<< HEAD
const accommodationImages = {
    "AKM-001": "AYANA Resort and Spa, BALI.jpg",
    "AKM-002": "grand mercure jkt.jpg",
    "AKM-003": "the ritz carlton bali.jpg",
    "AKM-004": "kempinski jkt.jpg",
    "AKM-005": "amanjiwo brbdr.jpg",
    "AKM-006": "plataran komodo.jpg",
    "AKM-007": "alila uluwatu.jpg",
    "AKM-008": "tugu malang.jpg"
};

function formatCurrency(value) {
    return "Rp " + Math.round(value).toLocaleString("id-ID");
}

function readStoredValue(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        console.error("Tidak dapat membaca data " + key + " dari penyimpanan browser.", error);
        return fallback;
    }
}

function writeStoredValue(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error("Tidak dapat menyimpan data " + key + " ke penyimpanan browser.", error);
        alert("Data tidak dapat disimpan di browser ini. Periksa pengaturan penyimpanan browser Anda.");
        return false;
    }
}

function generateBookingId(existingBookings) {
    const now = new Date();
    const datePart = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0")
    ].join("");
    let bookingId;

    do {
        bookingId = "RSV-" + datePart + "-" + Math.random().toString(36).slice(2, 7).toUpperCase();
    } while (existingBookings.some(function (booking) {
        return booking.bookingId === bookingId;
    }));

    return bookingId;
}

function formatDate(value) {
    if (!value) {
        return "Belum ditentukan";
    }

    const date = new Date(value + "T00:00:00");
    if (Number.isNaN(date.getTime())) {
        return value;
    }

    return new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(date);
}

function getBookings() {
    const storedBookings = readStoredValue("reservationHistory", []);
    if (!Array.isArray(storedBookings)) {
        console.error("Riwayat transaksi tersimpan bukan dalam format daftar.");
    }
    const bookings = Array.isArray(storedBookings) ? storedBookings : [];
    const latestReservation = readStoredValue("reservation", null);

    if (latestReservation && !latestReservation.bookingId) {
        latestReservation.bookingId = generateBookingId(bookings);
        writeStoredValue("reservation", latestReservation);
    }

    if (latestReservation && !bookings.some(function (booking) {
        return booking.bookingId === latestReservation.bookingId;
    })) {
        bookings.unshift(latestReservation);
    }

    return bookings;
}

function saveBookings(bookings, changedBooking) {
    if (!writeStoredValue("reservationHistory", bookings)) {
        return false;
    }

    const currentReservation = readStoredValue("reservation", null);
    if (currentReservation && currentReservation.bookingId === changedBooking.bookingId) {
        return writeStoredValue("reservation", changedBooking);
    }

    return true;
}

function changeBooking(bookingId, update) {
    const bookings = getBookings();
    const booking = bookings.find(function (item) {
        return item.bookingId === bookingId;
    });

    if (!booking) {
        alert("Transaksi tidak ditemukan. Muat ulang halaman dan coba kembali.");
        return false;
    }

    update(booking);
    if (!saveBookings(bookings, booking)) {
        return false;
    }

    renderProfileBookings();
    renderConfirmation(booking);
    return true;
}

function getBookingStatus(booking) {
    if (booking.bookingStatus === "cancelled") {
        return "cancelled";
    }
    if (booking.bookingStatus === "completed") {
        return "completed";
    }
    if (booking.bookingStatus === "confirmed" || booking.paymentStatus === "paid" || booking.paymentStatus === "pay-at-hotel") {
        return "confirmed";
    }
    return "pending";
}

function getBookingStatusLabel(status) {
    const labels = {
        pending: "Menunggu Pembayaran",
        confirmed: "Dikonfirmasi",
        completed: "Selesai",
        cancelled: "Dibatalkan"
    };
    return labels[status] || labels.pending;
}

function getPaymentMethodLabel(method) {
    const labels = {
        "kartu-kredit": "Kartu Kredit",
        "transfer-bank": "Transfer Bank",
        "e-wallet": "E-Wallet",
        "bayar-hotel": "Bayar di Hotel"
    };
    return labels[method] || method || "Belum dipilih";
}

function getPaymentStatusLabel(booking) {
    if (booking.refundStatus === "refunded" || booking.paymentStatus === "refunded") {
        return "Dana dikembalikan";
    }
    if (booking.refundStatus === "requested") {
        return "Refund sedang diproses";
    }
    if (booking.bookingStatus === "cancelled" && booking.paymentStatus === "paid") {
        return "Refund belum diajukan";
    }
    if (booking.paymentStatus === "paid") {
        return "Lunas";
    }
    if (booking.paymentStatus === "pay-at-hotel") {
        return "Bayar di hotel";
    }
    if (booking.paymentStatus === "cancelled") {
        return "Tidak ada pembayaran";
    }
    return "Menunggu pembayaran";
}

// =========================
// Pencarian dan filter akomodasi
// =========================

function initAccommodationFilters() {
    const listing = document.querySelector(".listing-results");
    if (!listing) {
        return;
    }

    const cards = Array.from(listing.querySelectorAll(".hotel-list-card"));
    const searchInput = document.getElementById("accommodation-search");
    const sortSelect = document.getElementById("listing-sort");
    const budgetSelect = document.getElementById("filter-budget");
    const count = document.getElementById("listingCount");
    const noResults = listing.querySelector(".no-results");
    const params = new URLSearchParams(window.location.search);
    const destination = params.get("destinasi") || "";

    if (searchInput && destination) {
        searchInput.value = destination;
    }

    cards.forEach(function (card, index) {
        card.dataset.originalOrder = String(index);
        card.querySelectorAll('a[href="reservation.html"]').forEach(function (link) {
            const location = card.querySelector(".hotel-card-location");
            const destinationName = location ? location.textContent.trim().replace(/^[^\s]+\s*/, "") : "";
            const bookingUrl = new URL("reservation.html", window.location.href);
            bookingUrl.searchParams.set("hotel", card.querySelector("h3").textContent.trim());
            bookingUrl.searchParams.set("accommodationId", card.dataset.id || "");
            bookingUrl.searchParams.set("rate", card.dataset.price || "0");
            bookingUrl.searchParams.set("location", destinationName);
            if (card.dataset.id === "AKM-001") {
                bookingUrl.searchParams.set("room", "deluxe");
            }
            link.href = bookingUrl.pathname.split("/").pop() + bookingUrl.search;
        });
    });

    function updateListing() {
        const query = searchInput ? searchInput.value.trim().toLocaleLowerCase("id-ID") : "";
        const selectedTypes = Array.from(document.querySelectorAll('input[name="type-filter"]:checked')).map(function (input) {
            return input.value;
        });
        const selectedAmenities = Array.from(document.querySelectorAll('input[name="amenity-filter"]:checked')).map(function (input) {
            return input.value;
        });
        const selectedStars = document.querySelector('input[name="star-filter"]:checked');
        const popularOnly = Boolean(document.getElementById("filter-popular") && document.getElementById("filter-popular").checked);
        const promoOnly = Boolean(document.getElementById("filter-promo") && document.getElementById("filter-promo").checked);
        const maxPrice = budgetSelect && budgetSelect.value ? Number(budgetSelect.value) : Infinity;
        let visibleCount = 0;

        cards.forEach(function (card) {
            const searchableText = card.textContent.toLocaleLowerCase("id-ID") + " " + (card.dataset.id || "").toLowerCase();
            const cardAmenities = (card.dataset.amenities || "").split(/\s+/);
            const starsMatch = !selectedStars || Number(card.dataset.stars) >= Number(selectedStars.value);
            const matches = (!query || searchableText.includes(query))
                && (!selectedTypes.length || selectedTypes.includes(card.dataset.type))
                && starsMatch
                && selectedAmenities.every(function (amenity) {
                    return cardAmenities.includes(amenity);
                })
                && (!popularOnly || card.dataset.popular === "true")
                && (!promoOnly || card.dataset.promo === "true")
                && Number(card.dataset.price) <= maxPrice;

            card.style.display = matches ? "grid" : "none";
            if (matches) {
                visibleCount += 1;
            }
        });

        const sortMode = sortSelect ? sortSelect.value : "recommended";
        const sortedCards = cards.slice().sort(function (left, right) {
            if (sortMode === "price-low") {
                return Number(left.dataset.price) - Number(right.dataset.price);
            }
            if (sortMode === "rating") {
                return Number(right.dataset.rating) - Number(left.dataset.rating);
            }
            if (sortMode === "popular") {
                return Number(right.dataset.popular === "true") - Number(left.dataset.popular === "true");
            }
            if (sortMode === "promo") {
                return Number(right.dataset.promo === "true") - Number(left.dataset.promo === "true");
            }
            return Number(left.dataset.originalOrder) - Number(right.dataset.originalOrder);
        });

        sortedCards.forEach(function (card) {
            listing.insertBefore(card, noResults);
        });

        if (count) {
            count.textContent = visibleCount + " akomodasi ditemukan";
        }
        if (noResults) {
            noResults.style.display = visibleCount ? "none" : "block";
        }
    }

    document.querySelectorAll('.filter-system input[type="checkbox"], .filter-system input[type="radio"]').forEach(function (input) {
        input.addEventListener("change", updateListing);
    });
    [searchInput, sortSelect, budgetSelect].forEach(function (control) {
        if (control) {
            control.addEventListener(control === searchInput ? "input" : "change", updateListing);
        }
    });
    updateListing();
}

// =========================
// Formulir reservasi
// =========================
=======
const themeStorageKey = "themePreference";
const themeToggleId = "theme-toggle";
>>>>>>> 8e45b3a7e65e1d220d4645fb9c76def128aca8a5

const form = document.getElementById("reservationForm");
const checkIn = document.getElementById("tanggal-checkin");
const checkOut = document.getElementById("tanggal-checkout");
const roomType = document.querySelectorAll("input[name='room-type']");
const roomCount = document.getElementById("jumlah-kamar");
const totalText = document.getElementById("grandTotal");
<<<<<<< HEAD
let currentAccommodation = {
    hotel: "Villa Ayana Bali",
    id: "AKM-001",
    location: "Jimbaran, Bali",
    image: "AYANA Resort and Spa, BALI.jpg"
};
=======

function formatCurrency(value) {
    return "Rp " + value.toLocaleString("id-ID");
}
>>>>>>> 8e45b3a7e65e1d220d4645fb9c76def128aca8a5

function getSelectedRoom() {
    const selected = document.querySelector("input[name='room-type']:checked");
    return selected ? selected.value : "pool-villa";
}

function hitungLamaMenginapFromDates(checkInDate, checkOutDate) {
    if (!checkInDate || !checkOutDate) {
        return 0;
    }
<<<<<<< HEAD

    const tgl1 = new Date(checkInDate + "T00:00:00");
    const tgl2 = new Date(checkOutDate + "T00:00:00");
    return Math.round((tgl2 - tgl1) / (1000 * 60 * 60 * 24));
}

function hitungTotal() {
    if (!totalText || !checkIn || !checkOut || !roomCount) {
        return 0;
    }

    const harga = roomPrices[getSelectedRoom()] || roomPrices["pool-villa"];
    const jumlah = parseInt(roomCount.value || "1", 10);
    const malam = hitungLamaMenginapFromDates(checkIn.value, checkOut.value);
    const summaryRoom = document.getElementById("orderSummaryRoom");
    const summaryDates = document.getElementById("orderSummaryDates");
    const summaryNights = document.getElementById("summaryNights");
    const summaryRoomCostLabel = document.getElementById("summaryRoomCostLabel");
    const summaryRoomCost = document.getElementById("summaryRoomCost");
    const summaryTax = document.getElementById("summaryTax");
    const summaryDiscount = document.getElementById("summaryDiscount");

    if (summaryRoom) {
        summaryRoom.textContent = roomLabels[getSelectedRoom()] || getSelectedRoom();
    }
    if (summaryDates) {
        summaryDates.textContent = checkIn.value && checkOut.value
            ? formatDate(checkIn.value) + " - " + formatDate(checkOut.value)
            : "Pilih tanggal menginap";
    }

    if (!checkIn.value || !checkOut.value || malam <= 0) {
        if (summaryNights) summaryNights.textContent = "0 Malam";
        if (summaryRoomCostLabel) summaryRoomCostLabel.textContent = "Harga kamar";
        if (summaryRoomCost) summaryRoomCost.textContent = "Rp 0";
        if (summaryTax) summaryTax.textContent = "Rp 0";
        if (summaryDiscount) summaryDiscount.textContent = "-Rp 0";
        totalText.textContent = checkIn.value && checkOut.value ? "Tanggal tidak valid" : "Rp 0";
        return 0;
    }

    const subtotal = harga * malam * jumlah;
    const pajak = subtotal * 0.11;
    const diskon = subtotal * 0.10;
    const total = subtotal + pajak - diskon;

    if (summaryNights) summaryNights.textContent = malam + " Malam";
    if (summaryRoomCostLabel) {
        summaryRoomCostLabel.textContent = "Harga kamar (" + malam + " malam x " + formatCurrency(harga) + " x " + jumlah + " kamar)";
    }
    if (summaryRoomCost) summaryRoomCost.textContent = formatCurrency(subtotal);
    if (summaryTax) summaryTax.textContent = formatCurrency(pajak);
    if (summaryDiscount) summaryDiscount.textContent = "-" + formatCurrency(diskon);
    totalText.textContent = formatCurrency(total);
    return total;
}

function initReservationForm() {
    if (!form) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const hotel = params.get("hotel");
    const accommodationId = params.get("accommodationId");
    const location = params.get("location");
    const rate = Number(params.get("rate"));
    const selectedRoomParam = params.get("room");

    if (hotel) {
        currentAccommodation.hotel = hotel;
    }
    if (accommodationId) {
        currentAccommodation.id = accommodationId;
    }
    if (location) {
        currentAccommodation.location = location;
    }
    if (accommodationImages[accommodationId]) {
        currentAccommodation.image = accommodationImages[accommodationId];
    }

    const hotelTitle = document.getElementById("reservationHotel");
    const hotelSummary = document.getElementById("reservationHotelSummary");
    const hotelBreadcrumb = document.getElementById("reservationHotelBreadcrumb");
    const orderHotelName = document.getElementById("orderHotelName");
    const orderHotelImage = document.getElementById("orderHotelImage");
    if (hotelTitle) {
        hotelTitle.textContent = currentAccommodation.hotel;
    }
    if (hotelSummary) {
        hotelSummary.textContent = currentAccommodation.hotel;
    }
    if (hotelBreadcrumb) {
        hotelBreadcrumb.textContent = currentAccommodation.hotel;
        hotelBreadcrumb.href = currentAccommodation.id === "AKM-001" ? "hotel-detail.html" : "hotels.html";
    }
    if (orderHotelName) {
        orderHotelName.textContent = currentAccommodation.hotel;
    }
    if (orderHotelImage) {
        orderHotelImage.src = currentAccommodation.image;
        orderHotelImage.alt = currentAccommodation.hotel;
    }

    if (accommodationId === "AKM-001" && selectedRoomParam && Object.prototype.hasOwnProperty.call(roomPrices, selectedRoomParam)) {
        const selectedRoomOption = document.querySelector('input[name="room-type"][value="' + selectedRoomParam + '"]');
        if (selectedRoomOption) {
            selectedRoomOption.checked = true;
        }
    }

    if (accommodationId && accommodationId !== "AKM-001" && Number.isFinite(rate) && rate > 0) {
        const standardRoom = document.querySelector('input[name="room-type"][value="pool-villa"]');
        if (standardRoom) {
            roomPrices["pool-villa"] = rate;
            roomLabels["pool-villa"] = "Kamar Standar";
            standardRoom.checked = true;
            document.querySelectorAll(".room-selector-option").forEach(function (option) {
                const radio = option.querySelector('input[name="room-type"]');
                option.style.display = radio === standardRoom ? "flex" : "none";
            });
            const roomTitle = standardRoom.closest(".room-selector-option").querySelector(".room-selector-info h4");
            const roomDescription = standardRoom.closest(".room-selector-option").querySelector(".room-selector-info p");
            const roomPrice = standardRoom.closest(".room-selector-option").querySelector(".room-selector-price");
            roomTitle.textContent = "Kamar Standar";
            roomDescription.textContent = "Harga mengikuti akomodasi yang dipilih";
            roomPrice.textContent = formatCurrency(rate) + " /malam";
        }
    }
    const rateSummary = document.getElementById("reservationRateSummary");
    if (rateSummary) {
        const selectedRate = roomPrices[getSelectedRoom()] || roomPrices["pool-villa"];
        rateSummary.textContent = (roomLabels[getSelectedRoom()] || getSelectedRoom()) + " - " + formatCurrency(selectedRate) + "/malam";
    }

    if (checkIn && params.get("checkin")) {
        checkIn.value = params.get("checkin");
    }
    if (checkOut && params.get("checkout")) {
        checkOut.value = params.get("checkout");
    }
    if (checkIn && checkOut) {
        checkOut.min = checkIn.value || "";
        checkIn.addEventListener("change", function () {
            checkOut.min = checkIn.value;
            if (checkOut.value && checkOut.value <= checkIn.value) {
                checkOut.value = "";
            }
            hitungTotal();
        });
    }

    if (checkOut) {
        checkOut.addEventListener("change", hitungTotal);
    }
    if (roomCount) {
        roomCount.addEventListener("change", hitungTotal);
    }
    roomType.forEach(function (radio) {
        radio.addEventListener("change", function () {
            if (rateSummary) {
                const selectedRate = roomPrices[getSelectedRoom()] || roomPrices["pool-villa"];
                rateSummary.textContent = (roomLabels[getSelectedRoom()] || getSelectedRoom()) + " - " + formatCurrency(selectedRate) + "/malam";
            }
            hitungTotal();
        });
    });
    hitungTotal();

    const guests = params.get("tamu");
    if (guests) {
        const roomSelection = guests.split("-");
        const adults = document.getElementById("tamu-dewasa");
        const rooms = document.getElementById("jumlah-kamar");
        if (adults && Array.from(adults.options).some(function (option) { return option.value === roomSelection[0]; })) {
            adults.value = roomSelection[0];
        }
        if (rooms && Array.from(rooms.options).some(function (option) { return option.value === roomSelection[1]; })) {
            rooms.value = roomSelection[1];
        }
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const firstName = document.getElementById("nama-depan").value.trim();
        const lastName = document.getElementById("nama-belakang").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("telepon").value.trim();

        if (!firstName || !lastName) {
            alert("Nama depan dan nama belakang wajib diisi.");
            return;
        }
        if (!email.includes("@")) {
            alert("Email tidak valid.");
            return;
        }
        if (phone.length < 10) {
            alert("Nomor telepon tidak valid.");
            return;
        }
        if (!checkIn.value || !checkOut.value) {
            alert("Tanggal menginap wajib diisi.");
            return;
        }
        if (new Date(checkOut.value + "T00:00:00") <= new Date(checkIn.value + "T00:00:00")) {
            alert("Tanggal check-out harus setelah tanggal check-in.");
            return;
        }

        const totalAmount = hitungTotal();
        if (!totalAmount) {
            alert("Total reservasi belum dapat dihitung. Periksa tanggal menginap Anda.");
            return;
        }

        const selectedRoom = getSelectedRoom();
        const nights = hitungLamaMenginapFromDates(checkIn.value, checkOut.value);
        const paymentInput = document.querySelector('input[name="metode-pembayaran"]:checked');
        const paymentMethod = paymentInput ? paymentInput.value : "kartu-kredit";
        const existingBookings = getBookings();
        const booking = {
            bookingId: generateBookingId(existingBookings),
            accommodationId: currentAccommodation.id,
            nama: firstName + " " + lastName,
            email: email,
            telepon: phone,
            hotel: currentAccommodation.hotel,
            location: currentAccommodation.location,
            room: roomLabels[selectedRoom] || selectedRoom,
            checkIn: checkIn.value,
            checkOut: checkOut.value,
            malam: nights,
            dewasa: document.getElementById("tamu-dewasa").value,
            anak: document.getElementById("jumlah-anak").value,
            kamar: roomCount.value,
            pricePerNight: roomPrices[selectedRoom],
            totalAmount: totalAmount,
            total: formatCurrency(totalAmount),
            paymentMethod: paymentMethod,
            paymentStatus: paymentMethod === "bayar-hotel" ? "pay-at-hotel" : "pending",
            bookingStatus: paymentMethod === "bayar-hotel" ? "confirmed" : "pending",
            refundStatus: "none",
            request: document.getElementById("permintaan-khusus").value.trim(),
            promo: document.getElementById("kode-promo").value.trim(),
            createdAt: new Date().toISOString()
        };

        existingBookings.unshift(booking);
        if (!writeStoredValue("reservationHistory", existingBookings) || !writeStoredValue("reservation", booking)) {
            return;
        }

        window.location.href = "confirmation.html";
    });
}

// =========================
// Konfirmasi, pembayaran, dan refund demo
// =========================

function renderConfirmation(booking) {
    if (!booking) {
        return;
    }

    const setText = function (id, value) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    };
    const bookingCode = document.getElementById("confirmationBookingCode");
    if (bookingCode) {
        bookingCode.textContent = booking.bookingId || "Belum tersedia";
    }

    setText("nama", booking.nama || "");
    setText("emailUser", booking.email || "");
    setText("teleponUser", booking.telepon || "");
    setText("hotel", booking.hotel || "Villa Ayana Bali");
    setText("checkIn", formatDate(booking.checkIn));
    setText("checkOut", formatDate(booking.checkOut));
    setText("jumlahKamar", (booking.kamar || "1") + " Kamar");
    setText("jumlahTamu", (booking.dewasa || "1") + " Dewasa, " + (booking.anak || "0") + " Anak");
    setText("tipeKamar", booking.room || "Pool Villa");
    setText("durasiMenginap", (booking.malam || 0) + " Malam");
    setText("totalBayar", booking.total || formatCurrency(Number(booking.totalAmount) || 0));
    setText("confirmationPaymentMethod", getPaymentMethodLabel(booking.paymentMethod));
    setText("confirmationPromo", booking.promo || "—");
    setText("confirmationRequest", booking.request || "—");

    const amount = Number(booking.totalAmount) || 0;
    const subtotal = Number(booking.pricePerNight) * Number(booking.malam) * Number(booking.kamar || 1);
    setText("confirmationSubtotal", formatCurrency(subtotal));
    setText("confirmationTax", formatCurrency(subtotal * 0.11));
    setText("confirmationDiscount", "-" + formatCurrency(subtotal * 0.10));

    const paymentStatus = document.getElementById("confirmationPaymentStatus");
    if (paymentStatus) {
        paymentStatus.textContent = getPaymentStatusLabel(booking);
        paymentStatus.className = "status " + (booking.paymentStatus === "paid" ? "status--confirmed" : "status--pending");
        if (booking.refundStatus === "requested") {
            paymentStatus.className = "status status--pending";
        }
        if (booking.refundStatus === "refunded") {
            paymentStatus.className = "status status--confirmed";
        }
    }
    setText("confirmationLocation", booking.location || "Lokasi sesuai akomodasi pilihan");
    const intro = document.getElementById("confirmationIntro");
    if (intro) {
        intro.textContent = booking.bookingStatus === "cancelled"
            ? "Reservasi ini telah dibatalkan."
            : booking.paymentStatus === "paid"
                ? "Pembayaran berhasil. Reservasi Anda telah dikonfirmasi."
                : booking.paymentStatus === "pay-at-hotel"
                    ? "Reservasi dikonfirmasi. Pembayaran dilakukan saat check-in."
                    : "Pemesanan Anda tersimpan. Selesaikan pembayaran untuk mengonfirmasi reservasi.";
    }

    const payButton = document.getElementById("payNowButton");
    if (payButton) {
        const payable = booking.paymentStatus === "pending" && booking.bookingStatus !== "cancelled";
        payButton.hidden = !payable;
        payButton.textContent = "Bayar " + (amount ? formatCurrency(amount) : "Sekarang");
    }
}

function initConfirmationActions() {
    const booking = readStoredValue("reservation", null);
    renderConfirmation(booking);
    const payButton = document.getElementById("payNowButton");

    if (payButton) {
        payButton.addEventListener("click", function () {
            if (!booking || !booking.bookingId) {
                alert("ID transaksi belum tersedia. Silakan buat reservasi terlebih dahulu.");
                return;
            }
            if (confirm("Simulasikan pembayaran berhasil? Tidak ada uang sungguhan yang akan diproses.")) {
                changeBooking(booking.bookingId, function (item) {
                    item.paymentStatus = "paid";
                    item.bookingStatus = "confirmed";
                    item.paidAt = new Date().toISOString();
                });
            }
        });
    }
}

// =========================
// Riwayat dan kontrol transaksi
// =========================

function createDetailRow(label, value, isTotal) {
    const row = document.createElement("div");
    row.className = "booking-detail-row" + (isTotal ? " booking-detail-row--total" : "");

    const name = document.createElement("span");
    name.className = "detail-label";
    name.textContent = label;
    const detail = document.createElement("span");
    detail.className = "detail-value";
    detail.textContent = value;
    row.append(name, detail);
    return row;
}

function createBookingAction(label, action, bookingId, className) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn " + className + " btn-sm";
    button.dataset.bookingAction = action;
    button.dataset.bookingId = bookingId;
    button.textContent = label;
    return button;
}

function createBookingCard(booking) {
    const status = getBookingStatus(booking);
    const card = document.createElement("article");
    card.className = "booking-detail-card status-" + status;
    card.dataset.status = status;

    const header = document.createElement("div");
    header.className = "booking-detail-card-header";
    const identification = document.createElement("div");
    identification.className = "booking-detail-card-id";
    const hotel = document.createElement("h4");
    hotel.textContent = booking.hotel || "Akomodasi";
    const code = document.createElement("span");
    code.className = "booking-code";
    code.textContent = booking.bookingId;
    identification.append(hotel, code);

    const badge = document.createElement("span");
    badge.className = "status status--" + status;
    badge.textContent = getBookingStatusLabel(status);
    header.append(identification, badge);
    card.appendChild(header);

    const body = document.createElement("div");
    body.className = "booking-detail-card-body";
    const info = document.createElement("div");
    info.className = "booking-detail-info";
    info.append(
        createDetailRow("ID Akomodasi:", booking.accommodationId || "—"),
        createDetailRow("Tipe Kamar:", booking.room || "—"),
        createDetailRow("Check-in:", formatDate(booking.checkIn)),
        createDetailRow("Check-out:", formatDate(booking.checkOut)),
        createDetailRow("Durasi:", (booking.malam || 0) + " Malam"),
        createDetailRow("Tamu:", (booking.dewasa || "1") + " Dewasa, " + (booking.anak || "0") + " Anak"),
        createDetailRow("Kamar:", (booking.kamar || "1") + " Kamar"),
        createDetailRow("Metode Bayar:", getPaymentMethodLabel(booking.paymentMethod)),
        createDetailRow("Status Bayar:", getPaymentStatusLabel(booking)),
        createDetailRow("Total:", booking.total || formatCurrency(Number(booking.totalAmount) || 0), true)
    );
    body.appendChild(info);
    card.appendChild(body);

    const actions = document.createElement("div");
    actions.className = "booking-detail-card-actions";
    const receipt = createBookingAction("Bukti Reservasi", "view", booking.bookingId, "btn-outline");
    actions.appendChild(receipt);

    if (booking.paymentStatus === "pending" && status !== "cancelled") {
        actions.appendChild(createBookingAction("Bayar Sekarang", "pay", booking.bookingId, "btn-primary"));
    }
    if (status !== "cancelled" && status !== "completed") {
        actions.appendChild(createBookingAction("Batalkan", "cancel", booking.bookingId, "btn-ghost"));
    }
    if (booking.bookingStatus === "cancelled" && booking.paymentStatus === "paid" && booking.refundStatus !== "requested" && booking.refundStatus !== "refunded") {
        actions.appendChild(createBookingAction("Ajukan Refund", "refund-request", booking.bookingId, "btn-primary"));
    }
    if (booking.refundStatus === "requested") {
        actions.appendChild(createBookingAction("Simulasikan Refund Selesai", "refund-complete", booking.bookingId, "btn-primary"));
    }
    card.appendChild(actions);
    return card;
}

function updateBookingFilters() {
    const search = document.getElementById("booking-search");
    const statusFilter = document.getElementById("booking-status-filter");
    const cards = Array.from(document.querySelectorAll("#booking-cards > .booking-detail-card"));
    let visibleCount = 0;

    cards.forEach(function (card) {
        const matchesText = !search || card.textContent.toLocaleLowerCase("id-ID").includes(search.value.trim().toLocaleLowerCase("id-ID"));
        const status = card.dataset.status || ["pending", "confirmed", "completed", "cancelled"].find(function (value) {
            return card.classList.contains("status-" + value);
        }) || "";
        const matchesStatus = !statusFilter || !statusFilter.value || status === statusFilter.value;
        card.style.display = matchesText && matchesStatus ? "" : "none";
        if (matchesText && matchesStatus) {
            visibleCount += 1;
        }
    });

    const emptyMessage = document.getElementById("bookingSearchEmpty");
    if (emptyMessage) {
        emptyMessage.hidden = visibleCount > 0;
    }
}

function updateBookingStats(cards) {
    const countClass = function (className) {
        return cards.filter(function (card) {
            return card.classList.contains(className);
        }).length;
    };
    const stats = {
        "stat-bookings": cards.length,
        "stat-confirmed": countClass("status-confirmed"),
        "stat-completed": countClass("status-completed"),
        "stat-cancelled": countClass("status-cancelled")
    };
    Object.keys(stats).forEach(function (id) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = String(stats[id]);
        }
    });
}

function renderProfileBookings() {
    const container = document.getElementById("booking-cards");
    if (!container) {
        return;
    }

    container.querySelectorAll(".booking-detail-card[data-status]").forEach(function (card) {
        card.remove();
    });
    const bookings = getBookings();
    bookings.forEach(function (booking) {
        container.appendChild(createBookingCard(booking));
    });

    let emptyMessage = document.getElementById("bookingSearchEmpty");
    if (!emptyMessage) {
        emptyMessage = document.createElement("p");
        emptyMessage.id = "bookingSearchEmpty";
        emptyMessage.className = "booking-search-empty";
        emptyMessage.textContent = "Transaksi tidak ditemukan. Coba kata kunci atau status lain.";
        container.appendChild(emptyMessage);
    }

    updateBookingStats(Array.from(container.querySelectorAll(".booking-detail-card")));
    updateBookingFilters();
}

function initProfileActions() {
    const container = document.getElementById("booking-cards");
    const search = document.getElementById("booking-search");
    const statusFilter = document.getElementById("booking-status-filter");

    if (search) {
        search.addEventListener("input", updateBookingFilters);
    }
    if (statusFilter) {
        statusFilter.addEventListener("change", updateBookingFilters);
    }
    if (!container) {
        return;
    }

    container.addEventListener("click", function (event) {
        const button = event.target.closest("[data-booking-action]");
        if (!button) {
            return;
        }

        const bookingId = button.dataset.bookingId;
        const action = button.dataset.bookingAction;
        if (action === "view") {
            const booking = getBookings().find(function (item) {
                return item.bookingId === bookingId;
            });
            if (booking && writeStoredValue("reservation", booking)) {
                window.location.href = "confirmation.html";
            }
            return;
        }
        if (action === "pay" && confirm("Simulasikan pembayaran berhasil? Tidak ada uang sungguhan yang akan diproses.")) {
            changeBooking(bookingId, function (booking) {
                booking.paymentStatus = "paid";
                booking.bookingStatus = "confirmed";
                booking.paidAt = new Date().toISOString();
            });
            return;
        }
        if (action === "cancel" && confirm("Batalkan reservasi ini? Jika sudah dibayar, ajukan refund dari riwayat setelah pembatalan.")) {
            changeBooking(bookingId, function (booking) {
                booking.bookingStatus = "cancelled";
                if (booking.paymentStatus !== "paid") {
                    booking.paymentStatus = "cancelled";
                }
            });
            return;
        }
        if (action === "refund-request" && confirm("Ajukan refund untuk transaksi ini? Proses ini hanya simulasi lokal.")) {
            changeBooking(bookingId, function (booking) {
                booking.refundStatus = "requested";
            });
            return;
        }
        if (action === "refund-complete" && confirm("Tandai refund sebagai selesai? Ini hanya simulasi lokal.")) {
            changeBooking(bookingId, function (booking) {
                booking.refundStatus = "refunded";
                booking.paymentStatus = "refunded";
            });
        }
    });
}

initAccommodationFilters();
initReservationForm();
initConfirmationActions();
renderProfileBookings();
initProfileActions();
=======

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
>>>>>>> 8e45b3a7e65e1d220d4645fb9c76def128aca8a5
