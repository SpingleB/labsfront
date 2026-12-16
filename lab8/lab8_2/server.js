const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

const routes = {
  "/": "index.html",
  "/about": "about.html",
  "/contact": "contact.html",
};

const server = http.createServer((req, res) => {
  const fileName = routes[req.url];

  if (!fileName) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Файл не знайдено!");
    return;
  }

  const filePath = path.join(__dirname, fileName);

  fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Файл не знайдено!");
      return;
    }

    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`);
});
