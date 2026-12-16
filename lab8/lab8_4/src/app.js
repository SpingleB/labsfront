const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;
const publicDir = path.join(__dirname, "public");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(publicDir));

const staticPages = {
  "/": "index.html",
  "/about": "about.html",
  "/contact": "contact.html",
};

app.get(["/", "/about", "/contact"], (req, res) => {
  const targetFile = staticPages[req.path];
  res.sendFile(path.join(publicDir, targetFile));
});

app.post("/submit", (req, res) => {
  const userName = (req.body.name || "").trim();
  if (!userName) {
    return res.redirect("/");
  }
  res.redirect(`/user/${encodeURIComponent(userName)}`);
});

app.get("/user/:name", (req, res) => {
  const name = req.params.name;
  res.send(`
    <!DOCTYPE html>
    <html lang="uk">
    <head><meta charset="UTF-8"><title>Сторінка користувача ${name}</title></head>
    <body>
      <h1>Сторінка користувача ${name}</h1>
      <p>Вітаємо ${name} з входом на свою сторінку!</p>
      <a href="/">Повернутися на головну сторінку</a>
    </body>
    </html>
  `);
});

app.use((req, res) => {
  res.status(404).send("Сторінку не знайдено");
});

app.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`);
});
