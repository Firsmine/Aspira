function AdminDashboardPage() {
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
        <h1>Dashboard</h1>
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
        <div className="page-head">
          <p className="muted">
            Selamat datang kembali, Admin. Berikut ringkasan aspirasi hari ini.
          </p>
        </div>
        <section className="stats" aria-label="Statistik aspirasi">
          <div className="stat is-total">
            <strong>128</strong>
            <span>Total aspirasi</span>
          </div>
          <div className="stat">
            <strong>12</strong>
            <span>Baru</span>
          </div>
          <div className="stat">
            <strong>18</strong>
            <span>Diproses</span>
          </div>
          <div className="stat">
            <strong>85</strong>
            <span>Selesai</span>
          </div>
        </section>
        <div className="grid-2" style={{ marginTop: "2.5rem" }}>
          <section aria-labelledby="recent">
            <div
              className="meta"
              style={{ justifyContent: "space-between", marginBottom: "1rem" }}
            >
              <h2 id="recent">Aspirasi terbaru</h2>
              <a className="go" href="adminAspirationManagement.html">
                Lihat semua
              </a>
            </div>
            <div className="list">
              <div className="item" style={{ gridTemplateColumns: "1fr auto" }}>
                <div>
                  <h3>Perbaikan toilet</h3>
                  <span className="rec">Fasilitas Sekolah</span>
                </div>
                <span className="status s-review">Ditinjau</span>
              </div>
              <div className="item" style={{ gridTemplateColumns: "1fr auto" }}>
                <div>
                  <h3>Kegiatan className meeting</h3>
                  <span className="rec">Kegiatan OSIS</span>
                </div>
                <span className="status s-done">Selesai</span>
              </div>
              <div className="item" style={{ gridTemplateColumns: "1fr auto" }}>
                <div>
                  <h3>Kipas angin kelas XI RPL sering mati</h3>
                  <span className="rec">Fasilitas Sekolah</span>
                </div>
                <span className="status s-new">Baru</span>
              </div>
            </div>
          </section>
          <section className="panel" aria-labelledby="bycat">
            <h2 id="bycat">Aspirasi per kategori</h2>
            <div className="bars">
              <div className="bar">
                <span>Fasilitas</span>
                <i style={{ "--w": "44%" } as React.CSSProperties}></i>
                <b>56</b>
              </div>
              <div className="bar">
                <span>Kegiatan OSIS</span>
                <i style={{ "--w": "27%" } as React.CSSProperties}></i>
                <b>35</b>
              </div>
              <div className="bar">
                <span>Akademik</span>
                <i style={{ "--w": "18%" } as React.CSSProperties}></i>
                <b>23</b>
              </div>
              <div className="bar">
                <span>Kritik dan saran</span>
                <i style={{ "--w": "10%" } as React.CSSProperties}></i>
                <b>14</b>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboardPage;
