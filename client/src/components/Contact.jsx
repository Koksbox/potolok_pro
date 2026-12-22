import { contacts, phoneHref } from '../contacts.js';
import { pageUrl } from '../paths.js';

export default function Contact() {
  return (
    <section className="section" id="contacts">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Контакты</p>
          <h2>Позвоните или напишите на Авито</h2>
          <p>
            Для консультации и замера позвоните или напишите в объявление на Авито. Если для
            записи понадобятся имя, телефон или адрес объекта, они используются только для
            связи, замера и договора.{' '}
            <a href={pageUrl('/privacy')}>Как обрабатываются персональные данные</a>
          </p>
        </div>
        <div className="contacts-grid">
          <a className="card contact-card" href={phoneHref()}>
            <span>Телефон</span>
            <strong>{contacts.phoneDisplay}</strong>
            <p>Звонок для консультации и записи на замер</p>
          </a>
          <a className="card contact-card" href={contacts.avitoUrl} target="_blank" rel="noreferrer">
            <span>Авито</span>
            <strong>Объявление компании</strong>
            <p>Отзывы, примеры работ и переписка</p>
          </a>
        </div>
      </div>
    </section>
  );
}
