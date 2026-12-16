document.addEventListener("DOMContentLoaded", () => {
  const maxNInput = document.getElementById("max-n-input");
  const btnGenerate = document.getElementById("btn-generate");
  const tableContainer = document.getElementById("table-container");
  const chatArea = document.getElementById("chat-area");

  function factorial(num) {
    let result = 1;
    for (let i = 2; i <= num; i++) {
      result *= i;
    }
    return result;
  }

  function formatSci(value) {
    if (Math.abs(value) >= 1e7) {
      return value.toExponential(3);
    }
    return String(value);
  }

  function displayMessage(text, type) {
    const card = document.createElement("div");
    card.className = `msg-card msg-${type}`;

    const icon = document.createElement("img");
    icon.className = "msg-icon";
    icon.src = type === "warning" ? "imgs/warning.png" : "imgs/chat.png";
    icon.alt = type;

    const textSpan = document.createElement("span");
    textSpan.textContent = text;

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "msg-close";
    closeBtn.textContent = "x";
    closeBtn.title = "Видалити повідомлення";
    closeBtn.addEventListener("click", () => {
      card.remove();
    });

    card.appendChild(icon);
    card.appendChild(textSpan);
    card.appendChild(closeBtn);
    chatArea.appendChild(card);
  }

  btnGenerate.addEventListener("click", () => {
    const n = parseInt(maxNInput.value, 10);
    if (Number.isNaN(n) || n < 1) {
      return;
    }

    const table = document.createElement("table");
    table.className = "func-table";

    const headers = ["Число", "Квадрат", "Корінь", "Синус", "Факторіал"];
    const headerRow = document.createElement("tr");
    for (let h = 0; h < headers.length; h++) {
      const th = document.createElement("th");
      th.textContent = headers[h];
      headerRow.appendChild(th);
    }
    table.appendChild(headerRow);

    for (let i = 1; i <= n; i++) {
      const tr = document.createElement("tr");

      const sq = i * i;
      const root = Math.sqrt(i).toFixed(3);
      const sinVal = Math.sin(i).toFixed(3);
      const fact = formatSci(factorial(i));

      const cells = [String(i), String(sq), root, sinVal, fact];
      for (let c = 0; c < cells.length; c++) {
        const td = document.createElement("td");
        td.textContent = cells[c];
        tr.appendChild(td);
      }

      table.appendChild(tr);
    }

    tableContainer.innerHTML = "";
    tableContainer.appendChild(table);

    displayMessage(`Таблиця побудована для ${n} рядків`, "chat");
  });

  displayMessage("Натисніть кнопку для побудови таблиці!", "warning");
});
