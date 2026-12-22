const steps = [
  { n: '01', title: 'Звонок', text: 'Позвоните или напишите на Авито — подскажем подходящий потолок.' },
  { n: '02', title: 'Замер', text: 'Мастер приезжает, снимает размеры и смотрит основание.' },
  { n: '03', title: 'Смета', text: 'Считаем материалы, свет и сроки, фиксируем договор.' },
  { n: '04', title: 'Монтаж', text: 'Собираем каркас, ставим свет и сдаём готовый потолок.' },
];

export default function Process() {
  return (
    <section className="section section-alt" id="process">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Как работаем</p>
          <h2>От звонка до готового потолка — понятный порядок</h2>
        </div>
        <div className="process-grid">
          {steps.map((step) => (
            <article className="card process-card" key={step.n}>
              <span>{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
