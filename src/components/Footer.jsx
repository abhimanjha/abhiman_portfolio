import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">AK.G</span>
        </div>

        <div className="footer-socials">
          <a href="https://github.com/abhimanjha" target="_blank" rel="noreferrer" className="footer-social" aria-label="GitHub">
            <FiGithub />
          </a>
          <a href="https://linkedin.com/in/abhimankumarjha" target="_blank" rel="noreferrer" className="footer-social" aria-label="LinkedIn">
            <FiLinkedin />
          </a>
          <a href="mailto:abhimankumar@gmail.com" className="footer-social" aria-label="Email">
            <FiMail />
          </a>
        </div>

        <div className="footer-copy">
          <p>
            Designed & Built by <a href="https://github.com/abhimanjha">Abhiman Kumar Jha .G</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
