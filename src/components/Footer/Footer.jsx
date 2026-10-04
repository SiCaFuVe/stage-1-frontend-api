import "./Footer.css";
import githubIcon from "../../assets/github.png";
import linkedinIcon from "../../assets/linkedIn.svg";

function Footer() {
  return (
    <footer className="footer__content">
      <p className="footer__author">Developed by Carolina Fuentes</p>

      <p className="footer__year">2026</p>

      <div className="footer__socials">
        <a
          className="footer__social-link"
          href="YOUR_GITHUB_URL"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img className="footer__social-icon" src={githubIcon} alt="GitHub" />
        </a>

        <a
          className="footer__social-link"
          href="YOUR_LINKEDIN_URL"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            className="footer__social-icon"
            src={linkedinIcon}
            alt="LinkedIn"
          />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
