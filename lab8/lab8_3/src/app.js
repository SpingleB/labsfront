const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="uk">
    <head><meta charset="UTF-8"><title>Головна сторінка веб-сайту</title></head>
    <body>
      <h1>Головна сторінка веб-сайту</h1>
      <p>Це емуляція головної сторінки</p>
    </body>
    </html>
  `);
});

app.get("/about", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="uk">
    <head><meta charset="UTF-8"><title>Про нас</title></head>
    <body>
      <h1>Про нас</h1>
      <p>Це емуляція сторінки про нас</p>
    </body>
    </html>
  `);
});

app.get("/contact", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="uk">
    <head><meta charset="UTF-8"><title>Контакти</title></head>
    <body>
      <h1>Контакти</h1>
      <p>Це емуляція сторінки з контактами</p>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(
    `Сервер запущено на http://localhost:${PORT}/ - це головна сторінка`,
  );
  console.log(
    `Сторінка "Про нас" знаходиться за адресою http://localhost:${PORT}/about`,
  );
  console.log(
    `Сторінка "Контакти" знаходиться за адресою http://localhost:${PORT}/contact`,
  );
});
