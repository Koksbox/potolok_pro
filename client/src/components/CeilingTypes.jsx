import { useEffect, useRef, useState } from 'react';

function kindsLabel(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} вид`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} вида`;
  return `${count} видов`;
}

function groupItems(items) {
  const groups = [];
  items.forEach((item) => {
    const existing = groups.find((group) => group.name === item.group);
    if (existing) existing.items.push(item);
    else groups.push({ name: item.group, items: [item] });
  });
  return groups;
}

function TypeCard({ item, index }) {
  const [open, setOpen] = useState(false);

  return (
    <article className={`type-slide ${open ? 'is-expanded' : ''}`}>
      <div className="type-media">
        <img src={item.image} alt={item.title} />
      </div>
      <div className="type-body">
        <p className="type-index">{String(index + 1).padStart(2, '0')}</p>
        <h3>{item.title}</h3>
        <p className="type-short">{item.short}</p>
        <button
          className="type-more"
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Свернуть' : 'Подробнее'}
        </button>
        <div className="type-details">
          <p>{item.description}</p>
          <ul>
            {item.does.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="type-rooms">
            <strong>Где уместны:</strong> {item.rooms}
          </p>
        </div>
      </div>
    </article>
  );
}

function TypeSlider({ items }) {
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [current, setCurrent] = useState(1);

  function updateEdges() {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('.type-slide');
    const step = card ? card.offsetWidth + 16 : track.clientWidth;
    setCurrent(Math.min(items.length, Math.round(track.scrollLeft / step) + 1));
    setEdges({
      start: track.scrollLeft <= 4,
      end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 4,
    });
  }

  function scrollByCard(direction) {
    const track = trackRef.current;
    const card = track?.querySelector('.type-slide');
    if (!track || !card) return;
    track.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: 'smooth' });
  }

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(track);
    track.addEventListener('scroll', updateEdges, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener('scroll', updateEdges);
    };
  }, [items]);

  return (
    <div className="type-slider">
      <div className="type-track" ref={trackRef}>
        {items.map((item, index) => (
          <TypeCard item={item} index={index} key={item.slug} />
        ))}
      </div>
      <div className="slider-controls">
        <button
          className="slider-btn"
          type="button"
          aria-label="Предыдущий вид"
          disabled={edges.start}
          onClick={() => scrollByCard(-1)}
        >
          ‹
        </button>
        <p>
          {current} / {items.length}
        </p>
        <button
          className="slider-btn"
          type="button"
          aria-label="Следующий вид"
          disabled={edges.end}
          onClick={() => scrollByCard(1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}

export default function CeilingTypes({ items, error }) {
  const groups = groupItems(items);
  const [openGroup, setOpenGroup] = useState(null);
  const activeGroup = openGroup === null ? groups[0]?.name || '' : openGroup;

  return (
    <section className="section section-alt" id="types">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Виды потолков</p>
          <h2>Что делает каждый тип потолка</h2>
          <p>
            Откройте группу — натяжные, реечные, подвесные или конструкции — и пролистайте
            виды внутри неё.
          </p>
        </div>

        {error && <p className="notice">{error}</p>}

        <div className="type-groups">
          {groups.map((group) => {
            const open = activeGroup === group.name;
            return (
              <div className={`type-group ${open ? 'is-open' : ''}`} key={group.name}>
                <button
                  className="type-group-btn"
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenGroup(open ? '' : group.name)}
                >
                  <span>
                    <strong>{group.name}</strong>
                    <small>{kindsLabel(group.items.length)}</small>
                  </span>
                  <span className="type-group-chevron" aria-hidden="true" />
                </button>
                <div className="type-group-panel" aria-hidden={!open}>
                  <div inert={open ? undefined : ''}>
                    <TypeSlider items={group.items} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
