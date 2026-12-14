import { Link } from "react-router-dom";

function StudentFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          <b>Aspira</b> &ndash; platform aspirasi siswa untuk OSIS.
        </p>
        <p>
          <Link to="/">Tentang Suara Kita</Link> &nbsp;{" "}
          <Link to="/#faq">FAQ</Link> &nbsp;{" "}
          <a href="mailto:osis@sekolah.sch.id">Hubungi OSIS</a>
        </p>
      </div>
    </footer>
  );
}
export default StudentFooter;
