document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let nama = document.getElementById("nama").value;
    let hp = document.getElementById("hp").value;
    let layanan = document.getElementById("layanan").value;
    let tanggal = document.getElementById("tanggal").value;
    let jam = document.getElementById("jam").value;

    let hasil = document.getElementById("hasil");
    hasil.style.display = "block";
    hasil.innerHTML = `
        <strong>Booking Berhasil!</strong><br>
        Nama: ${nama}<br>
        No HP: ${hp}<br>
        Layanan: ${layanan}<br>
        Tanggal: ${tanggal}<br>
        Jam: ${jam}
    `;

    document.getElementById("bookingForm").reset();
});
