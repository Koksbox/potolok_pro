# Потолок про

Одностраничный сайт компании по монтажу потолков. Стек: MongoDB, Express, React, Node.js.

## Запуск

```bash
npm run install:all
npm run dev
```

Клиент: http://localhost:5173  
API: http://localhost:5000

Если локальная MongoDB не запущена, сервер поднимает встроенную MongoDB в памяти и заполняет каталог видов потолков. Сайт информационный: на странице указаны телефон и ссылка на Авито.

Телефон и ссылку на Авито можно поменять в `client/src/contacts.js`. Реквизиты ИП — в `client/src/company.js`. В подвале есть оговорка, что сайт информационный и не является публичной офертой. Политика обработки персональных данных открывается по адресу `/privacy`: сайт формы не собирает, но после звонка или сообщения на Авито компания может записать имя, телефон и адрес клиента.

## GitHub Pages

GitHub Pages отдаёт только статические файлы, поэтому для публикации используется отдельная сборка без Node.js и MongoDB. Каталог видов потолков в этой версии лежит в `client/src/data/ceilings.js`.

```bash
npm run build:pages
```

Готовые файлы появятся в `client/dist`. Репозиторий уже привязан к `Koksbox/potolok_pro`, поэтому адрес сайта будет таким: https://koksbox.github.io/potolok_pro/

Сейчас GitHub Pages публикует корень ветки `master`, поэтому в репозитории лежит готовая статическая сборка: `index.html`, `404.html`, `.nojekyll`, `assets`, `images` и `fonts`. После отправки в `master` по адресу https://koksbox.github.io/potolok_pro/ открывается сайт, а не этот файл.

Обновить сборку в корне:

```bash
npm run publish:pages
```

Если в настройках Pages выбрать источник GitHub Actions, сайт будет собираться workflow `Deploy GitHub Pages` из `client/dist`. Пока выбран корень ветки, Actions-сборка на сайт не попадает.

Чтобы использовать свою базу, создайте `server/.env`:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/potolok_pro
```
