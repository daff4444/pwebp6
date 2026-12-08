
const API = "https://api-wilayah-indo.pages.dev/api";

const provinsi = document.getElementById("provinsi");
const kabupaten = document.getElementById("kabupaten");
const kecamatan = document.getElementById("kecamatan");
const hasil = document.getElementById("hasilKodepos");
const status = document.getElementById("statusKodepos");

async function ambilData(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Gagal mengambil data wilayah.");
    }

    return response.json();
}

function isiDropdown(element, data, teksAwal) {
    element.innerHTML = `<option value="">${teksAwal}</option>`;

    data.forEach(function(item) {
        const option = document.createElement("option");
        option.value = item.kode;
        option.textContent = item.nama;
        element.appendChild(option);
    });

    element.disabled = false;
}

async function muatProvinsi() {
    try {
        status.textContent = "Memuat daftar provinsi...";

        const data = await ambilData(`${API}/provinsi`);
        isiDropdown(provinsi, data, "Pilih Provinsi");

        status.textContent = "";
    } catch (error) {
        status.textContent = "Data provinsi gagal dimuat. Silakan coba lagi.";
    }
}

provinsi.addEventListener("change", async function() {
    kabupaten.disabled = true;
    kecamatan.disabled = true;
    kabupaten.innerHTML = '<option value="">Pilih Kabupaten / Kota</option>';
    kecamatan.innerHTML = '<option value="">Pilih Kecamatan</option>';
    hasil.innerHTML = "";

    if (!provinsi.value) return;

    try {
        status.textContent = "Memuat kabupaten/kota...";

        const data = await ambilData(
            `${API}/kabupaten?provinsi=${provinsi.value}`
        );

        isiDropdown(kabupaten, data, "Pilih Kabupaten / Kota");
        status.textContent = "";
    } catch (error) {
        status.textContent = "Gagal memuat kabupaten/kota.";
    }
});

kabupaten.addEventListener("change", async function() {
    kecamatan.disabled = true;
    kecamatan.innerHTML = '<option value="">Pilih Kecamatan</option>';
    hasil.innerHTML = "";

    if (!kabupaten.value) return;

    try {
        status.textContent = "Memuat kecamatan...";

        const data = await ambilData(
            `${API}/kecamatan?kabupaten=${kabupaten.value}`
        );

        isiDropdown(kecamatan, data, "Pilih Kecamatan");
        status.textContent = "";
    } catch (error) {
        status.textContent = "Gagal memuat kecamatan.";
    }
});

document.getElementById("formKodepos").addEventListener("submit", async function(event) {
    event.preventDefault();

    if (!provinsi.value || !kabupaten.value || !kecamatan.value) {
        alert("Silakan pilih semua wilayah!");
        return;
    }

    try {
        status.textContent = "Mencari kode pos...";
        hasil.innerHTML = "";

        const data = await ambilData(
            `${API}/desa?kecamatan=${kecamatan.value}`
        );

        if (!data.length) {
            hasil.innerHTML = "<p>Data kode pos tidak ditemukan.</p>";
            status.textContent = "";
            return;
        }

        hasil.innerHTML = `
            <h3>Hasil Pencarian</h3>
            <p><strong>Provinsi:</strong> ${data[0].nama_provinsi}</p>
            <p><strong>Kabupaten/Kota:</strong> ${data[0].nama_kabupaten}</p>
            <p><strong>Kecamatan:</strong> ${data[0].nama_kecamatan}</p>
            <h4>Daftar Desa / Kelurahan</h4>
            ${data.map(item => `
                <div class="hasil-item">
                    <p><strong>${item.nama}</strong></p>
                    <p>Kode Pos: ${item.kodepos || "Tidak tersedia"}</p>
                </div>
            `).join("")}
        `;

        status.textContent = "";
    } catch (error) {
        status.textContent = "Gagal mencari kode pos. Silakan coba lagi.";
    }
});

muatProvinsi();
