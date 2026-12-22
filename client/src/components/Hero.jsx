import { contacts, phoneHref } from '../contacts.js';
import { assetUrl } from '../paths.js';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Работаем по всей Республике Башкортостан</p>
          <h1>Светлые потолки, которые собирают интерьер</h1>
          <p className="lead">
            «Потолок про» проектирует и монтирует натяжные, реечные, кассетные, гипсокартонные
            и другие потолки в квартирах, домах и коммерческих помещениях. Выезжаем на замер в
            Уфу и другие города республики.
          </p>
          <div className="hero-actions">
            <a className="btn" href={phoneHref()}>
              Позвонить {contacts.phoneDisplay}
            </a>
            <a className="btn btn-ghost" href={contacts.avitoUrl} target="_blank" rel="noreferrer">
              Мы на Авито
            </a>
          </div>
          <ul className="hero-stats">
            <li>
              <strong>1 день</strong>
              <span>монтаж натяжного потолка</span>
            </li>
            <li>
              <strong>РБ</strong>
              <span>выезд по всей республике</span>
            </li>
            <li>
              <strong>13 видов</strong>
              <span>решений под разные комнаты</span>
            </li>
          </ul>
        </div>
        <div className="hero-visual">
          <img src={assetUrl('/images/hero.jpg')} alt="Светлая гостиная с парящим потолком и скрытой подсветкой" />
          <div className="hero-card">
            <img src={assetUrl('/images/logo.jpg')} alt="Логотип Потолок про" />
            <p>Ровная плоскость, скрытый свет и аккуратный монтаж без пыли на весь ремонт.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
