import SEO from '../components/SEO';
import PageHero from '../components/PageHero';
import CallToAction from '../components/CallToAction';
import { otherProjects, projectsData } from '../data/projects';
import turkana from '../assets/photos/turkana.webp';

function ProjectsPage() {
  return (
    <>
      <SEO
        path="/projects"
        title="Projects | Greania Build Solutions"
        description="Seed banks, mud houses, community buildings and church interiors built by Greania Build Solutions in Turkana, Makueni, Embu and across Kenya."
      />
      <PageHero
        image={turkana}
        alt="Earth-plastered building with a low roof among trees in Turkana"
        position="50% 45%"
        title="Projects"
        text="Seed banks, family homes, community buildings and interiors, photographed on site."
      />

      <div className="wrap section project-list">
        {projectsData.map((p) => (
          <article className="project" id={p.slug} key={p.slug}>
            <img src={p.image} alt={p.alt} loading="lazy" />
            <div className="project-card">
              <p className="place">{p.type}</p>
              <h2>{p.title}</h2>
              <p>{p.description}</p>
              {p.features.length > 0 && <ul className="chips">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>}
            </div>
          </article>
        ))}
      </div>

      <section className="wrap">
        <div className="head"><h2>More of our work</h2></div>
        <ul className="more-work">
          {otherProjects.map((p) => (
            <li key={p.title}><p.Icon aria-hidden="true" /><h3>{p.title}</h3><p>{p.description}</p></li>
          ))}
        </ul>
      </section>

      <div style={{ height: 'var(--gap-section)' }} />
      <CallToAction title="Want something like this?" text="Tell us which building you like and where your site is." />
    </>
  );
}

export default ProjectsPage;
