import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import CallToAction from '../components/CallToAction';
import { faqs, serviceGroups } from '../data/services';
import kakuma from '../assets/photos/kakuma.webp';

function ServiceCard({ service }) {
  const { slug, title, description, highlights, image, Icon } = service;
  return (
    <article className={image ? 'card has-photo' : 'card'} id={slug}>
      {image ? <img src={image} alt="" loading="lazy" /> : <span className="card-icon"><Icon aria-hidden="true" /></span>}
      <div className="card-text">
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="chips">{highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        <Link to={`/contact?service=${slug}#quote`} aria-label={`Request a quote for ${title.toLowerCase()}`}>Request a quote</Link>
      </div>
    </article>
  );
}

function Services() {
  return (
    <>
      <SEO
        path="/services"
        title="Construction services in Kenya | Greania Build Solutions"
        description="Mud houses, stone houses, seed banks, natural building, water harvesting, rural electrification, church renovation and construction training across Kenya."
      />
      <PageHero
        image={kakuma}
        alt="Earth-walled building with a covered porch in Turkana"
        position="50% 45%"
        title="Construction services"
        text="We build for families, community groups, NGOs and places of worship."
      />

      <div className="wrap section">
        {serviceGroups.map((group) => (
          <section className="service-group" key={group.title}>
            <h2>{group.title}</h2>
            <div className={`cards ${group.layout ?? ''}`}>
              {group.services.map((s) => <ServiceCard key={s.slug} service={s} />)}
            </div>
          </section>
        ))}
      </div>

      <section className="wrap two-col">
        <h2>Common questions</h2>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </div>
      </section>

      <div style={{ height: 'var(--gap-section)' }} />
      <CallToAction title="Not sure what you need?" text="Describe the project and we will advise you. The first consultation is free." />
    </>
  );
}

export default Services;
