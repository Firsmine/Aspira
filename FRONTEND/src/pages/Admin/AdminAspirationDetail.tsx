function AdminAspirationDetailPage() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // form submission logic
  };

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
        <h1>Detail Aspirasi</h1>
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
        <a
          className="go"
          href="adminAspirationManagement.html"
          style={{
            display: "inline-flex",
            gap: ".375rem",
            alignItems: "center",
            marginBottom: "1rem",
            fontWeight: "600",
          }}
        >
          <i data-lucide="arrow-left"></i>Kembali ke daftar
        </a>
        <div className="split">
          <div className="stack-lg">
            <article className="panel" aria-labelledby="d-title">
              <div className="meta" style={{ justifyContent: "space-between" }}>
                <span className="sub">SK-X7K9P2Q4</span>
                <span className="status s-review">Ditinjau</span>
              </div>
              <h2
                id="d-title"
                style={{ fontSize: "1.5rem", marginTop: ".5rem" }}
              >
                Perbaikan fasilitas toilet sekolah
              </h2>
              <p className="muted">
                Fasilitas Sekolah &middot; 12 Desember 2026
              </p>
              <h3 style={{ marginTop: "1.5rem" }}>Isi aspirasi</h3>
              <p style={{ marginTop: ".5rem", maxWidth: "60ch" }}>
                Beberapa fasilitas toilet sekolah perlu diperbaiki agar lebih
                nyaman digunakan siswa.
              </p>
            </article>
            <section className="panel" aria-labelledby="sender">
              <h3 id="sender">Informasi pengirim</h3>
              <div className="meta" style={{ marginTop: ".75rem" }}>
                <span className="avatar" aria-hidden="true">
                  A
                </span>
                <div>
                  <b>Andi</b>
                  <br />
                  <span className="muted">
                    XI RPL &middot; andi@example.com
                  </span>
                </div>
              </div>
            </section>
            <section className="panel" aria-labelledby="hist">
              <h3 id="hist">Riwayat status</h3>
              <ol className="timeline">
                <li className="done">
                  <span className="dot"></span>
                  <b>Terkirim</b>
                  <span className="muted">12 Desember 2026</span>
                </li>
                <li className="done">
                  <span className="dot"></span>
                  <b>Ditinjau</b>
                  <span className="muted">12 Desember 2026</span>
                </li>
              </ol>
            </section>
          </div>
          <aside>
            <form
              className="panel"
              aria-labelledby="upd"
              action="adminAspirationDetail.html"
              onSubmit={handleSubmit}
            >
              <h3 id="upd">Perbarui status</h3>
              <div className="field">
                <label htmlFor="status">Status baru</label>
                <select className="input" id="status" name="status">
                  <option value="">Pilih status baru</option>
                  <option>Ditinjau</option>
                  <option>Diproses</option>
                  <option>Selesai</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="response">Respons admin</label>
                <textarea
                  className="input"
                  id="response"
                  name="response"
                  placeholder="Tulis respons untuk siswa"
                ></textarea>
                <span className="hint">
                  Respons ini tampil di halaman pelacakan siswa.
                </span>
              </div>
              <div className="actions">
                <button className="btn btn-block" type="submit">
                  Simpan perubahan
                </button>
              </div>
            </form>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default AdminAspirationDetailPage;
