// script.js (Collaborateur B) 
let total = 0;
document.getElementById("btn-plus").addEventListener("click", () => {
    total++;
    document.getElementById("count").textContent = total;
}); 