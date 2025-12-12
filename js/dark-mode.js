// Modo claro/oscuro
const toggleBtn = document.getElementById("toggle-theme");

// Al cargar la página, aplicar preferencia guardada
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

// Evento para alternar
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // Guardar preferencia
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
