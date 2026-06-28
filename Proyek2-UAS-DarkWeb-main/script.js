// =========================
// Harga kamar
// =========================

const roomPrices = {
    "deluxe": 3500000,
    "suite": 5200000,
    "pool-villa": 7800000,
    "presidential": 15000000
};

const form = document.getElementById("reservationForm");

if (form) {
    form.addEventListener("submit", function(e){
        e.preventDefault();
    });

}

const checkIn = document.getElementById("tanggal-checkin");
const checkOut = document.getElementById("tanggal-checkout");
const roomType = document.querySelectorAll("input[name='room-type']");
const roomCount = document.getElementById("jumlah-kamar");

const totalText = document.getElementById("grandTotal");

function hitungTotal(){

    if(checkIn.value=="" || checkOut.value==""){

        totalText.innerHTML="Rp 0";
        return;

    }

    let room="pool-villa";

    roomType.forEach(function(r){

        if(r.checked){

            room=r.value;

        }

    });

    const harga=roomPrices[room];

    const tgl1=new Date(checkIn.value);

    const tgl2=new Date(checkOut.value);

    const malam=(tgl2-tgl1)/(1000*60*60*24);

    if(malam<=0){

        totalText.innerHTML="Tanggal tidak valid";

        return;

    }

    const jumlah=parseInt(roomCount.value);

    const subtotal=harga*malam*jumlah;

    const pajak=subtotal*0.11;

    const diskon=subtotal*0.10;

    const total=subtotal+pajak-diskon;

    totalText.innerHTML=
    "Rp "+total.toLocaleString("id-ID");

}

checkIn.addEventListener("change",hitungTotal);

checkOut.addEventListener("change",hitungTotal);

roomCount.addEventListener("change",hitungTotal);

roomType.forEach(function(r){

r.addEventListener("change",hitungTotal);

});

// =========================
// Submit Form
// =========================

form.addEventListener("submit",function(e){

e.preventDefault();

const nama=document.getElementById("nama-depan").value.trim();

const belakang=document.getElementById("nama-belakang").value.trim();

const email=document.getElementById("email").value.trim();

const telepon=document.getElementById("telepon").value.trim();

if(nama==""){

alert("Nama depan wajib diisi");

return;

}

if(belakang==""){

alert("Nama belakang wajib diisi");

return;

}

if(!email.includes("@")){

alert("Email tidak valid");

return;

}

if(telepon.length<10){

alert("Nomor telepon tidak valid");

return;

}

if(checkIn.value==""||checkOut.value==""){

alert("Tanggal menginap wajib diisi");

return;

}

if(new Date(checkOut.value)<=new Date(checkIn.value)){

alert("Check Out harus setelah Check In");

return;

}

const data={

nama:nama+" "+belakang,

email,

telepon,

checkIn:checkIn.value,

checkOut:checkOut.value,

dewasa:document.getElementById("tamu-dewasa").value,

anak:document.getElementById("jumlah-anak").value,

kamar:document.getElementById("jumlah-kamar").value

};

localStorage.setItem("reservation",JSON.stringify(data));

alert("Reservasi berhasil!");

window.location.href="confirmation.html";

});

const data = JSON.parse(localStorage.getItem("reservation"));

if (data) {

    document.getElementById("nama").innerText = data.nama;

    document.getElementById("emailUser").innerText = data.email;

    document.getElementById("teleponUser").innerText = data.telepon;

}

const reservation = JSON.parse(localStorage.getItem("reservation"));

if (reservation) {

    document.getElementById("nama").textContent = reservation.nama;
    document.getElementById("emailUser").textContent = reservation.email;
    document.getElementById("teleponUser").textContent = reservation.telepon;

    document.getElementById("checkIn").textContent = reservation.checkIn;
    document.getElementById("checkOut").textContent = reservation.checkOut;

    document.getElementById("jumlahKamar").textContent = reservation.kamar;

    document.getElementById("jumlahTamu").textContent =
        reservation.dewasa + " Dewasa, " +
        reservation.anak + " Anak";

    document.getElementById("tipeKamar").textContent = reservation.room;
    document.getElementById("totalBayar").textContent = reservation.total;
}

