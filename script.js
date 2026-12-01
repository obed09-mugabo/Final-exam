// ===== Photos : mets ici les chemins de tes deux photos =====
const photos = ["images/photo1.jpeg", "images/photo2.jpeg"];
let index = 0;
const img = document.getElementById("photo");

function show(i) {
  index = (i + photos.length) % photos.length;
  img.classList.add("swap");
  setTimeout(() => {
    img.src = photos[index];
    img.classList.remove("swap");
  }, 250);
}
document.getElementById("nextBtn").addEventListener("click", () => show(index + 1));
document.getElementById("prevBtn").addEventListener("click", () => show(index - 1));
img.addEventListener("click", () => show(index + 1));

// ===== Mode jour / nuit =====
const root = document.documentElement;
function setTheme(t) {
  root.setAttribute("data-theme", t);
  root.setAttribute("data-bs-theme", t === "night" ? "dark" : "light");
  try { localStorage.setItem("theme", t); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || "night");
document.getElementById("themeBtn").addEventListener("click", () => {
  setTheme(root.getAttribute("data-theme") === "night" ? "day" : "night");
});

// ===== Lueur qui suit la souris sur les boîtes =====
document.querySelectorAll(".box").forEach(box => {
  box.addEventListener("pointermove", e => {
    const r = box.getBoundingClientRect();
    box.style.setProperty("--mx", (e.clientX - r.left) + "px");
    box.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
});
