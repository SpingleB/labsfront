document.addEventListener("DOMContentLoaded", () => {
  const radiusInput = document.getElementById("radius");
  const heightInput = document.getElementById("height");
  const volumeInput = document.getElementById("volume");

  volumeInput.addEventListener("focus", () => {
    const r = parseFloat(radiusInput.value);
    const h = parseFloat(heightInput.value);

    if (Number.isNaN(r) || Number.isNaN(h) || r < 0 || h < 0) {
      volumeInput.value = "";
      return;
    }

    const volume = Math.PI * r * r * h;
    volumeInput.value = volume.toFixed(2);
  });
});
