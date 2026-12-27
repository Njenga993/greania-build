import { useEffect, useRef, useState } from 'react';
import makueni from '../assets/photos/makueni.webp';
import turkana from '../assets/photos/turkana.webp';
import gotOsimbo from '../assets/photos/got-osimbo.webp';

const stages = [
  { title: 'Walls and roof', text: 'Earth blocks go up in courses. The timber roof follows early to keep rain off the walls.', image: makueni, place: 'Makueni County' },
  { title: 'Earth plaster', text: 'A coat of earth plaster covers the blocks and gives the wall one smooth face.', image: turkana, place: 'Turkana County' },
  { title: 'Finished and in use', text: 'Doors, windows and details go in. At Got Osimbo the name was formed in the wall.', image: gotOsimbo, place: 'Got Osimbo Community Seed Bank' },
];

// On wide screens the section is taller than the window and scrolling moves
// through the stages. On phones it is a normal block with buttons.
const isPinned = () => window.matchMedia('(min-width: 861px)').matches;

function BuildStages() {
  const [active, setActive] = useState(0);
  const section = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (!isPinned()) return;
      const box = section.current.getBoundingClientRect();
      const progress = -box.top / (box.height - window.innerHeight);
      setActive(Math.max(0, Math.min(stages.length - 1, Math.floor(progress * stages.length))));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const show = (i) => {
    if (!isPinned()) {
      setActive(i);
      return;
    }
    const box = section.current.getBoundingClientRect();
    const start = window.scrollY + box.top;
    window.scrollTo({ top: start + ((i + 0.5) / stages.length) * (box.height - window.innerHeight) });
  };

  return (
    <section className="stages" ref={section}>
      <div className="stages-stick">
        <div className="stages-panel">
          {stages.map((stage, i) => (
            <img key={stage.title} src={stage.image} alt={i === active ? `${stage.title}, ${stage.place}` : ''} className={i <= active ? 'up' : ''} />
          ))}
          <p className="stages-place">{stages[active].place}</p>
          <div className="stages-text">
            <h2>How an earth building goes up</h2>
            <ol>
              {stages.map((stage, i) => (
                <li key={stage.title}>
                  <button type="button" className="stage" aria-pressed={i === active} onClick={() => show(i)}>
                    <i>{i + 1}</i>
                    <b>{stage.title}</b>
                    <span>{stage.text}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BuildStages;
