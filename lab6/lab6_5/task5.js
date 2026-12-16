document.addEventListener("DOMContentLoaded", () => {
  const greetingBanner = document.getElementById("greeting-banner");
  const form = document.getElementById("registration-form");
  const fullNameInput = document.getElementById("full-name");
  const ageInput = document.getElementById("age");

  // При завантаженні сторінки запитуємо ім'я з дефолтним значенням
  const enteredName = prompt("Введіть своє ім'я", "Олександр");
  const displayName =
    enteredName && enteredName.trim() !== "" ? enteredName.trim() : "Гість";

  greetingBanner.textContent = `Привіт, ${displayName}! Введіть своє ім'я з прізвищем та свій вік?`;
  if (enteredName && enteredName.trim() !== "") {
    fullNameInput.value = enteredName.trim();
  }

  form.addEventListener("submit", (event) => {
    const currentName = fullNameInput.value.trim();
    const currentAge = ageInput.value.trim();

    if (currentAge === "") {
      event.preventDefault();
      alert("Поле з віком повинне бути заповнене");
      ageInput.focus();
      return;
    }

    if (currentName === "") {
      event.preventDefault();
      alert("Поле з ім'ям повинне бути заповнене");

      const firstName = prompt("Введіть Ваше ім'я", "");
      const lastName = prompt("Введіть Ваше прізвище", "");

      const combined = [firstName, lastName]
        .map((part) => (part ? part.trim() : ""))
        .filter(Boolean)
        .join(" ");

      if (combined !== "") {
        fullNameInput.value = combined;
      }
      return;
    }

    // Обидва поля заповнені — виконується перехід за адресою, вказаною в атрибуті action
  });
});
