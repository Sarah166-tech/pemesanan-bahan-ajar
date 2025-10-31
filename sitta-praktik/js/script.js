document.getElementById("loginForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const user = dataPengguna.find(u => u.email === email && u.password === password);
 if (user) {
  localStorage.setItem("user", JSON.stringify(user));
  showModal("Login Berhasil", 'Selamat datang, ${user.nama}!');
  setTimeout(() => (window.location.href = "dashboard.html"), 1500);
} else {
  showModal("Login Gagal", "Email atau password salah!");
}
});

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const closeModal = document.getElementById("closeModal");

function showModal(title, message) {
  modalTitle.textContent = title;
  modalBody.textContent = message;
  modal.classList.remove("hidden");
  modal.style.opacity = 0;
  modal.style.transition = "opacity 0.4s ease";
  setTimeout(() => (modal.style.opacity = 1), 10);
}

closeModal?.addEventListener("click", () => {
  modal.style.opacity = 0;
  setTimeout(() => modal.classList.add("hidden"), 300);
});

document.getElementById("forgot")?.addEventListener("click", () => {
  showModal("Lupa Password", "Silakan hubungi admin UT untuk reset password.");
});

document.getElementById("register")?.addEventListener("click", () => {
  showModal("Pendaftaran", "Akun baru hanya dapat dibuat oleh admin.");
});

document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const greeting = document.getElementById("greeting");
  const userInfo = document.getElementById("userInfo");

  if (greeting && user) {
    const hour = new Date().getHours();
    let greetText = "Selamat datang";
    let bgColor = "#2b6cb0";

    if (hour >= 4 && hour < 11) {
      greetText = "Selamat pagi";
      bgColor = "#f6e05e";
    } else if (hour >= 11 && hour < 15) {
      greetText = "Selamat siang";
      bgColor = "#63b3ed";
    } else if (hour >= 15 && hour < 19) {
      greetText = "Selamat sore";
      bgColor = "#ed8936";
    } else {
      greetText = "Selamat malam";
      bgColor = "#2c5282";
    }

    greeting.textContent = 'Selamat malam, Rina!';
    userInfo.textContent = 'Selamat datang di Sistem Pemesanan Bahan Ajar - Universitas Terbuka';

    greeting.style.opacity = 0;
    userInfo.style.opacity = 0;
    setTimeout(() => {
      greeting.style.transition = "opacity 1s ease";
      userInfo.style.transition = "opacity 1s ease";
      greeting.style.opacity = 1;
      userInfo.style.opacity = 1;
    }, 300);

    const header = document.querySelector("header");
    if (header) {
      header.style.transition = "background-color 1s ease";
      header.style.backgroundColor = bgColor;
    }
  }

  document.getElementById("laporanBtn")?.addEventListener("click", () =>
    document.getElementById("laporanModal").classList.remove("hidden")
  );
  document.getElementById("closeLaporan")?.addEventListener("click", () =>
    document.getElementById("laporanModal").classList.add("hidden")
  );

  document.getElementById("historiBtn")?.addEventListener("click", () =>
    document.getElementById("historiModal").classList.remove("hidden")
  );
  document.getElementById("closeHistori")?.addEventListener("click", () =>
    document.getElementById("historiModal").classList.add("hidden")
  );
});

document.getElementById("btnCari")?.addEventListener("click", () => {
  const nomor = document.getElementById("nomorDO").value.trim();
  const hasil = document.getElementById("hasilTracking");
  const data = dataTracking[nomor];

  if (data) {
    hasil.classList.remove("hidden");
    document.getElementById("nama").textContent = data.nama;
    document.getElementById("status").textContent = data.status;
    document.getElementById("ekspedisi").textContent = data.ekspedisi;
    document.getElementById("tanggal").textContent = data.tanggalKirim;
    document.getElementById("paket").textContent = data.paket;
    document.getElementById("total").textContent = data.total;

    const list = document.getElementById("perjalananList");
    list.innerHTML = "";
    data.perjalanan.forEach(p => {
      const li = document.createElement("li");
      li.textContent = '2025-08-25 10:12:20— Penerimaan di Loket: TANGERANG SELATAN. Pengirim: Universitas Terbuka';
      list.appendChild(li);
    });
  } else {
    showModal("Tracking", "Nomor DO tidak ditemukan!");
    hasil.classList.add("hidden");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const tbody = document.querySelector("#tabelStok tbody");
  if (!tbody) return;

  const renderTable = () => {
    tbody.innerHTML = "";
    dataBahanAjar.forEach(b => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${b.kodeLokasi}</td>
        <td>${b.kodeBarang}</td>
        <td>${b.namaBarang}</td>
        <td>${b.jenisBarang}</td>
        <td>${b.edisi}</td>
        <td>${b.stok}</td>
        <td><img src="${b.cover}" width="60"></td>
      `;
      tbody.appendChild(row);
    });
  };
  renderTable();

  document.getElementById("formTambah")?.addEventListener("submit", e => {
    e.preventDefault();
    const newItem = {
      kodeLokasi: kodeLokasi.value,
      kodeBarang: kodeBarang.value,
      namaBarang: namaBarang.value,
      jenisBarang: jenisBarang.value,
      edisi: edisi.value,
      stok: parseInt(stok.value),
      cover: cover.value || "img/default.jpg"
    };
    dataBahanAjar.push(newItem);
    renderTable();
    e.target.reset();
    showModal("Berhasil", "Data baru berhasil ditambahkan!");
  });
});