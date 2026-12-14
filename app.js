const KEY_CATALOG = "shopee_pakaian_katalog_v2";
const KEY_CART = "shopee_pakaian_cart_v2";
const KEY_ORDERS = "shopee_pakaian_orders_v2";
const KEY_CHAT = "shopee_pakaian_chat_v2";
const KEY_USER = "shopee_pakaian_user_v2";

function loadKatalogAwal() {
  const saved = localStorage.getItem(KEY_CATALOG);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (_) {}
  }
  return JSON.parse(JSON.stringify(KATALOG_PER_JENIS));
}

function getSemuaProduk(katalogObj) {
  return Object.keys(katalogObj).reduce((acc, jenis) => {
    const arr = Array.isArray(katalogObj[jenis]) ? katalogObj[jenis] : [];
    return acc.concat(arr);
  }, []);
}

let state = {
  katalogPerJenis: loadKatalogAwal(),
  kategoriAktif: "Semua",
  keranjang: JSON.parse(localStorage.getItem(KEY_CART) || "[]"),
  pesanan: JSON.parse(localStorage.getItem(KEY_ORDERS) || "[]"),
  chat: JSON.parse(localStorage.getItem(KEY_CHAT) || "null") || [
    { pengirim: "penjual", nama: "Admin Toko", teks: "Halo! Selamat datang di Shopee Fashion Cloud. Ada pakaian yang ingin ditanyakan?", waktu: "Baru saja" }
  ],
  user: JSON.parse(localStorage.getItem(KEY_USER) || "null"),
  checkoutItems: [],
  voucherKode: "NONE",
  ekspedisiId: "JNE-REG",
  metodeBayar: "Transfer",
  kanalTransfer: "DANA"
};

function formatRupiah(angka) {
  return "Rp" + Number(angka || 0).toLocaleString("id-ID");
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.remove("show"), 2500);
}

function simpanSemua() {
  localStorage.setItem(KEY_CATALOG, JSON.stringify(state.katalogPerJenis));
  localStorage.setItem(KEY_CART, JSON.stringify(state.keranjang));
  localStorage.setItem(KEY_ORDERS, JSON.stringify(state.pesanan));
  localStorage.setItem(KEY_CHAT, JSON.stringify(state.chat));
  if (state.user) localStorage.setItem(KEY_USER, JSON.stringify(state.user));
  else localStorage.removeItem(KEY_USER);
  updateUIStatus();
}

function updateUIStatus() {
  const totalQty = state.keranjang.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById("cartCount").textContent = totalQty;
  document.getElementById("orderCount").textContent = state.pesanan.length;

  const authBtn = document.getElementById("authNavBtn");
  const sessionInfo = document.getElementById("sessionInfo");
  const adminWorkspace = document.getElementById("adminWorkspace");

  if (state.user) {
    authBtn.textContent = `👤 ${state.user.username}`;
    sessionInfo.textContent = `Login sebagai: ${state.user.nama} (${state.user.role === "admin" ? "Pengelola Toko" : "Pelanggan"})`;
    if (state.user.role === "admin") {
      adminWorkspace.style.display = "block";
      renderCrudTable();
      renderLaporan();
    } else {
      adminWorkspace.style.display = "none";
    }
  } else {
    authBtn.textContent = "🔐 Login";
    sessionInfo.textContent = "Mode Tamu / Pelanggan (Login admin untuk CRUD & Cetak Laporan PDF)";
    adminWorkspace.style.display = "none";
  }
}

function openModal(id) { document.getElementById(id).classList.add("open"); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }

/* Login / Logout */
function openAuthModal() { openModal("authModal"); }
function loginSubmit(e) {
  e.preventDefault();
  const u = document.getElementById("loginUser").value.trim();
  const p = document.getElementById("loginPass").value.trim();
  const found = AKUN_DEFAULT.find((a) => a.username === u && a.password === p);
  if (found) {
    state.user = found;
  } else {
    state.user = { username: u, password: p, nama: u, role: "customer" };
  }
  simpanSemua();
  closeModal("authModal");
  showToast(`Selamat datang, ${state.user.nama}!`);
}
function logoutUser() {
  state.user = null;
  simpanSemua();
  showToast("Anda telah logout.");
}

/* Kategori & Katalog */
function resetFilter() {
  state.kategoriAktif = "Semua";
  document.getElementById("searchInput").value = "";
  document.getElementById("sortSelect").value = "populer";
  renderKategori();
  renderProduk();
}

function renderKategori() {
  const wrap = document.getElementById("categoryList");
  wrap.innerHTML = KATEGORI_PAKAIAN.map((cat) => `
    <button class="cat-btn ${state.kategoriAktif === cat.id ? "active" : ""}" onclick="pilihKategori('${cat.id}')">
      <span style="font-size:22px;">${cat.icon}</span>
      <span>${cat.label}</span>
    </button>
  `).join("");
}

function pilihKategori(catId) {
  state.kategoriAktif = catId;
  renderKategori();
  renderProduk();
}

function renderProduk() {
  const keyword = document.getElementById("searchInput").value.trim().toLowerCase();
  const sortBy = document.getElementById("sortSelect").value;
  const semua = getSemuaProduk(state.katalogPerJenis);

  let list = semua.filter((p) => {
    const cocokKat = state.kategoriAktif === "Semua" || p.kategori === state.kategoriAktif;
    const cocokCari =
      !keyword ||
      p.nama.toLowerCase().includes(keyword) ||
      p.id.toLowerCase().includes(keyword) ||
      p.kategori.toLowerCase().includes(keyword);
    return cocokKat && cocokCari;
  });

  if (sortBy === "murah") list.sort((a, b) => a.harga - b.harga);
  else if (sortBy === "mahal") list.sort((a, b) => b.harga - a.harga);
  else list.sort((a, b) => (b.terjual || 0) - (a.terjual || 0));

  const labelKat = state.kategoriAktif === "Semua" ? "Semua Produk" : `Kategori: ${state.kategoriAktif}`;
  document.getElementById("catalogHeading").textContent = `${labelKat} (${list.length})`;

  const grid = document.getElementById("productGrid");
  if (!list.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#757575;padding:24px;">Produk pakaian tidak ditemukan.</p>`;
    return;
  }

  grid.innerHTML = list.map((p) => {
    const diskon = p.hargaCoret && p.hargaCoret > p.harga
      ? Math.round(((p.hargaCoret - p.harga) / p.hargaCoret) * 100)
      : 0;
    return `
      <div class="product-card" onclick="openDetailModal('${p.id}')">
        <div class="img-wrap">
          ${diskon > 0 ? `<span class="disc-badge">${diskon}% OFF</span>` : ""}
          <img src="${p.gambar}" alt="${p.nama}" onerror="this.style.opacity='0.35';" />
        </div>
        <div class="card-body">
          <div class="sku-cat">${p.id} • ${p.kategori}</div>
          <div class="prod-name">${p.nama}</div>
          <div class="price-box">
            <span class="price-now">${formatRupiah(p.harga)}</span>
            ${p.hargaCoret ? `<span class="price-old">${formatRupiah(p.hargaCoret)}</span>` : ""}
          </div>
          <div class="meta-row">
            <span>⭐ ${p.rating || 4.9}</span>
            <span>${p.terjual || 0} terjual</span>
          </div>
          <div class="card-actions" onclick="event.stopPropagation()">
            <button class="btn-sm btn-outline" onclick="tambahKeKeranjang('${p.id}', 'L', 1)">+ Keranjang</button>
            <button class="btn-sm btn-solid" onclick="beliLangsung('${p.id}', 'L', 1)">Beli Langsung</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

/* Detail Produk */
function openDetailModal(prodId) {
  const p = getSemuaProduk(state.katalogPerJenis).find((item) => item.id === prodId);
  if (!p) return;

  window._detailState = { ukuran: "L", qty: 1 };
  document.getElementById("detailTitle").textContent = `${p.id} — ${p.kategori}`;
  document.getElementById("detailBody").innerHTML = `
    <div class="detail-grid">
      <div><img src="${p.gambar}" alt="${p.nama}" class="detail-img" /></div>
      <div>
        <div style="font-size:12px;color:#757575;margin-bottom:4px;">${p.id} • Kategori ${p.kategori} • Stok ${p.stok}</div>
        <h2 style="font-size:18px;margin-bottom:8px;">${p.nama}</h2>
        <div style="background:#fff5f2;padding:10px 12px;border-radius:6px;margin-bottom:12px;">
          <span style="font-size:22px;font-weight:800;color:#ee4d2d;">${formatRupiah(p.harga)}</span>
          ${p.hargaCoret ? `<span style="margin-left:8px;color:#999;text-decoration:line-through;font-size:13px;">${formatRupiah(p.hargaCoret)}</span>` : ""}
        </div>
        <p style="font-size:13.5px;color:#444;line-height:1.5;margin-bottom:14px;">${p.deskripsi || ""}</p>

        <div style="margin-bottom:12px;">
          <div style="font-size:13px;font-weight:700;">Pilih Ukuran:</div>
          <div class="chip-group" id="detailSizes">
            ${["S", "M", "L", "XL"].map((sz) => `
              <button type="button" class="chip-btn ${sz === "L" ? "active" : ""}" onclick="pilihUkuranDetail(this, '${sz}')">${sz}</button>
            `).join("")}
          </div>
        </div>

        <div style="margin-bottom:16px;">
          <div style="font-size:13px;font-weight:700;">Jumlah:</div>
          <div class="qty-box">
            <button type="button" onclick="ubahQtyDetail(-1, ${p.stok || 99})">-</button>
            <span id="detailQtyVal">1</span>
            <button type="button" onclick="ubahQtyDetail(1, ${p.stok || 99})">+</button>
          </div>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn-sm btn-outline" style="padding:11px 16px;font-size:13.5px;" onclick="aksiDetail('keranjang', '${p.id}')">🛒 Masukkan Keranjang</button>
          <button class="btn-sm btn-solid" style="padding:11px 20px;font-size:13.5px;" onclick="aksiDetail('beli', '${p.id}')">⚡ Beli Sekarang</button>
        </div>
      </div>
    </div>
  `;
  openModal("detailModal");
}

function pilihUkuranDetail(btn, sz) {
  document.querySelectorAll("#detailSizes .chip-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  window._detailState.ukuran = sz;
}

function ubahQtyDetail(delta, maxStok) {
  const next = window._detailState.qty + delta;
  if (next >= 1 && next <= maxStok) {
    window._detailState.qty = next;
    document.getElementById("detailQtyVal").textContent = next;
  }
}

function aksiDetail(tipe, prodId) {
  const { ukuran, qty } = window._detailState;
  closeModal("detailModal");
  if (tipe === "keranjang") tambahKeKeranjang(prodId, ukuran, qty);
  else beliLangsung(prodId, ukuran, qty);
}

/* Keranjang */
function tambahKeKeranjang(prodId, ukuran = "L", qty = 1) {
  const prod = getSemuaProduk(state.katalogPerJenis).find((p) => p.id === prodId);
  if (!prod) return;
  const idx = state.keranjang.findIndex((item) => item.id === prodId && item.ukuran === ukuran);
  if (idx >= 0) state.keranjang[idx].qty += qty;
  else {
    state.keranjang.push({
      id: prod.id, nama: prod.nama, kategori: prod.kategori,
      harga: prod.harga, gambar: prod.gambar, ukuran, qty, dipilih: true
    });
  }
  simpanSemua();
  showToast(`"${prod.nama}" (${ukuran}) masuk keranjang!`);
}

function beliLangsung(prodId, ukuran = "L", qty = 1) {
  const prod = getSemuaProduk(state.katalogPerJenis).find((p) => p.id === prodId);
  if (!prod) return;
  state.checkoutItems = [{
    id: prod.id, nama: prod.nama, kategori: prod.kategori,
    harga: prod.harga, gambar: prod.gambar, ukuran, qty, dariKeranjang: false
  }];
  openCheckoutModal();
}

function openCartModal() {
  renderCartModal();
  openModal("cartModal");
}

function renderCartModal() {
  const body = document.getElementById("cartBody");
  if (!state.keranjang.length) {
    body.innerHTML = `<p style="text-align:center;color:#757575;padding:24px;">Keranjang belanja kosong.</p>`;
    return;
  }
  const terpilih = state.keranjang.filter((i) => i.dipilih !== false);
  const subtotal = terpilih.reduce((sum, i) => sum + i.harga * i.qty, 0);

  body.innerHTML = `
    ${state.keranjang.map((item, idx) => `
      <div class="cart-item">
        <input type="checkbox" ${item.dipilih !== false ? "checked" : ""} onchange="togglePilihCart(${idx}, this.checked)" />
        <img src="${item.gambar}" alt="${item.nama}" />
        <div class="cart-item-info">
          <div style="font-size:13.5px;font-weight:600;">${item.nama}</div>
          <div style="font-size:12px;color:#757575;">Ukuran: <strong>${item.ukuran}</strong> • ${formatRupiah(item.harga)}</div>
          <div style="display:flex;align-items:center;gap:8px;margin-top:6px;">
            <button class="chip-btn" style="padding:2px 9px;" onclick="ubahQtyCart(${idx}, -1)">-</button>
            <span style="font-weight:700;font-size:13px;">${item.qty}</span>
            <button class="chip-btn" style="padding:2px 9px;" onclick="ubahQtyCart(${idx}, 1)">+</button>
            <button class="chip-btn" style="padding:2px 9px;color:#d73211;border-color:#ffd2c7;margin-left:auto;" onclick="hapusItemCart(${idx})">Hapus</button>
          </div>
        </div>
        <div style="font-weight:700;color:#ee4d2d;font-size:14px;">${formatRupiah(item.harga * item.qty)}</div>
      </div>
    `).join("")}

    <div class="summary-box">
      <div class="summary-row"><span>Item Dipilih</span><span>${terpilih.reduce((s, i) => s + i.qty, 0)} pcs</span></div>
      <div class="summary-total"><span>Subtotal</span><span>${formatRupiah(subtotal)}</span></div>
    </div>

    <div style="margin-top:14px;text-align:right;">
      <button class="btn-sm btn-solid" style="padding:11px 22px;font-size:14px;" onclick="checkoutDariKeranjang()">Lanjut Checkout</button>
    </div>
  `;
}

function togglePilihCart(idx, checked) { state.keranjang[idx].dipilih = checked; simpanSemua(); renderCartModal(); }
function ubahQtyCart(idx, delta) {
  const next = state.keranjang[idx].qty + delta;
  if (next <= 0) state.keranjang.splice(idx, 1);
  else state.keranjang[idx].qty = next;
  simpanSemua();
  renderCartModal();
}
function hapusItemCart(idx) { state.keranjang.splice(idx, 1); simpanSemua(); renderCartModal(); }

function checkoutDariKeranjang() {
  const terpilih = state.keranjang.filter((i) => i.dipilih !== false).map((i) => ({ ...i, dariKeranjang: true }));
  if (!terpilih.length) { showToast("Pilih minimal 1 barang."); return; }
  state.checkoutItems = terpilih;
  closeModal("cartModal");
  openCheckoutModal();
}

/* Checkout: Ekspedisi + Voucher + Tunai/COD/Transfer */
function openCheckoutModal() {
  state.voucherKode = "NONE";
  state.ekspedisiId = "JNE-REG";
  state.metodeBayar = "Transfer";
  state.kanalTransfer = "DANA";
  renderCheckoutModal();
  openModal("checkoutModal");
}

function hitungRincianBiaya() {
  const subtotal = state.checkoutItems.reduce((s, i) => s + i.harga * i.qty, 0);
  const ekspedisi = DAFTAR_EKSPEDISI.find((e) => e.id === state.ekspedisiId) || DAFTAR_EKSPEDISI[0];
  const voucher = DAFTAR_VOUCHER.find((v) => v.kode === state.voucherKode) || DAFTAR_VOUCHER[0];

  let ongkirAwal = state.metodeBayar === "Tunai" ? 0 : ekspedisi.tarif;
  let potonganDiskon = 0;
  let potonganOngkir = 0;

  if (voucher.tipe === "persen") potonganDiskon = Math.round(subtotal * voucher.nilai);
  else if (voucher.tipe === "nominal") potonganDiskon = Math.min(subtotal, voucher.nilai);
  else if (voucher.tipe === "ongkir") potonganOngkir = Math.min(ongkirAwal, voucher.nilai);

  const ongkirAkhir = Math.max(0, ongkirAwal - potonganOngkir);
  const total = Math.max(0, subtotal - potonganDiskon + ongkirAkhir);

  return { subtotal, ekspedisi, voucher, ongkirAwal, potonganDiskon, potonganOngkir, ongkirAkhir, total };
}

function renderCheckoutModal() {
  const biaya = hitungRincianBiaya();
  const kanalList = Object.keys(INFO_PEMBAYARAN);
  const infoKanal = INFO_PEMBAYARAN[state.kanalTransfer];

  document.getElementById("checkoutBody").innerHTML = `
    <div style="margin-bottom:12px;">
      <div style="font-size:13px;font-weight:700;margin-bottom:6px;">Ringkasan Barang</div>
      ${state.checkoutItems.map((item) => `
        <div style="display:flex;justify-content:space-between;font-size:13px;padding:3px 0;border-bottom:1px dashed #eee;">
          <span>${item.nama} (${item.ukuran}) x${item.qty}</span>
          <strong>${formatRupiah(item.harga * item.qty)}</strong>
        </div>
      `).join("")}
    </div>

    <form onsubmit="prosesPembayaran(event)">
      <div class="form-grid">
        <div class="form-group">
          <label>Nama Penerima *</label>
          <input type="text" id="custNama" required value="${state.user ? state.user.nama : ""}" placeholder="Nama lengkap pembeli" />
        </div>
        <div class="form-group">
          <label>No. HP / WhatsApp *</label>
          <input type="tel" id="custHp" required placeholder="081234567890" />
        </div>
      </div>

      <div class="form-group">
        <label>Alamat Pengiriman *</label>
        <textarea id="custAlamat" rows="2" required placeholder="Alamat lengkap pengiriman"></textarea>
      </div>

      <div class="form-group">
        <label>Pilih Jasa Ekspedisi</label>
        <div class="chip-group">
          ${DAFTAR_EKSPEDISI.map((ek) => `
            <button type="button" class="chip-btn ${state.ekspedisiId === ek.id ? "active" : ""}" onclick="pilihEkspedisi('${ek.id}')">
              ${ek.nama} (${formatRupiah(ek.tarif)} • ${ek.estimasi})
            </button>
          `).join("")}
        </div>
      </div>

      <div class="form-group">
        <label>Voucher Gratis Ongkir / Diskon</label>
        <div class="chip-group">
          ${DAFTAR_VOUCHER.map((v) => `
            <button type="button" class="chip-btn ${state.voucherKode === v.kode ? "active" : ""}" onclick="pilihVoucher('${v.kode}')">
              ${v.nama}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="form-group">
        <label>Metode Pembayaran *</label>
        <div class="chip-group">
          ${["Tunai", "COD", "Transfer"].map((m) => `
            <button type="button" class="chip-btn ${state.metodeBayar === m ? "active" : ""}" onclick="pilihMetodeBayar('${m}')">
              ${m === "Tunai" ? "💵 Tunai" : m === "COD" ? "🚚 COD" : "🏦 Transfer"}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="pay-box">
        ${state.metodeBayar === "Transfer" ? `
          <div style="font-size:13px;font-weight:700;margin-bottom:6px;">Pilih Bank / E-Wallet:</div>
          <div class="chip-group" style="margin-bottom:10px;">
            ${kanalList.map((k) => `
              <button type="button" class="chip-btn ${state.kanalTransfer === k ? "active" : ""}" onclick="pilihKanalTransfer('${k}')">${k}</button>
            `).join("")}
          </div>
          <div style="background:#fff;border:1px solid #e0e0e0;border-radius:6px;padding:10px;font-size:13px;">
            <div><strong>Tujuan:</strong> ${infoKanal.label}</div>
            <div><strong>No. Rekening / Akun:</strong> <span style="color:#ee4d2d;font-weight:800;">${infoKanal.akun}</span></div>
            <div><strong>Atas Nama:</strong> ${infoKanal.atasNama}</div>
            <div><strong>Total Transfer:</strong> <strong>${formatRupiah(biaya.total)}</strong></div>
            <p style="color:#666;margin-top:6px;font-size:12px;">${infoKanal.instruksi}</p>
            <div class="form-group" style="margin-top:8px;margin-bottom:0;">
              <label style="font-size:12px;">Catatan / Bukti Referensi Transfer (Opsional)</label>
              <input type="text" id="refTransfer" placeholder="Contoh: Transfer DANA an. Budi" />
            </div>
          </div>
        ` : state.metodeBayar === "COD" ? `
          <div style="font-size:13px;">Bayar tunai sebesar <strong>${formatRupiah(biaya.total)}</strong> ke kurir saat barang tiba.</div>
        ` : `
          <div style="font-size:13px;">Pembayaran tunai langsung sebesar <strong>${formatRupiah(biaya.total)}</strong>.</div>
        `}
      </div>

      <div class="summary-box">
        <div class="summary-row"><span>Subtotal Barang</span><span>${formatRupiah(biaya.subtotal)}</span></div>
        <div class="summary-row"><span>Ekspedisi (${biaya.ekspedisi.nama})</span><span>${formatRupiah(biaya.ongkirAwal)}</span></div>
        <div class="summary-row"><span>Potongan Voucher (${biaya.voucher.kode})</span><span>-${formatRupiah(biaya.potonganDiskon + biaya.potonganOngkir)}</span></div>
        <div class="summary-total"><span>Total Pembayaran</span><span>${formatRupiah(biaya.total)}</span></div>
      </div>

      <div style="margin-top:14px;display:flex;justify-content:flex-end;gap:10px;">
        <button type="button" class="btn-secondary" onclick="closeModal('checkoutModal')">Batal</button>
        <button type="submit" class="btn-sm btn-solid" style="padding:11px 22px;font-size:14px;">Bayar &amp; Buat Pesanan</button>
      </div>
    </form>
  `;
}

function pilihEkspedisi(id) { state.ekspedisiId = id; renderCheckoutModal(); }
function pilihVoucher(kode) { state.voucherKode = kode; renderCheckoutModal(); }
function pilihMetodeBayar(m) { state.metodeBayar = m; renderCheckoutModal(); }
function pilihKanalTransfer(k) { state.kanalTransfer = k; renderCheckoutModal(); }

function prosesPembayaran(e) {
  e.preventDefault();
  const biaya = hitungRincianBiaya();
  const nama = document.getElementById("custNama").value.trim();
  const hp = document.getElementById("custHp").value.trim();
  const alamat = document.getElementById("custAlamat").value.trim();
  const refEl = document.getElementById("refTransfer");
  const refTransfer = refEl ? refEl.value.trim() : "";

  const detailMetode = state.metodeBayar === "Transfer"
    ? `Transfer - ${state.kanalTransfer} (${INFO_PEMBAYARAN[state.kanalTransfer].akun})`
    : state.metodeBayar;

  const orderBaru = {
    kode: "INV-" + Date.now().toString().slice(-6),
    tanggal: new Date().toLocaleString("id-ID"),
    pembeli: { nama, hp, alamat },
    items: state.checkoutItems,
    subtotal: biaya.subtotal,
    ekspedisi: biaya.ekspedisi.nama,
    voucher: biaya.voucher.kode,
    potongan: biaya.potonganDiskon + biaya.potonganOngkir,
    ongkir: biaya.ongkirAkhir,
    total: biaya.total,
    detailMetode,
    refTransfer,
    status: state.metodeBayar === "Transfer" ? "Menunggu Konfirmasi Transfer" : "Pesanan Dibuat"
  };

  state.pesanan.unshift(orderBaru);
  if (state.checkoutItems.some((i) => i.dariKeranjang)) {
    state.keranjang = state.keranjang.filter((i) => i.dipilih === false);
  }
  state.checkoutItems = [];
  simpanSemua();
  closeModal("checkoutModal");
  showToast(`Pesanan ${orderBaru.kode} berhasil dibuat!`);
  openOrdersModal();
}

function openOrdersModal() {
  const body = document.getElementById("ordersBody");
  if (!state.pesanan.length) {
    body.innerHTML = `<p style="text-align:center;color:#757575;padding:24px;">Belum ada riwayat pesanan.</p>`;
    openModal("ordersModal");
    return;
  }
  body.innerHTML = state.pesanan.map((ord, i) => `
    <div class="order-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:6px;">
        <strong>${ord.kode}</strong>
        <span class="status-badge ${ord.status.includes("Menunggu") ? "status-pending" : ""}">${ord.status}</span>
      </div>
      <div style="font-size:12px;color:#757575;margin-bottom:6px;">${ord.tanggal} • ${ord.pembeli.nama} (${ord.pembeli.hp})</div>
      <div style="font-size:12.5px;color:#444;margin-bottom:6px;">Ekspedisi: <strong>${ord.ekspedisi || "-"}</strong> • Voucher: <strong>${ord.voucher || "NONE"}</strong></div>
      ${ord.items.map((it) => `<div style="font-size:13px;">• ${it.nama} (${it.ukuran}) x${it.qty} = <strong>${formatRupiah(it.harga * it.qty)}</strong></div>`).join("")}
      <div style="margin-top:8px;padding-top:8px;border-top:1px solid #eee;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:13px;">
        <div>Metode: <strong>${ord.detailMetode}</strong>${ord.refTransfer ? ` (Ref: ${ord.refTransfer})` : ""}</div>
        <strong style="color:#ee4d2d;font-size:15px;">Total: ${formatRupiah(ord.total)}</strong>
      </div>
      ${ord.status.includes("Menunggu") ? `
        <div style="margin-top:8px;text-align:right;">
          <button class="btn-sm btn-solid" onclick="konfirmasiBayar(${i})">Konfirmasi Pembayaran</button>
        </div>
      ` : ""}
    </div>
  `).join("");
  openModal("ordersModal");
}

function konfirmasiBayar(idx) {
  state.pesanan[idx].status = "Pembayaran Terkonfirmasi";
  simpanSemua();
  openOrdersModal();
  renderLaporan();
}

/* Chat Penjual */
function openChatModal() {
  renderChatMessages();
  openModal("chatModal");
}

function renderChatMessages() {
  const wrap = document.getElementById("chatMessages");
  wrap.innerHTML = state.chat.map((m) => `
    <div class="chat-bubble ${m.pengirim === "pembeli" ? "chat-user" : "chat-seller"}">
      <div>${m.teks}</div>
      <div class="chat-meta">${m.nama} • ${m.waktu}</div>
    </div>
  `).join("");
  wrap.scrollTop = wrap.scrollHeight;
}

function kirimPesanChat(e) {
  e.preventDefault();
  const input = document.getElementById("chatInput");
  const teks = input.value.trim();
  if (!teks) return;
  const waktu = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  state.chat.push({ pengirim: "pembeli", nama: state.user ? state.user.nama : "Pelanggan", teks, waktu });
  state.chat.push({
    pengirim: "penjual",
    nama: "Admin Toko",
    teks: "Terima kasih atas pesannya. Stok pakaian tersedia dan siap diproses sesuai metode pembayaran pilihan Anda.",
    waktu
  });
  input.value = "";
  simpanSemua();
  renderChatMessages();
}

/* Admin CRUD & Laporan PDF */
function switchAdminTab(tab) {
  document.getElementById("tabCrudBtn").classList.toggle("active", tab === "crud");
  document.getElementById("tabReportBtn").classList.toggle("active", tab === "report");
  document.getElementById("panelCrud").style.display = tab === "crud" ? "block" : "none";
  document.getElementById("panelLaporanCetak").style.display = tab === "report" ? "block" : "none";
  if (tab === "report") renderLaporan();
}

function resetCrudForm() {
  document.getElementById("crudEditIndex").value = "-1";
  document.getElementById("crudOldKategori").value = "";
  document.getElementById("crudId").value = "";
  document.getElementById("crudNama").value = "";
  document.getElementById("crudHarga").value = "";
  document.getElementById("crudStok").value = "";
  document.getElementById("crudGambar").value = "";
  document.getElementById("crudDeskripsi").value = "";
  document.getElementById("crudSubmitBtn").textContent = "+ Tambah Pakaian";
}

function simpanProdukCrud(e) {
  e.preventDefault();
  const editIdx = Number(document.getElementById("crudEditIndex").value);
  const oldKat = document.getElementById("crudOldKategori").value;
  const kategori = document.getElementById("crudKategori").value;
  const itemBaru = {
    id: document.getElementById("crudId").value.trim(),
    nama: document.getElementById("crudNama").value.trim(),
    kategori,
    harga: Number(document.getElementById("crudHarga").value),
    hargaCoret: Math.round(Number(document.getElementById("crudHarga").value) * 1.2),
    stok: Number(document.getElementById("crudStok").value),
    gambar: document.getElementById("crudGambar").value.trim(),
    deskripsi: document.getElementById("crudDeskripsi").value.trim() || "Produk pakaian pilihan Toko Shopee Fashion Cloud.",
    rating: 4.9,
    terjual: 10,
    lokasi: "Kota Kupang"
  };

  if (!Array.isArray(state.katalogPerJenis[kategori])) state.katalogPerJenis[kategori] = [];

  if (editIdx >= 0 && oldKat) {
    if (oldKat === kategori) {
      itemBaru.terjual = state.katalogPerJenis[oldKat][editIdx].terjual || 10;
      state.katalogPerJenis[kategori][editIdx] = itemBaru;
    } else {
      const lama = state.katalogPerJenis[oldKat][editIdx];
      itemBaru.terjual = lama ? lama.terjual : 10;
      state.katalogPerJenis[oldKat].splice(editIdx, 1);
      state.katalogPerJenis[kategori].push(itemBaru);
    }
    showToast("Data pakaian berhasil diperbarui!");
  } else {
    state.katalogPerJenis[kategori].push(itemBaru);
    showToast("Pakaian baru berhasil ditambahkan!");
  }

  document.getElementById("crudFilterKategori").value = kategori;
  resetCrudForm();
  simpanSemua();
  renderCrudTable();
  renderProduk();
}

function renderCrudTable() {
  const kat = document.getElementById("crudFilterKategori").value;
  const list = state.katalogPerJenis[kat] || [];
  const wrap = document.getElementById("crudTableWrap");

  wrap.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Kode</th>
          <th>Gambar</th>
          <th>Nama Pakaian</th>
          <th>Harga</th>
          <th>Stok</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        ${list.map((p, idx) => `
          <tr>
            <td>${p.id}</td>
            <td>${p.gambar}</td>
            <td>${p.nama}</td>
            <td>${formatRupiah(p.harga)}</td>
            <td>${p.stok}</td>
            <td style="white-space:nowrap;">
              <button class="btn-secondary" onclick="editProdukCrud('${kat}', ${idx})">Edit</button>
              <button class="btn-sm btn-outline" onclick="hapusProdukCrud('${kat}', ${idx})">Hapus</button>
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

function editProdukCrud(kat, idx) {
  const p = state.katalogPerJenis[kat][idx];
  if (!p) return;
  document.getElementById("crudEditIndex").value = idx;
  document.getElementById("crudOldKategori").value = kat;
  document.getElementById("crudKategori").value = p.kategori;
  document.getElementById("crudId").value = p.id;
  document.getElementById("crudNama").value = p.nama;
  document.getElementById("crudHarga").value = p.harga;
  document.getElementById("crudStok").value = p.stok;
  document.getElementById("crudGambar").value = p.gambar;
  document.getElementById("crudDeskripsi").value = p.deskripsi || "";
  document.getElementById("crudSubmitBtn").textContent = "💾 Simpan Perubahan";
}

function hapusProdukCrud(kat, idx) {
  state.katalogPerJenis[kat].splice(idx, 1);
  simpanSemua();
  renderCrudTable();
  renderProduk();
  showToast("Produk pakaian dihapus.");
}

function renderLaporan() {
  const namaToko = document.getElementById("namaTokoInput").value.trim() || "TOKO PAKAIAN SHOPEE FASHION CLOUD";
  const namaManajer = document.getElementById("namaManajerInput").value.trim() || "Nama Manajer Toko";
  const nipManajer = document.getElementById("nipManajerInput").value.trim() || "-";

  const totalOmzet = state.pesanan.reduce((s, o) => s + o.total, 0);
  const rekapKategori = Object.keys(state.katalogPerJenis).map((kat) => {
    const items = state.katalogPerJenis[kat] || [];
    const totalStok = items.reduce((sum, it) => sum + (Number(it.stok) || 0), 0);
    return { kat, jumlahJenis: items.length, totalStok };
  });

  document.getElementById("reportPreview").innerHTML = `
    <div class="report-header">
      <h2>LAPORAN REKAPITULASI PENJUALAN &amp; STOK PAKAIAN</h2>
      <div style="font-weight:700;margin-top:4px;">${namaToko}</div>
      <div style="font-size:12px;color:#555;">Tanggal Cetak: ${new Date().toLocaleDateString("id-ID")}</div>
    </div>

    <h4 style="margin-bottom:8px;">A. Ringkasan Stok per Jenis Pakaian (Tabel Terpisah)</h4>
    <div class="table-wrap" style="margin-bottom:16px;">
      <table>
        <thead>
          <tr><th>Jenis Pakaian</th><th>Jumlah Item</th><th>Total Stok</th></tr>
        </thead>
        <tbody>
          ${rekapKategori.map((r) => `
            <tr><td>${r.kat}</td><td>${r.jumlahJenis}</td><td>${r.totalStok} pcs</td></tr>
          `).join("")}
        </tbody>
      </table>
    </div>

    <h4 style="margin-bottom:8px;">B. Daftar Transaksi Pesanan (${state.pesanan.length} Transaksi)</h4>
    <div class="table-wrap" style="margin-bottom:12px;">
      <table>
        <thead>
          <tr><th>Kode</th><th>Tanggal</th><th>Pembeli</th><th>Metode Bayar</th><th>Status</th><th>Total</th></tr>
        </thead>
        <tbody>
          ${state.pesanan.length ? state.pesanan.map((o) => `
            <tr>
              <td>${o.kode}</td>
              <td>${o.tanggal}</td>
              <td>${o.pembeli.nama}</td>
              <td>${o.detailMetode}</td>
              <td>${o.status}</td>
              <td>${formatRupiah(o.total)}</td>
            </tr>
          `).join("") : `<tr><td colspan="6" style="text-align:center;">Belum ada transaksi</td></tr>`}
        </tbody>
      </table>
    </div>

    <div style="text-align:right;font-weight:800;font-size:15px;">Total Pendapatan / Omzet: ${formatRupiah(totalOmzet)}</div>

    <div class="report-sign">
      <div class="sign-block">
        <div>Mengetahui,</div>
        <div><strong>Manajer Toko</strong></div>
        <div class="sign-space"></div>
        <div><strong><u>${namaManajer}</u></strong></div>
        <div>NIP: ${nipManajer}</div>
      </div>
    </div>
  `;
}

document.getElementById("searchInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") renderProduk();
});

renderKategori();
renderProduk();
updateUIStatus();