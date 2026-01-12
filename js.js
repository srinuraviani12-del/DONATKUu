function pesanSekarang() {
    alert("Silakan pilih donat favorit Anda 🍩");
}

function tambahKeranjang(namaDonat) {
    alert(namaDonat + " berhasil ditambahkan ke keranjang");
}

/* beranda */
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    document.getElementById(pageId).classList.add('active');
}

/*produk */
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => p.classList.remove('active'));

    document.getElementById(pageId).classList.add('active');
}

/* tambah */
let keranjang = [];
let totalHarga = 0;

function tambahKeranjang(nama, harga) {

    // masukkan produk ke array
    keranjang.push({
        nama: nama,
        harga: harga
    });

    totalHarga += harga;

    alert(
        "✅ " + nama + " ditambahkan\n\n" +
        "Isi Keranjang:\n" +
        keranjang.map((item, i) =>
            (i + 1) + ". " + item.nama + " - Rp " + item.harga
        ).join("\n") +
        "\n\nTotal: Rp " + totalHarga.toLocaleString()
    );
}

/* pesan sekarang */
function pesanSekarang() {
    showPage('produk');
}
