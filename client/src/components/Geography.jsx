const cities = [
  'Уфа',
  'Стерлитамак',
  'Салават',
  'Нефтекамск',
  'Октябрьский',
  'Туймазы',
  'Белорецк',
  'Ишимбай',
  'Сибай',
  'Кумертау',
  'Мелеуз',
  'Белебей',
  'Бирск',
  'Учалы',
  'Дюртюли',
  'Янаул',
  'Давлеканово',
  'Благовещенск',
];

export default function Geography() {
  return (
    <section className="section" id="region">
      <div className="container geography">
        <div className="section-head">
          <p className="eyebrow">География работ</p>
          <h2>Монтируем потолки по всей Республике Башкортостан</h2>
          <p>
            База и выезды — из Уфы. Замерщик приезжает в города и районы республики: от
            крупных центров до частных домов за городом. Если вашего населённого пункта нет в
            списке, позвоните или напишите на Авито — согласуем выезд.
          </p>
        </div>
        <div className="city-cloud">
          {cities.map((city) => (
            <span key={city}>{city}</span>
          ))}
          <span className="city-more">и другие города и районы РБ</span>
        </div>
      </div>
    </section>
  );
}
