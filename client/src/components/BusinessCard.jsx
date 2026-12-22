import { company } from '../company.js';
import { contacts } from '../contacts.js';

function CardMark() {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M10 24.5 32 12l22 12.5v4.2L32 16.4 10 28.7v-4.2Z" fill="#C4A574" />
      <path d="M12.5 29.2 32 18.4l19.5 10.8v11.4L32 50.8 12.5 40.6V29.2Z" fill="#F7F1E6" stroke="#C4A574" strokeWidth="1.6" />
      <path d="M12.5 29.2 32 40.2l19.5-11" stroke="#C4A574" strokeWidth="1.4" />
      <circle cx="32" cy="30.4" r="3.1" fill="#C4A574" />
      <path d="M18 54.5 32 47.8 46 54.5" stroke="#C4A574" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function BusinessCard() {
  return (
    <section className="section section-alt" id="card">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Визитка</p>
          <h2>Пример визитки «Потолок про»</h2>
          <p>
            Лицевая сторона — знак и название компании. Оборот — телефон, Авито и реквизиты ИП.
            Контакты и данные предпринимателя подставим, когда они будут готовы.
          </p>
        </div>
        <div className="cards-preview">
          <article className="biz-card biz-card-front">
            <CardMark />
            <strong>{company.brand}</strong>
            <span>потолки по Республике Башкортостан</span>
          </article>
          <article className="biz-card biz-card-back">
            <p className="biz-card-kicker">{company.brand}</p>
            <strong>{contacts.phoneDisplay}</strong>
            <span>Авито · объявление компании</span>
            <small>{company.legalName}</small>
            <small>ИНН {company.inn}</small>
          </article>
        </div>
      </div>
    </section>
  );
}
