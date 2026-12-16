document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("circles-canvas");
  const ctx = canvas.getContext("2d");
  const btnRandomCircles = document.getElementById("btn-random-circles");

  const contactsListEl = document.getElementById("contacts-list");
  const contactSearchInput = document.getElementById("contact-search");
  const btnSearchContact = document.getElementById("btn-search-contact");
  const searchResultEl = document.getElementById("search-result");

  const contacts = [
    "Прізвище1:111-11-11",
    "Прізвище2:222-22-22",
    "Прізвище3:333-33-33",
    "Прізвище4:444-44-44",
    "Прізвище5:123-45-67",
  ];

  function resizeCanvasArea() {
    const areaWidth = document.documentElement.clientWidth - 64;
    const areaHeight = Math.floor(document.documentElement.clientHeight / 2);
    canvas.width = Math.max(300, areaWidth);
    canvas.height = Math.max(150, areaHeight);
  }

  function drawRandomCircles() {
    resizeCanvasArea();
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < 100; i++) {
      const cx = Math.random() * canvas.width;
      const cy = Math.random() * canvas.height;
      const radius = Math.random() * 50;

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 0, 0, 0.5)";
      ctx.fill();
    }
  }

  function renderContactsNames() {
    const surnames = [];
    for (let i = 0; i < contacts.length; i++) {
      const parts = contacts[i].split(":");
      surnames.push(parts[0]);
    }
    contactsListEl.textContent =
      "Список контактів: " + surnames.join(", ") + ".";
  }

  btnRandomCircles.addEventListener("click", drawRandomCircles);

  btnSearchContact.addEventListener("click", () => {
    const query = contactSearchInput.value.trim();
    let foundPhone = null;

    for (let i = 0; i < contacts.length; i++) {
      const [surname, phone] = contacts[i].split(":");
      if (surname.toLowerCase() === query.toLowerCase() && query !== "") {
        foundPhone = phone;
        break;
      }
    }

    if (foundPhone !== null) {
      searchResultEl.textContent = `${query} має телефонний номер ${foundPhone}.`;
    } else {
      searchResultEl.textContent = `Контакт "${query}" не знайдено.`;
    }
  });

  renderContactsNames();
  drawRandomCircles();
});
