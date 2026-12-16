document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("music-form");
  const themeSelect = document.getElementById("theme-select");
  const genresSelect = document.getElementById("genres-select");
  const selectedCountInput = document.getElementById("selected-count");

  function countSelectedGenres() {
    let count = 0;
    const options = genresSelect.options;
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        count++;
      }
    }
    selectedCountInput.value = count;
  }

  form.addEventListener("click", function () {
    countSelectedGenres();
  });

  genresSelect.addEventListener("change", countSelectedGenres);

  themeSelect.onchange = function () {
    switch (themeSelect.value) {
      case "white":
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
        break;
      case "black":
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
        break;
      case "blue":
        document.body.style.backgroundColor = "blue";
        document.body.style.color = "yellow";
        break;
      case "purple":
        document.body.style.backgroundColor = "purple";
        document.body.style.color = "white";
        break;
      case "yellow":
        document.body.style.backgroundColor = "yellow";
        document.body.style.color = "darkgray";
        break;
      case "lime":
        document.body.style.backgroundColor = "lime";
        document.body.style.color = "purple";
        break;
    }
  };

  countSelectedGenres();
});
