document.addEventListener("DOMContentLoaded", () => {
  const numberInput = document.getElementById("number-input");
  const btnCheck = document.getElementById("btn-check");
  const checkResult = document.getElementById("check-result");

  btnCheck.addEventListener("click", () => {
    const rawValue = numberInput.value.trim();
    const num = Number(rawValue);

    const isValid =
      rawValue !== "" &&
      !Number.isNaN(num) &&
      Number.isFinite(num) &&
      num >= 1 &&
      num <= 10;

    checkResult.textContent = isValid
      ? "Введення прийнятне"
      : "Введення неприйнятне";
  });
});
