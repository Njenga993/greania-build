import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { company } from '../data/company';
import logo from '../assets/logo.png';

const icons = { Facebook: FaFacebookF, Instagram: FaInstagram, Twitter: FaTwitter, LinkedIn: FaLinkedinIn };

function Footer() {
  return (
    <>
      <footer className="footer panel">
        <div>
          <div className="footer-grid">
            <div>
              <img src={logo} width="640" height="297" alt="Greania Build Solutions" loading="lazy" />
              <p>Earth, stone and community buildings across Kenya since 2020.</p>
            </div>
            <ul>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
            <div>
              <ul>
                <li><a href={company.tel}>{company.phone}</a></li>
                <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
                <li>{company.address}</li>
              </ul>
              <div className="social">
                {Object.entries(company.social).map(([name, url]) => {
                  const Icon = icons[name];
                  return (
                    <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}><Icon aria-hidden="true" /></a>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="footer-end">
            <p>&copy; {new Date().getFullYear()} {company.name}</p>
            <p>Website by <a href="https://njenga993.github.io/kspace/">Kspace</a></p>
          </div>
        </div>
      </footer>
      <div className="quick">
        <a href={company.tel}><FaPhoneAlt aria-hidden="true" />Call</a>
        <a href={company.whatsapp}><FaWhatsapp aria-hidden="true" />WhatsApp</a>
      </div>
    </>
  );
}

export default Footer;
