function AdminLoginPage() {
  return (
    <main className="login">
      <section className="login-side" aria-hidden="false">
        <a
          className="brand"
          href="studentDashboard.html"
          style={{ color: "#fff" }}
        >
          <span
            className="brand-mark"
            style={{ background: "#fff", color: "var(--navy)" }}
          >
            <i data-lucide="megaphone"></i>
          </span>
          Suara Kita
        </a>
        <h1>Setiap aspirasi layak dibaca.</h1>
        <p>
          Kelola aspirasi siswa, perbarui status, dan balas langsung dari satu
          tempat.
        </p>
      </section>
      <section className="login-form" aria-labelledby="login-title">
        <div className="meta" style={{ justifyContent: "space-between" }}>
          <h2 id="login-title" style={{ fontSize: "1.75rem" }}>
            Masuk sebagai admin
          </h2>
          <button
            className="icon-btn theme-btn"
            type="button"
            data-theme-toggle
            aria-label="Ganti tema terang/gelap"
          >
            <i data-lucide="moon" className="i-moon"></i>
            <i data-lucide="sun" className="i-sun"></i>
          </button>
        </div>
        <p className="muted">Halaman ini khusus pengurus OSIS</p>
        <form action="adminDashboard.html">
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              className="input"
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              placeholder="admin@sekolah.sch.id"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              className="input"
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
            />
          </div>
          <button className="btn btn-block" type="submit">
            <i data-lucide="log-in"></i>Login
          </button>
        </form>
        <p className="hint" style={{ marginTop: "1.5rem" }}>
          <a href="studentDashboard.html">Kembali ke halaman siswa</a>
        </p>
      </section>
    </main>
  );
}

export default AdminLoginPage;
