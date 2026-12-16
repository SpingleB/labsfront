const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");

  if (req.url === "/") {
    res.statusCode = 200;
    res.end("Головна сторінка");
  } else if (req.url === "/about") {
    res.statusCode = 200;
    res.end('Сторінка "Про нас"');
  } else if (req.url === "/contact") {
    res.statusCode = 200;
    res.end('Сторінка "Контакти"');
  } else {
    res.statusCode = 404;
    res.end("404: Маршрут не знайдено");
  }
});

server.listen(PORT, () => {
  console.log(`Сервер з маршрутами запущено на http://localhost:${PORT}`);
});
