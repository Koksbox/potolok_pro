export const contacts = {
  phoneDisplay: '+7 (___) ___-__-__',
  phoneTel: '',
  avitoUrl: 'https://www.avito.ru/',
};

export function phoneHref() {
  return contacts.phoneTel ? `tel:${contacts.phoneTel}` : '#contacts';
}
