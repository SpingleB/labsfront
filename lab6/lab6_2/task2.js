document.addEventListener("DOMContentLoaded", () => {
  const part1 = document.getElementById("part1");
  const part2 = document.getElementById("part2");
  const scriptInfo = document.getElementById("script-info");
  const btnChangeSentence = document.getElementById("btn-change-sentence");
  const btnShowTime = document.getElementById("btn-show-time");
  const timeOutput = document.getElementById("time-output");

  const bulbImg = document.getElementById("bulb-img");
  const btnBulbOn = document.getElementById("btn-bulb-on");
  const btnBulbOff = document.getElementById("btn-bulb-off");

  const styleSentence = document.getElementById("style-sentence");
  const btnFontUp = document.getElementById("btn-font-up");
  const btnFontDown = document.getElementById("btn-font-down");
  const btnHideText = document.getElementById("btn-hide-text");
  const btnShowText = document.getElementById("btn-show-text");

  // Вставка другої частини речення через innerHTML та виділення жовтим фоном
  part2.innerHTML = "ця частина речення вставлена за допомогою JavaScript";
  part2.style.background = "yellow";

  // Універсальна функція зміни тексту елемента при кліку мишею
  function changeElementTextOnClick(targetElement, newText) {
    targetElement.textContent = newText;
  }

  // Клік по першій частині змінює другу частину
  part1.addEventListener("click", () => {
    changeElementTextOnClick(
      part2,
      "ці зміни відбулися як реакція на подію клікання мишкою",
    );
  });

  // Та сама функція для зміни наступного абзацу при кліку на ньому
  scriptInfo.addEventListener("click", () => {
    changeElementTextOnClick(
      scriptInfo,
      "Текст цього абзацу також змінено за допомогою спільної функції обробника події.",
    );
  });

  // Клік по другій частині змінює її фон на сірий
  part2.addEventListener("click", () => {
    part2.style.background = "lightgray";
  });

  // Обробник кнопки "Змінити речення" як окрема функція
  function handleChangeSentence() {
    const firstSentence = document.getElementById("demo-sentence");
    firstSentence.textContent =
      "Розміщення скриптів у нижній частині елемента body покращує швидкість відображення, оскільки інтерпретація скриптів уповільнює відображення веб-сторінки";
  }

  btnChangeSentence.addEventListener("click", handleChangeSentence);

  // Відображення поточної дати та часу
  btnShowTime.addEventListener("click", () => {
    timeOutput.textContent = new Date().toLocaleString("uk-UA");
  });

  // Клік по рядку з датою/часом
  timeOutput.addEventListener("click", () => {
    if (timeOutput.textContent.trim() !== "") {
      timeOutput.textContent = "Упс! Натисни ще раз кнопку";
    }
  });

  // Перемикання зображення лампочки
  btnBulbOn.addEventListener("click", () => {
    bulbImg.src = "imgs/pic_bulbon.gif";
  });

  btnBulbOff.addEventListener("click", () => {
    bulbImg.src = "imgs/pic_bulboff.gif";
  });

  // Керування стилем та видимістю останнього речення
  btnFontUp.addEventListener("click", () => {
    styleSentence.style.fontSize = "26px";
  });

  btnFontDown.addEventListener("click", () => {
    styleSentence.style.fontSize = "16px";
  });

  btnHideText.addEventListener("click", () => {
    styleSentence.style.display = "none";
  });

  btnShowText.addEventListener("click", () => {
    styleSentence.style.display = "block";
  });
});
