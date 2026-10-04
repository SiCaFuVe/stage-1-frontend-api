import "./Footer.css";
import githubIcon from "../../assets/github.png";
import linkedinIcon from "../../assets/linkedIn.svg";

function Footer() {
  return (
    <footer className="footer">
      <p className="footer__copyright">© 2026 Supersite, Powered by News API</p>

      <div className="footer__links">
        <a className="footer__link" href="/">
          Home
        </a>

        <a className="footer__link" href="https://tripleten.com">
          TripleTen
        </a>

        <a className="footer__social" href="https://github.com/SiCaFuVe">
          <img src={githubIcon} alt="GitHub" />
        </a>

        <a
          className="footer__social"
          href="https://www.linkedin.com/in/carolina-fuentes-3aab34341/"
        >
          <img src={linkedinIcon} alt="LinkedIn" />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
