function TrackAspirationPage() {
  return (
    <main>
      <div className="wrap" style={{ maxWidth: "46rem" }}>
        <form
          className="panel"
          action="studentTracking.html"
          method="get"
          style={{ marginTop: "2rem" }}
        >
          <h1 style={{ fontSize: "1.75rem" }}>Lacak aspirasi</h1>
          <div className="row2">
            <div className="field">
              <label htmlFor="tracking-code">Kode pelacakan</label>
              <input
                className="input"
                id="tracking-code"
                name="code"
                value="SK-X7K9P2Q4"
              />
            </div>
            <div className="field">
              <label htmlFor="access-token">Token akses</label>
              <input
                className="input"
                id="access-token"
                name="token"
                type="password"
                value="contoh-token"
              />
            </div>
          </div>
          <div className="actions">
            <button className="btn" type="submit">
              <i data-lucide="search"></i>Lacak aspirasi
            </button>
          </div>
        </form>

        <article
          className="panel"
          style={{ marginTop: "1.5rem" }}
          aria-labelledby="t-title"
        >
          <div className="meta" style={{ justifyContent: "space-between" }}>
            <span className="sub">Detail aspirasi &middot; SK-X7K9P2Q4</span>
            <span className="status s-progress">Diproses</span>
          </div>
          <h2 id="t-title" style={{ marginTop: ".5rem", fontSize: "1.5rem" }}>
            Perbaikan fasilitas toilet sekolah
          </h2>
          <p className="muted">
            Fasilitas Sekolah &middot; dikirim 12 Desember 2026
          </p>

          <section
            className="section"
            aria-labelledby="prog"
            style={{ marginTop: "1.5rem" }}
          >
            <h3 id="prog">Progres</h3>
            <ol className="timeline">
              <li className="done">
                <span className="dot"></span>
                <b>Terkirim</b>
                <span className="muted">Aspirasi berhasil dikirim.</span>
              </li>
              <li className="done">
                <span className="dot"></span>
                <b>Ditinjau</b>
                <span className="muted">Aspirasi sedang diperiksa OSIS.</span>
              </li>
              <li className="done">
                <span className="dot"></span>
                <b>Diproses</b>
                <span className="muted">Sedang ditindaklanjuti.</span>
              </li>
            </ol>
          </section>
          <section className="section" aria-labelledby="resp">
            <h3 id="resp">Respons OSIS</h3>
            <blockquote
              className="reply"
              style={{ marginLeft: "0", marginRight: "0" }}
            >
              <b>Admin OSIS</b>
              <p>
                Aspirasi sudah kami terima dan sedang dikoordinasikan dengan
                pihak terkait.
              </p>
              <span className="sub">12 Desember 2026</span>
            </blockquote>
          </section>
        </article>
      </div>
    </main>
  );
}

export default TrackAspirationPage;
