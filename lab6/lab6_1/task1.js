document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("greeting-container");

  const heading = document.createElement("h2");
  heading.textContent = "Результати виконання програми на JavaScript";

  const greeting = document.createElement("p");
  greeting.textContent = "Hello world!";

  container.appendChild(heading);
  container.appendChild(greeting);
});
