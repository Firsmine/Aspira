function AdminAspirationManagementPage() {
  return (
    <div className="app-main">
      <header className="topbar">
        <button
          className="icon-btn menu-btn"
          type="button"
          data-menu-toggle
          aria-label="Buka menu"
          aria-controls="main-nav"
          aria-expanded="false"
        >
          <i data-lucide="menu"></i>
        </button>
        <h1>Aspirasi</h1>
        <button
          className="icon-btn theme-btn"
          type="button"
          data-theme-toggle
          aria-label="Ganti tema terang/gelap"
        >
          <i data-lucide="moon" className="i-moon"></i>
          <i data-lucide="sun" className="i-sun"></i>
        </button>
      </header>
      <main className="content">
        <div
          className="meta"
          style={{ justifyContent: "space-between", marginBottom: "1rem" }}
        >
          <p className="muted">Cari dan kelola aspirasi yang masuk.</p>
          <span className="rec">128 aspirasi</span>
        </div>
        <div className="toolbar">
          <div className="search">
            <i data-lucide="search" className="icon"></i>
            <label className="sr-only" htmlFor="q">
              Cari aspirasi
            </label>
            <input
              className="input"
              id="q"
              type="search"
              placeholder="Cari judul atau kode pelacakan"
            />
          </div>
          <div className="tabs" role="group" aria-label="Filter status">
            <button
              className="tab"
              type="button"
              data-filter="all"
              aria-pressed="true"
            >
              Semua
            </button>
            <button
              className="tab"
              type="button"
              data-filter="new"
              aria-pressed="false"
            >
              Baru
            </button>
            <button
              className="tab"
              type="button"
              data-filter="review"
              aria-pressed="false"
            >
              Ditinjau
            </button>
            <button
              className="tab"
              type="button"
              data-filter="progress"
              aria-pressed="false"
            >
              Diproses
            </button>
            <button
              className="tab"
              type="button"
              data-filter="done"
              aria-pressed="false"
            >
              Selesai
            </button>
          </div>
        </div>
        <section
          className="list"
          id="aspiration-list"
          aria-label="Daftar aspirasi"
        >
          <article className="item" data-status="review">
            <div>
              <h3>Perbaikan fasilitas toilet</h3>
              <span className="rec">SK-X7K9P2 &middot; Fasilitas Sekolah</span>
            </div>
            <span className="status s-review">Ditinjau</span>
            <a className="go" href="adminAspirationDetail.html">
              Lihat detail <i data-lucide="arrow-right"></i>
            </a>
          </article>
          <article className="item" data-status="progress">
            <div>
              <h3>Usulan kegiatan sekolah</h3>
              <span className="rec">SK-A8D4K1 &middot; Kegiatan OSIS</span>
            </div>
            <span className="status s-progress">Diproses</span>
            <a className="go" href="adminAspirationDetail.html">
              Lihat detail <i data-lucide="arrow-right"></i>
            </a>
          </article>
          <article className="item" data-status="done">
            <div>
              <h3>Apresiasi kegiatan OSIS</h3>
              <span className="rec">SK-P3N6M2 &middot; Apresiasi</span>
            </div>
            <span className="status s-done">Selesai</span>
            <a className="go" href="adminAspirationDetail.html">
              Lihat detail <i data-lucide="arrow-right"></i>
            </a>
          </article>
          <article className="item" data-status="new">
            <div>
              <h3>Kipas angin kelas XI RPL sering mati</h3>
              <span className="rec">SK-M2Q8T5 &middot; Fasilitas Sekolah</span>
            </div>
            <span className="status s-new">Baru</span>
            <a className="go" href="adminAspirationDetail.html">
              Lihat detail <i data-lucide="arrow-right"></i>
            </a>
          </article>
          <article className="item" data-status="new">
            <div>
              <h3>Jadwal remedial bentrok dengan ekskul</h3>
              <span className="rec">SK-H5V1C9 &middot; Akademik</span>
            </div>
            <span className="status s-new">Baru</span>
            <a className="go" href="adminAspirationDetail.html">
              Lihat detail <i data-lucide="arrow-right"></i>
            </a>
          </article>
          <article className="item" data-status="progress">
            <div>
              <h3>Wi-Fi perpustakaan lambat saat istirahat</h3>
              <span className="rec">SK-L9R3W7 &middot; Fasilitas Sekolah</span>
            </div>
            <span className="status s-progress">Diproses</span>
            <a className="go" href="adminAspirationDetail.html">
              Lihat detail <i data-lucide="arrow-right"></i>
            </a>
          </article>
        </section>
      </main>
    </div>
  );
}
export default AdminAspirationManagementPage;
