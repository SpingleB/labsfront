const express = require("express");
const fs = require("fs").promises;
const path = require("path");

const app = express();
const PORT = 3000;
const dataFilePath = path.join(__dirname, "data.json");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

async function readUsers() {
  try {
    const raw = await fs.readFile(dataFilePath, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === "ENOENT") {
      return [];
    }
    throw err;
  }
}

async function writeUsers(users) {
  await fs.writeFile(dataFilePath, JSON.stringify(users, null, 2), "utf-8");
}

app.get("/users", async (req, res) => {
  try {
    const users = await readUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Помилка читання файлу даних" });
  }
});

app.post("/add-user", async (req, res) => {
  try {
    const name = (req.body.name || "").trim();
    if (!name) {
      return res.redirect("/");
    }

    const users = await readUsers();
    const maxId = users.reduce(
      (max, u) => (typeof u.id === "number" && u.id > max ? u.id : max),
      0,
    );
    const newUser = { id: maxId + 1, name };

    users.push(newUser);
    await writeUsers(users);

    res.redirect("/");
  } catch (err) {
    res.status(500).send("Помилка збереження користувача");
  }
});

app.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`);
});
