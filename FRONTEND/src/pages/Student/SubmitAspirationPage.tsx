function SubmitAspirationPage() {
  return (
    <main>
      <div className="wrap" style={{ maxWidth: "46rem" }}>
        <form
          className="panel"
          id="aspiration-form"
          action="studentTracking.html"
          style={{ marginTop: "2rem" }}
        >
          <div className="meta" style={{ justifyContent: "space-between" }}>
            <h1 style={{ fontSize: "1.75rem" }}>Kirim aspirasi</h1>
            <span className="sub" id="step-label">
              Langkah 1 dari 2
            </span>
          </div>
          <p className="muted">
            Ceritakan dengan jelas supaya OSIS bisa menindaklanjutinya.
          </p>
          <div
            className="progress"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={2}
            aria-valuenow={1}
            id="progress"
          >
            <span id="progress-bar"></span>
          </div>

          <section className="form-step" id="step-1" aria-labelledby="s1">
            <h2 id="s1">Informasi aspirasi</h2>
            <div className="field">
              <label htmlFor="category">Kategori</label>
              <select className="input" id="category" name="category" required>
                <option value="">Pilih kategori aspirasi</option>
                <option>Kritik dan saran</option>
                <option>Fasilitas sekolah</option>
                <option>Kegiatan OSIS</option>
                <option>Akademik</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="title">Judul aspirasi</label>
              <input
                className="input"
                id="title"
                name="title"
                placeholder="Tulis judul singkat, misalnya: Perbaikan toilet lantai 2"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="description">Deskripsi</label>
              <textarea
                className="input"
                id="description"
                name="description"
                placeholder="Jelaskan aspirasimu selengkapnya: apa masalahnya, di mana, dan apa yang kamu harapkan."
                required
              ></textarea>
              <span className="hint">
                Hindari menulis data pribadi orang lain.
              </span>
            </div>
            <div className="actions">
              <button className="btn btn-block" type="button" data-go="2">
                Lanjut ke identitas pengirim
              </button>
            </div>
          </section>

          <section
            className="form-step"
            id="step-2"
            aria-labelledby="s2"
            hidden
          >
            <h2 id="s2">Identitas pengirim</h2>
            <fieldset className="choices">
              <legend className="sr-only">Pilih salah satu</legend>
              <label className="choice">
                <input
                  type="radio"
                  name="sender"
                  id="id-anonymous"
                  value="anonymous"
                  checked
                />
                <span>
                  <b>Anonim</b>
                  <span className="muted">Identitasmu tidak diminta.</span>
                </span>
              </label>
              <label className="choice">
                <input
                  type="radio"
                  name="sender"
                  id="id-identified"
                  value="identified"
                />
                <span>
                  <b>Dengan identitas</b>
                  <span className="muted">
                    Nama, kelas, dan kontak (opsional).
                  </span>
                </span>
              </label>
            </fieldset>
            <div className="id-fields row2">
              <div className="field">
                <label htmlFor="name">Nama</label>
                <input
                  className="input"
                  id="name"
                  name="name"
                  autoComplete="name"
                />
              </div>
              <div className="field">
                <label htmlFor="className">Kelas</label>
                <input
                  className="input"
                  id="className"
                  name="className"
                  placeholder="Contoh: XI RPL"
                />
              </div>
              <div className="field" style={{ gridColumn: "1/-1" }}>
                <label htmlFor="contact">Kontak (opsional)</label>
                <input
                  className="input"
                  id="contact"
                  name="contact"
                  type="email"
                  placeholder="email@contoh.com"
                />
              </div>
            </div>
            <div className="summary" aria-live="polite">
              <span className="sub">Ringkasan aspirasi</span>
              <b id="sum-title"></b>
              <span className="muted" id="sum-cat"></span>
            </div>
            <div className="actions">
              <button className="btn btn-ghost" type="button" data-go="1">
                Kembali
              </button>
              <button className="btn" type="submit">
                <i data-lucide="send"></i>Kirim aspirasi
              </button>
            </div>
          </section>
        </form>
      </div>
    </main>
  );
}

export default SubmitAspirationPage;
