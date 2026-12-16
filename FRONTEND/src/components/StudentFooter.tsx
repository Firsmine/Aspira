import { Link } from "react-router-dom";

function StudentFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          <b>Aspira</b> &ndash; platform aspirasi siswa untuk OSIS.
        </p>
        <p>
          <Link to="/">Tentang Aspira</Link> &nbsp; <Link to="/#faq">FAQ</Link>{" "}
          &nbsp;{" "}
          <a href="https://www.instagram.com/osissmkn3bjb/" target="_blank">
            Hubungi OSIS
          </a>
        </p>
      </div>
    </footer>
  );
}
export default StudentFooter;
