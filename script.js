const dataUrl = "https://raw.githubusercontent.com/ardiansyah1234567890/ARD-store-9/main/data.json";
let accounts = [];

// Ambil data JSON
async function loadData() {
  try {
    const res = await fetch(dataUrl);
    if (!res.ok) throw new Error("Gagal ambil data");
    accounts = await res.json();
    populateGameFilter();
  } catch (e) {
    document.getElementById("accountList").innerHTML = `<p class="error">Gagal memuat data</p>`;
  }
}

// Isi dropdown game
function populateGameFilter() {
  const games = [...new Set(accounts.map(a => a.game))];
  const filter = document.getElementById("gameFilter") || document.getElementById("adminGameFilter");
  filter.innerHTML = games.map(g => `<option value="${g}">${g}</option>`).join("");
  filter.addEventListener("change", () => renderAccounts(filter.value));
  renderAccounts(games[0]);
}

// Tampilkan akun
function renderAccounts(game) {
  const container = document.getElementById("accountList");
  if (!container) return;

  const filtered = accounts.filter(a => a.game === game);
  if (filtered.length === 0) {
    container.innerHTML = `<p class="error">Stock akun sedang habis, tunggu saja admin restock akun🙏</p>`;
    return;
  }

  container.innerHTML = filtered.map(a => `
    <div class="account">
      <h3>${a.title}</h3>
      <p>Rank: ${a.rank} | Level: ${a.level} | Vault: ${a.vault} | Diamond: ${a.diamond}</p>
      <p>Harga: Rp${a.price.toLocaleString()}</p>
      <div>${a.images.map(img => `<img src="${img}" alt="gambar akun">`).join("")}</div>
      <p><a href="https://wa.me/${a.whatsapp}" target="_blank">Hubungi WA</a></p>
    </div>
  `).join("");
}

// Login admin (sederhana)
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", e => {
    e.preventDefault();
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    if (user === "admin" && pass === "1234") {
      document.getElementById("loginForm").style.display = "none";
      document.getElementById("adminPanel").style.display = "block";
      populateGameFilter();
    } else {
      alert("Login gagal!");
    }
  });
}

// Tambah akun (sementara hanya local)
const addForm = document.getElementById("addAccountForm");
if (addForm) {
  addForm.addEventListener("submit", e => {
    e.preventDefault();
    const newAcc = {
      game: document.getElementById("adminGameFilter").value,
      title: document.getElementById("title").value,
      rank: document.getElementById("rank").value,
      level: parseInt(document.getElementById("level").value),
      vault: parseInt(document.getElementById("vault").value),
      diamond: parseInt(document.getElementById("diamond").value),
      price: parseInt(document.getElementById("price").value),
      images: document.getElementById("images").value.split(",").map(s => s.trim()),
      whatsapp: document.getElementById("whatsapp").value
    };
    accounts.push(newAcc);
    alert("Akun baru ditambahkan (hanya lokal, belum tersimpan ke GitHub)");
    addForm.reset();
  });
}

loadData();
