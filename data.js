const KATEGORI_PAKAIAN = [
  { id: "Semua", label: "Semua Produk", icon: "🛍️" },
  { id: "Jaket", label: "Jaket", icon: "🧥" },
  { id: "Kaos", label: "Kaos", icon: "👕" },
  { id: "Kemeja", label: "Kemeja", icon: "👔" },
  { id: "Rok", label: "Rok", icon: "👗" },
  { id: "Sweater", label: "Sweater", icon: "🧶" },
  { id: "Batik", label: "Batik", icon: "🪷" },
  { id: "Celana", label: "Celana", icon: "👖" },
  { id: "Dress", label: "Dress", icon: "💃" }
];

// Kelompok data terpisah per jenis pakaian (bukan digabung dalam 1 array datar)
const KATALOG_PER_JENIS = {
  Jaket: [
    {
      id: "JKT-001",
      nama: "Jaket Gunung Outdoor Waterproof Biru Navy",
      kategori: "Jaket",
      harga: 365000,
      hargaCoret: 430000,
      terjual: 148,
      rating: 4.9,
      stok: 25,
      lokasi: "Kota Kupang",
      gambar: "jaket_1.jpg",
      deskripsi: "Jaket gunung outdoor tahan angin dan cipratan air dengan lapisan dalam nyaman untuk aktivitas luar ruangan."
    },
    {
      id: "JKT-002",
      nama: "Jaket Touring Protector Tactical Abu-Abu",
      kategori: "Jaket",
      harga: 420000,
      hargaCoret: 495000,
      terjual: 92,
      rating: 4.8,
      stok: 18,
      lokasi: "Kota Kupang",
      gambar: "jaket_2.jpg",
      deskripsi: "Jaket touring bergaya tactical warna abu-abu dengan banyak saku fungsional dan potongan gagah."
    },
    {
      id: "JKT-003",
      nama: "Jaket Bomber Merah Maroon Anti Angin",
      kategori: "Jaket",
      harga: 245000,
      hargaCoret: 290000,
      terjual: 215,
      rating: 4.9,
      stok: 30,
      lokasi: "Kota Kupang",
      gambar: "jaket_3.jpg",
      deskripsi: "Jaket bomber warna merah maroon dengan resleting depan dan rib elastis di pergelangan tangan serta pinggang."
    },
    {
      id: "JKT-004",
      nama: "Jaket Windbreaker Casual Abu Muda List Hitam",
      kategori: "Jaket",
      harga: 225000,
      hargaCoret: 275000,
      terjual: 174,
      rating: 4.8,
      stok: 22,
      lokasi: "Kota Kupang",
      gambar: "jaket_4.jpg",
      deskripsi: "Jaket windbreaker ringan warna abu muda aksen list hitam, cocok untuk santai maupun berkendara."
    }
  ],

  Kaos: [
    {
      id: "KOS-001",
      nama: "Kaos Polos Putih Cotton Combed 30s Premium",
      kategori: "Kaos",
      harga: 75000,
      hargaCoret: 95000,
      terjual: 540,
      rating: 4.9,
      stok: 60,
      lokasi: "Kota Kupang",
      gambar: "kaos_1.jpg",
      deskripsi: "Kaos polos putih bahan cotton combed 30s yang adem, lembut, menyerap keringat, dan nyaman dipakai harian."
    },
    {
      id: "KOS-002",
      nama: "Kaos Polos Hitam Finest Garment Adem",
      kategori: "Kaos",
      harga: 80000,
      hargaCoret: 100000,
      terjual: 620,
      rating: 4.9,
      stok: 55,
      lokasi: "Kota Kupang",
      gambar: "kaos_2.jpg",
      deskripsi: "Kaos polos warna hitam pekat dengan jahitan rapi dan bahan adem untuk gaya kasual sehari-hari."
    },
    {
      id: "KOS-003",
      nama: "Kaos Distro Streetwear Japan Typography Hitam",
      kategori: "Kaos",
      harga: 115000,
      hargaCoret: 145000,
      terjual: 310,
      rating: 4.8,
      stok: 35,
      lokasi: "Kota Kupang",
      gambar: "kaos_3.jpg",
      deskripsi: "Kaos distro warna hitam dengan sablon grafis dan tipografi Jepang bergaya streetwear modern."
    },
    {
      id: "KOS-004",
      nama: "Kaos Distro Samurai Crow Graphic Oversize",
      kategori: "Kaos",
      harga: 125000,
      hargaCoret: 160000,
      terjual: 289,
      rating: 4.9,
      stok: 28,
      lokasi: "Kota Kupang",
      gambar: "kaos_4.jpg",
      deskripsi: "Kaos oversize hitam dengan ilustrasi grafis samurai & gagak yang tegas dan berkarakter."
    }
  ],

  Kemeja: [
    {
      id: "KMJ-001",
      nama: "Kemeja Hitam Tekstur Lengan Panjang Eksklusif",
      kategori: "Kemeja",
      harga: 185000,
      hargaCoret: 225000,
      terjual: 132,
      rating: 4.9,
      stok: 20,
      lokasi: "Kota Kupang",
      gambar: "kemeja_1.jpg",
      deskripsi: "Kemeja lengan panjang berwarna hitam bertekstur elegan untuk acara resmi maupun semi-formal."
    },
    {
      id: "KMJ-002",
      nama: "Kemeja Abu Formal Slimfit Kantor Pria",
      kategori: "Kemeja",
      harga: 165000,
      hargaCoret: 200000,
      terjual: 198,
      rating: 4.8,
      stok: 32,
      lokasi: "Kota Kupang",
      gambar: "kemeja_2.jpg",
      deskripsi: "Kemeja kerja slimfit warna abu-abu dengan saku dada, rapi dan nyaman untuk ke kantor atau rapat."
    },
    {
      id: "KMJ-003",
      nama: "Kemeja Hitam Kombinasi List Batik Lengan Pendek",
      kategori: "Kemeja",
      harga: 155000,
      hargaCoret: 190000,
      terjual: 167,
      rating: 4.8,
      stok: 26,
      lokasi: "Kota Kupang",
      gambar: "kemeja_3.jpg",
      deskripsi: "Kemeja lengan pendek warna hitam dengan sentuhan motif batik pada kerah, ujung lengan, dan plaket kancing."
    },
    {
      id: "KMJ-004",
      nama: "Kemeja Two-Tone Putih Lengan Hitam Korean Style",
      kategori: "Kemeja",
      harga: 175000,
      hargaCoret: 215000,
      terjual: 154,
      rating: 4.9,
      stok: 24,
      lokasi: "Kota Kupang",
      gambar: "kemeja_4.jpg",
      deskripsi: "Kemeja two-tone kombinasi putih dan lengan hitam bergaya Korean style yang modern dan stylish."
    },
    {
      id: "KMJ-005",
      nama: "Kemeja Polos Hitam Formal Lengan Panjang",
      kategori: "Kemeja",
      harga: 160000,
      hargaCoret: 195000,
      terjual: 241,
      rating: 4.9,
      stok: 40,
      lokasi: "Kota Kupang",
      gambar: "kemeja_5.jpg",
      deskripsi: "Kemeja polos hitam lengan panjang klasik yang serbaguna untuk berbagai keperluan formal dan kasual."
    }
  ],

  Rok: [
    {
      id: "ROK-001",
      nama: "Rok Midi Cargo Saku Depan Coklat Tua",
      kategori: "Rok",
      harga: 145000,
      hargaCoret: 180000,
      terjual: 118,
      rating: 4.8,
      stok: 27,
      lokasi: "Kota Kupang",
      gambar: "rok_1.jpg",
      deskripsi: "Rok midi warna coklat tua dengan detail saku depan flap yang praktis dan tetap feminin."
    },
    {
      id: "ROK-002",
      nama: "Rok Panjang Kombinasi Plisket Kotak Navy",
      kategori: "Rok",
      harga: 175000,
      hargaCoret: 210000,
      terjual: 143,
      rating: 4.9,
      stok: 19,
      lokasi: "Kota Kupang",
      gambar: "rok_2.jpg",
      deskripsi: "Rok panjang warna navy dengan kombinasi aksen plisket motif kotak di sisi samping yang anggun."
    },
    {
      id: "ROK-003",
      nama: "Rok Kerja A-Line Lipit Depan Abu-Abu",
      kategori: "Rok",
      harga: 135000,
      hargaCoret: 165000,
      terjual: 186,
      rating: 4.8,
      stok: 34,
      lokasi: "Kota Kupang",
      gambar: "rok_3.jpg",
      deskripsi: "Rok kerja potongan A-line dengan lipit depan warna abu-abu yang rapi untuk aktivitas harian atau kantor."
    }
  ],

  Sweater: [
    {
      id: "SWT-001",
      nama: "Sweater Crewneck Polos Hitam Fleece Tebal",
      kategori: "Sweater",
      harga: 155000,
      hargaCoret: 190000,
      terjual: 276,
      rating: 4.9,
      stok: 38,
      lokasi: "Kota Kupang",
      gambar: "sweater_1.jpg",
      deskripsi: "Sweater crewneck polos hitam berbahan fleece tebal yang hangat dan nyaman dipakai."
    },
    {
      id: "SWT-002",
      nama: "Sweater Rajut Oversize Knit Putih Bersih",
      kategori: "Sweater",
      harga: 175000,
      hargaCoret: 215000,
      terjual: 204,
      rating: 4.9,
      stok: 23,
      lokasi: "Kota Kupang",
      gambar: "sweater_2.jpg",
      deskripsi: "Sweater rajut oversize warna putih bersih dengan tekstur knit lembut dan jatuh nyaman."
    },
    {
      id: "SWT-003",
      nama: "Sweater Impor Motif Doing My Best Hitam",
      kategori: "Sweater",
      harga: 165000,
      hargaCoret: 205000,
      terjual: 162,
      rating: 4.8,
      stok: 21,
      lokasi: "Kota Kupang",
      gambar: "sweater_3.jpg",
      deskripsi: "Sweater impor warna hitam dengan motif grafis warna-warni 'Doing My Best' yang ceria dan unik."
    },
    {
      id: "SWT-004",
      nama: "Jaket Hoodie Fleece Unicorn Pink Pastel",
      kategori: "Sweater",
      harga: 185000,
      hargaCoret: 225000,
      terjual: 231,
      rating: 4.9,
      stok: 29,
      lokasi: "Kota Kupang",
      gambar: "sweater_4.jpg",
      deskripsi: "Hoodie fleece warna pink pastel dengan motif unicorn lucu, kupluk bertali, dan saku depan."
    }
  ],

  Batik: [
    {
      id: "BTK-001",
      nama: "Setelan Kebaya Batik Modern Sabre Merah",
      kategori: "Batik",
      harga: 385000,
      hargaCoret: 450000,
      terjual: 97,
      rating: 4.9,
      stok: 15,
      lokasi: "Kota Kupang",
      gambar: "batik_1.jpg",
      deskripsi: "Setelan kebaya batik modern bernuansa merah dengan potongan elegan untuk acara pesta dan wisuda."
    },
    {
      id: "BTK-002",
      nama: "Kemeja Batik Pria Motif Klasik Sogan",
      kategori: "Batik",
      harga: 225000,
      hargaCoret: 270000,
      terjual: 159,
      rating: 4.9,
      stok: 25,
      lokasi: "Kota Kupang",
      gambar: "batik_2.jpg",
      deskripsi: "Kemeja batik pria lengan pendek dengan motif klasik sogan bernuansa hangat dan berwibawa."
    },
    {
      id: "BTK-003",
      nama: "Kemeja Batik Lengan Panjang Motif Navy",
      kategori: "Batik",
      harga: 245000,
      hargaCoret: 295000,
      terjual: 141,
      rating: 4.9,
      stok: 22,
      lokasi: "Kota Kupang",
      gambar: "batik_3.jpg",
      deskripsi: "Kemeja batik lengan panjang warna navy dengan motif simetris elegan untuk acara formal."
    },
    {
      id: "BTK-004",
      nama: "Blouse Kebaya Bordir Bunga Hitam Elegan",
      kategori: "Batik",
      harga: 210000,
      hargaCoret: 255000,
      terjual: 128,
      rating: 4.8,
      stok: 18,
      lokasi: "Kota Kupang",
      gambar: "batik_4.jpg",
      deskripsi: "Blouse kebaya warna hitam dengan aksen bordir bunga dan list motif yang anggun."
    },
    {
      id: "BTK-005",
      nama: "Rok Lilit Duyung Batik Songket Hitam",
      kategori: "Batik",
      harga: 165000,
      hargaCoret: 200000,
      terjual: 173,
      rating: 4.9,
      stok: 26,
      lokasi: "Kota Kupang",
      gambar: "batik_5.jpg",
      deskripsi: "Rok batik model duyung dengan motif songket dan aksen bunga yang menawan dipadukan dengan atasan."
    }
  ],

  Celana: [
    {
      id: "CLN-001",
      nama: "Celana Cargo Panjang Tactical Hitam",
      kategori: "Celana",
      harga: 235000,
      hargaCoret: 280000,
      terjual: 224,
      rating: 4.9,
      stok: 31,
      lokasi: "Kota Kupang",
      gambar: "celana_1.jpg",
      deskripsi: "Celana cargo panjang warna hitam dengan banyak saku utility yang kuat dan nyaman dipakai."
    },
    {
      id: "CLN-002",
      nama: "Celana Ankle Pants Tali Serut Casual Hitam",
      kategori: "Celana",
      harga: 165000,
      hargaCoret: 199000,
      terjual: 192,
      rating: 4.8,
      stok: 28,
      lokasi: "Kota Kupang",
      gambar: "celana_2.jpg",
      deskripsi: "Celana ankle pants hitam dengan pinggang karet dan tali serut yang praktis untuk gaya kasual."
    },
    {
      id: "CLN-003",
      nama: "Celana Chino Slimfit Panjang Abu Tua",
      kategori: "Celana",
      harga: 195000,
      hargaCoret: 235000,
      terjual: 268,
      rating: 4.9,
      stok: 36,
      lokasi: "Kota Kupang",
      gambar: "celana_3.jpg",
      deskripsi: "Celana chino slimfit panjang warna abu tua berbahan twill halus yang rapi untuk kerja atau jalan."
    },
    {
      id: "CLN-004",
      nama: "Celana Jeans Denim Ripped Blue Wash",
      kategori: "Celana",
      harga: 255000,
      hargaCoret: 310000,
      terjual: 185,
      rating: 4.8,
      stok: 24,
      lokasi: "Kota Kupang",
      gambar: "celana_4.jpg",
      deskripsi: "Celana jeans denim blue wash dengan aksen ripped di bagian lutut untuk tampilan kasual kekinian."
    }
  ],

  Dress: [
    {
      id: "DRS-001",
      nama: "Midi Dress Square Neck Elegan Merah Maroon",
      kategori: "Dress",
      harga: 235000,
      hargaCoret: 285000,
      terjual: 156,
      rating: 4.9,
      stok: 20,
      lokasi: "Kota Kupang",
      gambar: "dress_1.jpg",
      deskripsi: "Midi dress warna merah maroon dengan potongan square neck yang menawan untuk acara spesial."
    },
    {
      id: "DRS-002",
      nama: "Midi Dress Wrap Tali Pinggang Dusty Blue",
      kategori: "Dress",
      harga: 215000,
      hargaCoret: 260000,
      terjual: 179,
      rating: 4.9,
      stok: 22,
      lokasi: "Kota Kupang",
      gambar: "dress_2.jpg",
      deskripsi: "Midi dress warna dusty blue dengan model wrap dan tali pinggang yang menyesuaikan bentuk tubuh."
    },
    {
      id: "DRS-003",
      nama: "Dress Asimetris Kombinasi Motif Etnik Maroon",
      kategori: "Dress",
      harga: 220000,
      hargaCoret: 265000,
      terjual: 134,
      rating: 4.8,
      stok: 17,
      lokasi: "Kota Kupang",
      gambar: "dress_3.jpg",
      deskripsi: "Dress potongan asimetris dengan perpaduan warna maroon dan motif etnik yang unik."
    },
    {
      id: "DRS-004",
      nama: "Maxi Dress Pesta Brokat Off-Shoulder Navy",
      kategori: "Dress",
      harga: 325000,
      hargaCoret: 390000,
      terjual: 112,
      rating: 4.9,
      stok: 14,
      lokasi: "Kota Kupang",
      gambar: "dress_4.jpg",
      deskripsi: "Maxi dress pesta warna navy dengan detail brokat dan model off-shoulder yang mewah."
    }
  ]
};

const DAFTAR_VOUCHER = [
  { kode: "NONE", nama: "Tanpa Voucher", tipe: "none", nilai: 0, deskripsi: "Tidak memakai potongan voucher" },
  { kode: "GRATISONGKIR", nama: "Gratis Ongkir (Potong Rp15.000)", tipe: "ongkir", nilai: 15000, deskripsi: "Potongan ongkos kirim hingga Rp15.000" },
  { kode: "FASHION10", nama: "Diskon 10% Pakaian", tipe: "persen", nilai: 0.10, deskripsi: "Diskon 10% dari subtotal pakaian" },
  { kode: "HEMAT25K", nama: "Potongan Rp25.000", tipe: "nominal", nilai: 25000, deskripsi: "Potongan langsung Rp25.000 dari subtotal" }
];

const DAFTAR_EKSPEDISI = [
  { id: "JNE-REG", nama: "JNE Reguler", estimasi: "2-4 hari", tarif: 15000 },
  { id: "JNT-EZ", nama: "J&T Express EZ", estimasi: "2-3 hari", tarif: 16000 },
  { id: "SICEPAT-HALU", nama: "SiCepat HALU", estimasi: "2-4 hari", tarif: 14000 },
  { id: "ANTAR-TOKO", nama: "Kurir Toko / Ambil di Tempat", estimasi: "1 hari", tarif: 10000 }
];

const INFO_PEMBAYARAN = {
  "DANA": { label: "DANA", akun: "0812-3456-7890", atasNama: "Toko Fashion Cloud", instruksi: "Buka aplikasi DANA -> Kirim -> Masukkan nomor tujuan & nominal sesuai tagihan." },
  "Bank BCA": { label: "Bank BCA", akun: "123-456-7890", atasNama: "Toko Fashion Cloud", instruksi: "Transfer via m-BCA / KlikBCA / ATM BCA ke rekening di atas lalu konfirmasi pembayaran." },
  "Bank Mandiri": { label: "Bank Mandiri", akun: "900-001-234-5678", atasNama: "Toko Fashion Cloud", instruksi: "Transfer via Livin' by Mandiri / ATM Mandiri ke nomor rekening di atas." },
  "Bank BNI": { label: "Bank BNI", akun: "098-765-4321", atasNama: "Toko Fashion Cloud", instruksi: "Transfer via Wondr by BNI / ATM BNI ke nomor rekening di atas." },
  "Bank BRI": { label: "Bank BRI", akun: "0012-01-098765-50-1", atasNama: "Toko Fashion Cloud", instruksi: "Transfer via BRImo / ATM BRI ke nomor rekening BRI di atas." },
  "GoPay": { label: "GoPay", akun: "0812-3456-7890", atasNama: "Toko Fashion Cloud", instruksi: "Buka aplikasi Gojek -> Bayar/Transfer ke nomor GoPay di atas." },
  "E-Wallet": { label: "E-Wallet (OVO / ShopeePay)", akun: "0812-3456-7890", atasNama: "Toko Fashion Cloud", instruksi: "Kirim saldo melalui aplikasi E-Wallet pilihan Anda ke nomor tujuan di atas." }
};

const AKUN_DEFAULT = [
  { username: "pelanggan", password: "123", nama: "Pelanggan Shopee", role: "customer" },
  { username: "admin", password: "123", nama: "Admin / Pengelola Toko", role: "admin" }
];