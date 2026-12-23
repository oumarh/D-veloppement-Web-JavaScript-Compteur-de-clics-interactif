// script.js (Collaborateur B)
let total = 0;

const compteurEl = document.getElementById("compteur");
const btnPlus = document.getElementById("btn-plus");
const btnMoins = document.getElementById("btn-moins");
const btnReset = document.getElementById("btn-reset");

function render() {
  compteurEl.textContent = total;
  compteurEl.classList.remove("pop");
  void compteurEl.offsetWidth;
  compteurEl.classList.add("pop");
}

btnPlus.addEventListener("click", () => {
  total++;
  render();
});

btnMoins.addEventListener("click", () => {
  total = Math.max(0, total - 1);
  render();
});

btnReset.addEventListener("click", () => {
  total = 0;
  render();
});
