import Logo from './Logo.jsx';
import { company } from '../company.js';
import { contacts, phoneHref } from '../contacts.js';
import { currentPage, pageUrl } from '../paths.js';

const legalRows = [
  { label: 'ИП', value: company.legalName },
  { label: 'ИНН', value: company.inn },
  { label: 'ОГРНИП', value: company.ogrnip },
  { label: 'Регистрирующий орган', value: company.taxOffice },
  { label: 'Адрес', value: company.address },
  { label: 'Email', value: company.email },
  { label: 'Режим работы', value: company.hours },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <Logo compact href={currentPage() === '/privacy' ? pageUrl('/') : '#top'} />
          <p>Натяжные, реечные, кассетные, гипсокартонные и другие потолки по Республике Башкортостан.</p>
          <div className="footer-contacts">
            <a href={phoneHref()}>{contacts.phoneDisplay}</a>
            <a href={contacts.avitoUrl} target="_blank" rel="noreferrer">
              Авито
            </a>
          </div>
        </div>
        <div className="footer-legal">
          <p className="footer-legal-title">Реквизиты</p>
          <dl>
            {legalRows.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className="footer-note">
            На сайте нет форм заявок, регистрации и счётчиков аналитики. Связь — по телефону или
            через Авито. Если после обращения клиент называет имя, телефон или адрес объекта,
            эти сведения используются для консультации, замера и договора.
          </p>
          <p className="footer-note">
            <a href={pageUrl('/privacy')}>Политика обработки персональных данных</a>
          </p>
          <p className="footer-note">
            Вся представленная на сайте информация, включая описания услуг и возможные сведения
            о стоимости, носит информационный характер и ни при каких условиях не является
            публичной офертой, определяемой положениями статьи 437 Гражданского кодекса РФ.
            Итоговая стоимость работ определяется после замера и согласования.
          </p>
        </div>
      </div>
    </footer>
  );
}
