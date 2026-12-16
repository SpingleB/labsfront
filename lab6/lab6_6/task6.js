document.addEventListener("DOMContentLoaded", () => {
  const urlInput = document.getElementById("url-input");
  const btnOpenWin = document.getElementById("btn-open-win");
  const btnCloseWin = document.getElementById("btn-close-win");
  const confirmStatus = document.getElementById("confirm-status");

  let newWindow = null;

  function normalizeUrl(rawUrl) {
    const trimmed = rawUrl.trim();
    if (!trimmed) return "about:blank";
    if (/^https?:\/\//i.test(trimmed)) {
      return trimmed;
    }
    return `https://${trimmed}`;
  }

  btnOpenWin.addEventListener("click", () => {
    const targetUrl = normalizeUrl(urlInput.value);
    newWindow = window.open(
      targetUrl,
      "_blank",
      "width=1000,height=800,left=300,top=100",
    );
  });

  btnCloseWin.addEventListener("click", () => {
    const agreed = confirm(
      "Натисніть ОК, щоб погодитися закрити вікно, інакше натисніть Скасувати",
    );

    if (agreed) {
      if (newWindow && !newWindow.closed) {
        newWindow.close();
      }
      confirmStatus.textContent = "Ви натиснули ОК!";
    } else {
      confirmStatus.textContent = "Ви натиснули Скасувати!";
    }
  });
});
