document.addEventListener("DOMContentLoaded", () => {
  const scoreInput = document.getElementById("score-input");
  const gradeOutput = document.getElementById("grade-output");

  function updateGrade() {
    const raw = scoreInput.value.trim();
    const score = Number(raw);

    if (raw === "" || Number.isNaN(score) || score <= 0) {
      gradeOutput.value = "Немає оцінки";
      gradeOutput.style.backgroundColor = "#ffffff";
      return;
    }

    if (score < 60) {
      gradeOutput.value = "незадовільно";
      gradeOutput.style.backgroundColor = "tomato";
    } else if (score <= 74) {
      gradeOutput.value = "задовільно";
      gradeOutput.style.backgroundColor = "yellow";
    } else if (score <= 89) {
      gradeOutput.value = "добре";
      gradeOutput.style.backgroundColor = "lightgreen";
    } else {
      gradeOutput.value = "відмінно";
      gradeOutput.style.backgroundColor = "deepskyblue";
    }
  }

  scoreInput.addEventListener("input", updateGrade);
  scoreInput.addEventListener("change", updateGrade);
  updateGrade();
});
