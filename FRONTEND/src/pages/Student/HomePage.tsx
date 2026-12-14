function HomePage() {
  return (
    <main>
      <div className="wrap">
        <section className="hero" aria-labelledby="hero-title">
          <div>
            <p className="sub">Platform aspirasi siswa</p>
            <h1 id="hero-title">Suaramu menentukan arah sekolah.</h1>
            <p className="lead">
              Sampaikan aspirasi, kritik, dan saran untuk lingkungan sekolah
              yang lebih baik. Tanpa akun, tanpa ribet.
            </p>
            <a className="btn" href="studentForm.html">
              <i data-lucide="plus"></i>Kirim aspirasi
            </a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="slip slip-a">
              <b>Perbaikan fasilitas toilet</b>
              <span className="muted">Fasilitas Sekolah</span>
            </div>
            <div className="slip slip-b">
              <span className="status s-progress">Diproses</span>
              <b>SK-X7K9P2Q4</b>
              <span className="muted">
                OSIS sedang berkoordinasi dengan pihak terkait.
              </span>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="how-title">
          <h2 id="how-title">Bagaimana cara kerja Suara Kita?</h2>
          <ol className="flow">
            <li>
              <span className="n">1</span>
              <h3>Kirim</h3>
              <p className="muted">
                Tulis aspirasimu, anonim atau dengan identitas.
              </p>
            </li>
            <li>
              <span className="n">2</span>
              <h3>Diproses</h3>
              <p className="muted">
                Pengurus OSIS membaca dan meninjau setiap aspirasi.
              </p>
            </li>
            <li>
              <span className="n">3</span>
              <h3>Ditindaklanjuti</h3>
              <p className="muted">
                Pantau hasilnya kapan saja dengan kode pelacakan.
              </p>
            </li>
          </ol>
        </section>

        <section className="section" aria-labelledby="track-title">
          <form className="panel" action="studentTracking.html" method="get">
            <h2 id="track-title">Sudah mengirim aspirasi?</h2>
            <p className="muted">
              Masukkan kode pelacakan dan token akses untuk melihat
              perkembangannya.
            </p>
            <div className="row2">
              <div className="field">
                <label htmlFor="tracking-code">Kode pelacakan</label>
                <input
                  className="input"
                  id="tracking-code"
                  name="code"
                  placeholder="Contoh: SK-X7K9P2Q4"
                  autoComplete="off"
                />
              </div>
              <div className="field">
                <label htmlFor="access-token">Token akses</label>
                <input
                  className="input"
                  id="access-token"
                  name="token"
                  type="password"
                  autoComplete="off"
                />
              </div>
            </div>
            <div className="actions">
              <button className="btn btn-block" type="submit">
                <i data-lucide="search"></i>Lacak aspirasi
              </button>
            </div>
          </form>
        </section>

        <section className="section" aria-labelledby="cat-title">
          <h2 id="cat-title">Kategori aspirasi</h2>
          <ul className="cats">
            <li>
              <a href="studentForm.html">
                <i data-lucide="lightbulb"></i>Kritik dan saran
              </a>
            </li>
            <li>
              <a href="studentForm.html">
                <i data-lucide="school"></i>Fasilitas sekolah
              </a>
            </li>
            <li>
              <a href="studentForm.html">
                <i data-lucide="calendar-days"></i>Kegiatan OSIS
              </a>
            </li>
            <li>
              <a href="studentForm.html">
                <i data-lucide="book-open"></i>Akademik
              </a>
            </li>
          </ul>
        </section>

        <section className="section" id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Pertanyaan yang sering diajukan</h2>
          <div className="stack">
            <details className="panel">
              <summary>
                <b>Apakah aku harus punya akun?</b>
              </summary>
              <p className="muted">
                Tidak. Kamu bisa langsung mengirim aspirasi tanpa mendaftar atau
                login.
              </p>
            </details>
            <details className="panel">
              <summary>
                <b>Apakah identitasku akan diketahui OSIS?</b>
              </summary>
              <p className="muted">
                Hanya jika kamu memilih mengirim dengan identitas. Pada mode
                anonim, nama dan kelas tidak diminta.
              </p>
            </details>
            <details className="panel">
              <summary>
                <b>Bagaimana cara melihat perkembangan aspirasiku?</b>
              </summary>
              <p className="muted">
                Simpan kode pelacakan dan token akses yang muncul setelah
                mengirim, lalu masukkan di halaman Lacak aspirasi.
              </p>
            </details>
          </div>
        </section>
      </div>
    </main>
  );
}

export default HomePage;
