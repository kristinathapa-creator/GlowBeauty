//buttons
const morningBtn = document.getElementById("morningBtn");
const nightBtn = document.getElementById("nightBtn");
const morning = document.getElementById("morning");
const night = document.getElementById("night");

morningBtn.addEventListener("click", function () {
  morning.classList.remove("hidden");
  night.classList.add("hidden");
  morningBtn.classList.add("active");
  nightBtn.classList.remove("active");
});

nightBtn.addEventListener("click", function () {
  night.classList.remove("hidden");
  morning.classList.add("hidden");
  nightBtn.classList.add("active");
  morningBtn.classList.remove("active");
});