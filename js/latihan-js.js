
const kategori = document.getElementById("kategori");
const pilihan = document.getElementById("pilihan");

const daftarPilihan = {
    Komputer: ["Laptop", "Komputer Desktop", "Server"],
    Desain: ["UI/UX Design", "Graphic Design", "Animation"]
};

kategori.addEventListener("change", function() {
    pilihan.innerHTML = "";

    if (kategori.value === "") {
        pilihan.innerHTML = '<option value="">Pilih kategori terlebih dahulu</option>';
        pilihan.disabled = true;
        return;
    }

    pilihan.disabled = false;
    pilihan.innerHTML = '<option value="">Pilih Subkategori</option>';

    daftarPilihan[kategori.value].forEach(function(item) {
        const option = document.createElement("option");
        option.value = item;
        option.textContent = item;
        pilihan.appendChild(option);
    });
});

document.getElementById("formLatihan").addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("namaLatihan").value.trim();
    const alamat = document.getElementById("alamat").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const kursus = document.getElementById("kursus").value;
    const college = document.getElementById("college").value.trim();
    const agreement = document.getElementById("agreement").checked;

    if (!nama || !alamat || !email || !password || !kursus || !college) {
        alert("Semua kolom wajib diisi!");
        return;
    }

    if (password.length < 6) {
        alert("Password minimal 6 karakter!");
        return;
    }

    if (!agreement) {
        alert("Anda harus menyetujui persyaratan!");
        return;
    }

    document.getElementById("hasilLatihan").innerHTML = `
        <h3>Form Berhasil Dikirim!</h3>
        <p><strong>Name:</strong> ${nama}</p>
        <p><strong>Address:</strong> ${alamat}</p>
        <p><strong>E-mail:</strong> ${email}</p>
        <p><strong>Course:</strong> ${kursus}</p>
        <p><strong>College:</strong> ${college}</p>
        <p><strong>Kategori:</strong> ${kategori.value || "-"}</p>
        <p><strong>Subkategori:</strong> ${pilihan.value || "-"}</p>
    `;
});

document.getElementById("formLatihan").addEventListener("reset", function() {
    document.getElementById("hasilLatihan").innerHTML = "";

    pilihan.disabled = true;
    pilihan.innerHTML = '<option value="">Pilih kategori terlebih dahulu</option>';
});
