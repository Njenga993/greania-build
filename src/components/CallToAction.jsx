import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import { company } from '../data/company';
import cutout from '../assets/photos/seed-bank-cutout.webp';

function CallToAction({ title = 'Have a site in mind?', text = 'Tell us where it is and what you need. The first consultation is free.' }) {
  return (
    <section className="cta">
      <div className="cta-panel panel">
        <img src={cutout} width="1212" height="584" alt="The Got Osimbo seed bank, an earth-plastered building with a blue door" loading="lazy" />
        <div>
          <h2>{title}</h2>
          <p className="lead">{text}</p>
          <div className="btn-row">
            <Link to="/contact" className="btn btn-main">Request a quote</Link>
            <a href={company.whatsapp} className="btn btn-line"><FaWhatsapp aria-hidden="true" />WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
