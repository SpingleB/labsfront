document.addEventListener("DOMContentLoaded", () => {
  const monthInput = document.getElementById("month-input");
  const yearInput = document.getElementById("year-input");
  const calendarContainer = document.getElementById("calendar-container");

  const weekDays = ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "НД"];

  function renderCalendar() {
    const month = parseInt(monthInput.value, 10);
    const year = parseInt(yearInput.value, 10);

    calendarContainer.innerHTML = "";

    if (
      Number.isNaN(month) ||
      Number.isNaN(year) ||
      month < 1 ||
      month > 12 ||
      year < 1
    ) {
      return;
    }

    const table = document.createElement("table");
    table.className = "calendar-table";

    const headerRow = document.createElement("tr");
    for (let i = 0; i < weekDays.length; i++) {
      const th = document.createElement("th");
      th.textContent = weekDays[i];
      headerRow.appendChild(th);
    }
    table.appendChild(headerRow);

    // День тижня 1-го числа (0 = ПН, ..., 6 = НД)
    const firstDayIndex = (new Date(year, month - 1, 1).getDay() + 6) % 7;
    // Кількість днів у вибраному місяці
    const daysInMonth = new Date(year, month, 0).getDate();

    let currentDay = 1;
    let row = document.createElement("tr");

    // Порожні клітинки до початку місяця
    for (let i = 0; i < firstDayIndex; i++) {
      const emptyTd = document.createElement("td");
      row.appendChild(emptyTd);
    }

    let colIndex = firstDayIndex;

    // Умова виходу з циклу — вихід поточного дня за межі місяця
    while (currentDay <= daysInMonth) {
      if (colIndex === 7) {
        table.appendChild(row);
        row = document.createElement("tr");
        colIndex = 0;
      }

      const td = document.createElement("td");
      td.className = "day-cell";
      td.textContent = currentDay;

      td.addEventListener("click", (event) => {
        const clickedCell = event.target;
        clickedCell.classList.toggle("important-date");
      });

      row.appendChild(td);
      currentDay++;
      colIndex++;
    }

    // Доповнюємо останній рядок порожніми клітинками до неділі
    while (colIndex < 7) {
      const emptyTd = document.createElement("td");
      row.appendChild(emptyTd);
      colIndex++;
    }

    table.appendChild(row);
    calendarContainer.appendChild(table);
  }

  monthInput.addEventListener("input", renderCalendar);
  yearInput.addEventListener("input", renderCalendar);

  renderCalendar();
});
