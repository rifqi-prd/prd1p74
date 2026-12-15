// ============================================================================
// 1. DATA DUMMY & KONFIGURASI AWAL
// ============================================================================

const FALLBACK_IMAGE_URL = "https://placehold.co/600x400";
const DUMMY_STORAGE_KEY = "futsal_explorer_dummy_portfolios";
const DUMMY_SESSION_KEY = "futsal_explorer_dummy_session";

// TODO: INTEGRASI SUPABASE - Isi dengan URL Project dan Anon Key dari dashboard Supabase Anda
const SUPABASE_URL = "https://yhjnuitwldpmnskpbhfm.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_yezkywH54J6Xzpq0HPSTnw_a--WUkOm";

const DUMMY_PORTFOLIOS = [
  {
    id: "11111111-1111-4111-8111-111111111101",
    title: "Mengenal Peraturan Dasar Permainan Futsal",
    category: "Peraturan",
    summary:
      "Ringkasan aturan inti futsal mulai dari jumlah pemain, durasi pertandingan, hingga sistem pelanggaran dan kartu.",
    content:
      "Futsal dimainkan oleh dua tim yang masing-masing terdiri dari 5 pemain di lapangan, termasuk 1 penjaga gawang. Durasi pertandingan resmi adalah 2 x 20 menit waktu bersih dengan jeda istirahat maksimal 15 menit.\n\nBerbeda dengan sepak bola lapangan besar, futsal menggunakan bola berukuran lebih kecil (ukuran 4) dengan pantulan rendah agar kontrol bola lebih presisi di ruang terbatas. Pergantian pemain bersifat bebas (flying substitution) tanpa harus menunggu permainan berhenti, selama dilakukan melalui zona pergantian.\n\nSelain itu, setiap tim memiliki batas 5 pelanggaran tim (team fouls) per babak. Pelanggaran keenam dan seterusnya akan menghasilkan tendangan bebas langsung dari titik penalti kedua tanpa pagar betis.",
    image_url: "",
    created_at: "2026-12-10T08:00:00Z",
  },
  {
    id: "11111111-1111-4111-8111-111111111102",
    title: "Teknik Dasar Passing dan Kontrol Telapak Kaki",
    category: "Teknik Dasar",
    summary:
      "Panduan latihan mengumpan akurat dan menghentikan bola menggunakan telapak kaki (sole control) yang wajib dikuasai pemula.",
    content:
      "Di lapangan futsal yang ukurannya lebih sempit, kecepatan aliran bola dan kontrol rapat menjadi kunci utama permainan. Salah satu teknik paling khas adalah sole control, yaitu menghentikan dan menggulirkan bola menggunakan telapak sepatu.\n\nUntuk melakukan passing yang akurat:\n1. Posisikan kaki tumpu sejajar di samping bola.\n2. Gunakan kaki bagian dalam untuk umpan mendatar yang terarah.\n3. Ikuti gerakan ayunan kaki (follow through) agar laju bola tetap stabil.\n\nLatihan rutin bersama teman satu tim dengan pola segitiga sederhana sangat efektif meningkatkan sentuhan pertama (first touch) dan kesadaran posisi di lapangan.",
    image_url: "",
    created_at: "2026-12-12T10:30:00Z",
  },
  {
    id: "11111111-1111-4111-8111-111111111103",
    title: "Manfaat Futsal bagi Kerja Sama Tim dan Kebugaran",
    category: "Pengalaman & Manfaat",
    summary:
      "Catatan pengalaman berlatih futsal rutin untuk menjaga stamina, komunikasi tim, serta sportivitas di dalam dan luar lapangan.",
    content:
      "Bermain futsal bukan sekadar mengejar kemenangan, tetapi juga sarana melatih fisik dan karakter. Intensitas permainan yang cepat membantu meningkatkan daya tahan kardiovaskular, kelincahan kaki, serta refleks pengambilan keputusan.\n\nDari sisi non-teknis, futsal mengajarkan pentingnya komunikasi antar-pemain—seperti memberi tahu rekan saat ada lawan menekan dari belakang—serta rasa saling percaya dalam bertahan dan menyerang.\n\nNilai kedisiplinan dan sportivitas yang terbangun saat latihan rutin juga sangat membantu dalam menjaga fokus saat belajar pemrograman dan mengerjakan proyek di SMK.",
    image_url: "",
    created_at: "2026-12-14T15:00:00Z",
  },
];

// ============================================================================
// 2. INISIALISASI CLIENT SUPABASE & MODE DUMMY
// ============================================================================

function isSupabaseConfigured() {
  return (
    typeof window.supabase !== "undefined" &&
    SUPABASE_URL !== "https://YOUR_PROJECT_ID.supabase.co" &&
    SUPABASE_ANON_KEY !== "YOUR_SUPABASE_ANON_KEY" &&
    SUPABASE_URL.startsWith("https://")
  );
}

const supabaseClient = isSupabaseConfigured()
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

function getDummyPortfolios() {
  try {
    const saved = localStorage.getItem(DUMMY_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn("Gagal membaca localStorage dummy, menggunakan data awal:", err);
  }
  return [...DUMMY_PORTFOLIOS];
}

function saveDummyPortfolios(items) {
  try {
    localStorage.setItem(DUMMY_STORAGE_KEY, JSON.stringify(items));
  } catch (err) {
    console.warn("Gagal menyimpan ke localStorage dummy:", err);
  }
}

// ============================================================================
// 3. FUNGSI ASYNC DATA & AUTENTIKASI (SIAP INTEGRASI SUPABASE)
// ============================================================================

async function fetchPortfolios() {
  // TODO: INTEGRASI SUPABASE - Ambil seluruh data dari tabel "portfolios"
  if (supabaseClient) {
    const { data, error } = await supabaseClient
      .from("portfolios")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      throw new Error(error.message);
    }
    return data || [];
  }

  // Fallback mode dummy untuk pengujian awal tanpa koneksi database
  return getDummyPortfolios().sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );
}

async function createPortfolio(payload) {
  // TODO: INTEGRASI SUPABASE - Simpan konten baru ke tabel "portfolios"
  if (supabaseClient) {
    const { data, error } = await supabaseClient
      .from("portfolios")
      .insert([payload])
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }
    return data;
  }

  // Simulasi simpan pada mode dummy
  const items = getDummyPortfolios();
  const newItem = {
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `dummy-${Date.now()}`,
    title: payload.title,
    category: payload.category,
    summary: payload.summary,
    content: payload.content,
    image_url: payload.image_url || "",
    created_at: new Date().toISOString(),
  };

  items.unshift(newItem);
  saveDummyPortfolios(items);
  return newItem;
}

async function deletePortfolio(id) {
  // TODO: INTEGRASI SUPABASE - Hapus data berdasarkan id dari tabel "portfolios"
  if (supabaseClient) {
    const { error } = await supabaseClient
      .from("portfolios")
      .delete()
      .eq("id", id);

    if (error) {
      throw new Error(error.message);
    }
    return true;
  }

  // Simulasi hapus pada mode dummy
  const filtered = getDummyPortfolios().filter((item) => item.id !== id);
  saveDummyPortfolios(filtered);
  return true;
}

async function checkAuthSession() {
  // TODO: INTEGRASI SUPABASE - Periksa sesi autentikasi Supabase
  if (supabaseClient) {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) {
      console.error("Gagal memeriksa sesi Supabase:", error.message);
      return null;
    }
    return data.session;
  }

  // Simulasi pengecekan sesi dummy
  try {
    const rawSession = sessionStorage.getItem(DUMMY_SESSION_KEY);
    return rawSession ? JSON.parse(rawSession) : null;
  } catch (err) {
    return null;
  }
}

async function loginAdmin(email, password) {
  // TODO: INTEGRASI SUPABASE - Autentikasi admin dengan signInWithPassword
  if (supabaseClient) {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new Error(error.message);
    }
    return data.session;
  }

  // Simulasi login dummy sederhana
  const trimmedEmail = email.trim();
  if (!trimmedEmail || !trimmedEmail.includes("@")) {
    throw new Error("Masukkan alamat email yang valid.");
  }
  if (!password || password.length < 6) {
    throw new Error("Password minimal 6 karakter.");
  }

  const dummySession = {
    user: { email: trimmedEmail },
    loggedInAt: new Date().toISOString(),
  };
  sessionStorage.setItem(DUMMY_SESSION_KEY, JSON.stringify(dummySession));
  return dummySession;
}

async function logoutAdmin() {
  // TODO: INTEGRASI SUPABASE - Keluar dari sesi Supabase
  if (supabaseClient) {
    const { error } = await supabaseClient.auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
    return;
  }

  sessionStorage.removeItem(DUMMY_SESSION_KEY);
}

// ============================================================================
// 4. UTILITAS UI & FALLBACK GAMBAR
// ============================================================================

function applyImageWithFallback(imgElement, rawUrl, altText) {
  const cleanUrl = rawUrl ? rawUrl.trim() : "";
  imgElement.alt = altText || "Gambar karya futsal";
  imgElement.onerror = () => {
    if (imgElement.src !== FALLBACK_IMAGE_URL) {
      imgElement.src = FALLBACK_IMAGE_URL;
    }
  };
  imgElement.src = cleanUrl || FALLBACK_IMAGE_URL;
}

function formatDate(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function showFeedbackMessage(element, message, type) {
  if (!element) return;
  element.textContent = message;
  element.classList.remove("hidden", "error", "success");
  if (type) {
    element.classList.add(type);
  }
}

function hideFeedbackMessage(element) {
  if (!element) return;
  element.textContent = "";
  element.classList.add("hidden");
  element.classList.remove("error", "success");
}

// ============================================================================
// 5. LOGIKA HALAMAN PUBLIK (index.html)
// ============================================================================

function openDetailModal(item) {
  const modal = document.getElementById("detail-modal");
  const modalImage = document.getElementById("modal-image");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalDate = document.getElementById("modal-date");
  const modalContent = document.getElementById("modal-content");

  if (!modal) return;

  if (modalImage) {
    applyImageWithFallback(modalImage, item.image_url, item.title);
  }
  if (modalCategory) {
    modalCategory.textContent = item.category || "Umum";
  }
  if (modalTitle) {
    modalTitle.textContent = item.title || "Tanpa Judul";
  }
  if (modalDate) {
    modalDate.textContent = formatDate(item.created_at);
  }
  if (modalContent) {
    modalContent.textContent = item.content || item.summary || "";
  }

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeDetailModal() {
  const modal = document.getElementById("detail-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

function renderPortfolioGrid(items) {
  const grid = document.getElementById("portfolio-grid");
  if (!grid) return;

  grid.innerHTML = "";

  if (!items.length) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-state";
    emptyMessage.textContent = "Belum ada karya atau artikel yang ditambahkan.";
    grid.appendChild(emptyMessage);
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "portfolio-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Baca detail ${item.title}`);

    const thumb = document.createElement("div");
    thumb.className = "portfolio-card-thumb";

    const img = document.createElement("img");
    img.className = "portfolio-card-image";
    applyImageWithFallback(img, item.image_url, item.title);
    thumb.appendChild(img);

    const body = document.createElement("div");
    body.className = "portfolio-card-body";

    const badge = document.createElement("span");
    badge.className = "category-badge";
    badge.textContent = item.category || "Umum";

    const title = document.createElement("h3");
    title.className = "portfolio-card-title";
    title.textContent = item.title || "Tanpa Judul";

    const summary = document.createElement("p");
    summary.className = "portfolio-card-summary";
    summary.textContent = item.summary || "";

    const cta = document.createElement("span");
    cta.className = "portfolio-card-cta";
    cta.textContent = "Baca Selengkapnya →";

    body.appendChild(badge);
    body.appendChild(title);
    body.appendChild(summary);
    body.appendChild(cta);

    card.appendChild(thumb);
    card.appendChild(body);

    card.addEventListener("click", () => openDetailModal(item));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDetailModal(item);
      }
    });

    grid.appendChild(card);
  });
}

async function initPublicPage() {
  const portfolioGrid = document.getElementById("portfolio-grid");
  if (!portfolioGrid) return;

  try {
    const items = await fetchPortfolios();
    renderPortfolioGrid(items);
  } catch (error) {
    portfolioGrid.innerHTML = "";
    const errorEl = document.createElement("p");
    errorEl.className = "empty-state";
    errorEl.textContent = `Gagal memuat galeri: ${error.message}`;
    portfolioGrid.appendChild(errorEl);
  }

  const modalCloseBtn = document.getElementById("modal-close-btn");
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeDetailModal);
  }

  const modalBackdrop = document.getElementById("modal-backdrop");
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", closeDetailModal);
  }

  document.addEventListener("keydown", (event) => {
    const modal = document.getElementById("detail-modal");
    if (event.key === "Escape" && modal && !modal.classList.contains("hidden")) {
      closeDetailModal();
    }
  });

  const socialHandleBtn = document.getElementById("social-handle-btn");
  if (socialHandleBtn) {
    socialHandleBtn.addEventListener("click", async () => {
      const handle = socialHandleBtn.dataset.handle || "prd1p74";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(handle);
          socialHandleBtn.textContent = `Disalin: @${handle}`;
          setTimeout(() => {
            socialHandleBtn.textContent = `@${handle}`;
          }, 1800);
        }
      } catch (err) {
        console.warn("Clipboard tidak tersedia:", err);
      }
    });
  }
}

// ============================================================================
// 6. LOGIKA HALAMAN ADMIN / MINI CMS (admin.html)
// ============================================================================

function toggleAdminView(isLoggedIn) {
  const loginSection = document.getElementById("login-section");
  const cmsDashboard = document.getElementById("cms-dashboard");
  const logoutBtn = document.getElementById("logout-btn");

  if (loginSection) {
    loginSection.classList.toggle("hidden", isLoggedIn);
  }
  if (cmsDashboard) {
    cmsDashboard.classList.toggle("hidden", !isLoggedIn);
  }
  if (logoutBtn) {
    logoutBtn.classList.toggle("hidden", !isLoggedIn);
  }
}

async function renderAdminContentList() {
  const listContainer = document.getElementById("admin-content-list");
  const countEl = document.getElementById("cms-total-count");
  if (!listContainer) return;

  listContainer.innerHTML = "";

  try {
    const items = await fetchPortfolios();

    if (countEl) {
      countEl.textContent = `${String(items.length).padStart(2, "0")} ARTIKEL`;
    }

    if (!items.length) {
      const emptyEl = document.createElement("p");
      emptyEl.className = "empty-state";
      emptyEl.textContent = "Belum ada konten tersimpan.";
      listContainer.appendChild(emptyEl);
      return;
    }

    items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "admin-list-item";

      const info = document.createElement("div");
      info.className = "admin-item-info";

      const badge = document.createElement("span");
      badge.className = "category-badge";
      badge.textContent = item.category || "Umum";

      const title = document.createElement("h3");
      title.textContent = item.title || "Tanpa Judul";

      const summary = document.createElement("p");
      summary.textContent = item.summary || "";

      info.appendChild(badge);
      info.appendChild(title);
      info.appendChild(summary);

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn btn-slate";
      deleteBtn.textContent = "Hapus";
      deleteBtn.addEventListener("click", async () => {
        const confirmed = window.confirm(
          `Yakin ingin menghapus konten "${item.title}"?`
        );
        if (!confirmed) return;

        deleteBtn.disabled = true;
        try {
          await deletePortfolio(item.id);
          await renderAdminContentList();
        } catch (error) {
          window.alert(`Gagal menghapus konten: ${error.message}`);
          deleteBtn.disabled = false;
        }
      });

      row.appendChild(info);
      row.appendChild(deleteBtn);
      listContainer.appendChild(row);
    });
  } catch (error) {
    const errorEl = document.createElement("p");
    errorEl.className = "empty-state";
    errorEl.textContent = `Gagal memuat daftar konten: ${error.message}`;
    listContainer.appendChild(errorEl);
  }
}

async function initAdminPage() {
  const loginSection = document.getElementById("login-section");
  const cmsDashboard = document.getElementById("cms-dashboard");
  if (!loginSection || !cmsDashboard) return;

  const loginHint = document.getElementById("login-demo-hint");
  if (loginHint && isSupabaseConfigured()) {
    loginHint.classList.add("hidden");
  }

  // Auth Guard: periksa sesi login terlebih dahulu
  const session = await checkAuthSession();
  const isLoggedIn = Boolean(session);
  toggleAdminView(isLoggedIn);

  if (isLoggedIn) {
    await renderAdminContentList();
  }

  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const emailInput = document.getElementById("login-email");
      const passwordInput = document.getElementById("login-password");
      const loginError = document.getElementById("login-error");
      const submitBtn = document.getElementById("login-submit-btn");

      if (!emailInput || !passwordInput) return;

      hideFeedbackMessage(loginError);
      if (submitBtn) submitBtn.disabled = true;

      try {
        await loginAdmin(emailInput.value, passwordInput.value);
        loginForm.reset();
        toggleAdminView(true);
        await renderAdminContentList();
      } catch (error) {
        showFeedbackMessage(loginError, error.message, "error");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      try {
        await logoutAdmin();
        toggleAdminView(false);
      } catch (error) {
        window.alert(`Gagal logout: ${error.message}`);
      }
    });
  }

  const addContentForm = document.getElementById("add-content-form");
  if (addContentForm) {
    addContentForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const titleInput = document.getElementById("content-title");
      const categoryInput = document.getElementById("content-category");
      const imageUrlInput = document.getElementById("content-image-url");
      const summaryInput = document.getElementById("content-summary");
      const bodyInput = document.getElementById("content-body");
      const feedbackEl = document.getElementById("form-feedback");
      const submitBtn = document.getElementById("add-content-btn");

      if (
        !titleInput ||
        !categoryInput ||
        !imageUrlInput ||
        !summaryInput ||
        !bodyInput
      ) {
        return;
      }

      const title = titleInput.value.trim();
      const category = categoryInput.value.trim();
      const image_url = imageUrlInput.value.trim();
      const summary = summaryInput.value.trim();
      const content = bodyInput.value.trim();

      if (!title || !category || !summary || !content) {
        showFeedbackMessage(
          feedbackEl,
          "Judul, kategori, ringkasan singkat, dan isi lengkap wajib diisi.",
          "error"
        );
        return;
      }

      hideFeedbackMessage(feedbackEl);
      if (submitBtn) submitBtn.disabled = true;

      try {
        await createPortfolio({
          title,
          category,
          image_url,
          summary,
          content,
        });
        addContentForm.reset();
        showFeedbackMessage(
          feedbackEl,
          "Konten baru berhasil disimpan.",
          "success"
        );
        await renderAdminContentList();
      } catch (error) {
        showFeedbackMessage(
          feedbackEl,
          `Gagal menyimpan konten: ${error.message}`,
          "error"
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
}

// ============================================================================
// 7. ENTRY POINT APLIKASI
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("portfolio-grid")) {
    initPublicPage();
  }
  if (document.getElementById("login-section")) {
    initAdminPage();
  }
});
