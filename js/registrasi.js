
const formRegistrasi = document.getElementById("formRegistrasi");

formRegistrasi.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const nim = document.getElementById("nim").value.trim();
    const mataKuliah = document.getElementById("mataKuliah").value;
    const dosen = document.getElementById("dosen").value.trim();

    if (!nama || !nim || !mataKuliah || !dosen) {
        alert("Semua kolom harus diisi!");
        return;
    }

    if (!/^\d+$/.test(nim)) {
        alert("NIM harus berupa angka!");
        return;
    }

    document.getElementById("hasilRegistrasi").innerHTML = `
        <h3>Registrasi Berhasil!</h3>
        <p><strong>Nama:</strong> ${nama}</p>
        <p><strong>NIM:</strong> ${nim}</p>
        <p><strong>Mata Kuliah:</strong> ${mataKuliah}</p>
        <p><strong>Dosen:</strong> ${dosen}</p>
    `;
});

formRegistrasi.addEventListener("reset", function() {
    document.getElementById("hasilRegistrasi").innerHTML = "";
});
