import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import QuoteForm from '../components/QuoteForm';
import { company } from '../data/company';
import stoneHouse from '../assets/photos/stone-house.webp';

function ContactPage() {
  return (
    <>
      <SEO
        path="/contact"
        title="Contact and quotes | Greania Build Solutions"
        description={`Request a construction quote. Call or WhatsApp ${company.phone}, or visit our office on Gilgil Road, Nakuru County. The first consultation is free.`}
      />
      <PageHero
        image={stoneHouse}
        alt="Newly built stone house at dusk with its lights on"
        position="50% 38%"
        title="Contact us"
        text="Call, send a WhatsApp message or fill in the form below."
      >
        <div className="btn-row">
          <a href={company.whatsapp} className="btn btn-main"><FaWhatsapp aria-hidden="true" />Message on WhatsApp</a>
          <a href={company.tel} className="btn btn-line"><FaPhoneAlt aria-hidden="true" />Call {company.phone}</a>
        </div>
      </PageHero>
      <QuoteForm />
    </>
  );
}

export default ContactPage;
