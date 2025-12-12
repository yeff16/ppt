/*
Crear un juego de piedra, papel o tijeras con interfaz gráfica usando  
* HTML, CSS (TailwindCSS, SASS, etc.) y JavaScript.
* La partida debe permitir al usuario seleccionar una de las tres opciones  
* (piedra, papel o tijeras) mediante botones o imágenes.
* La computadora debe seleccionar aleatoriamente una de las tres opciones.
* La interfaz debe mostrar el resultado de cada ronda (ganador, perdedor o empate)  
* y llevar un registro de las siguientes estadísticas:  
* - Número total de rondas jugadas.  
*  - Número de victorias del usuario.  
*  - Número de victorias de la computadora.  
*  - Número de empates.  
*  - Registro de las últimas 5 rondas jugadas (opciones seleccionadas por el usuario y la computadora).
* Las estadísticas deben actualizarse dinámicamente en la interfaz después de cada ronda y ser  
*  accesibles para el usuario en todo momento, incluso cuando este recarga la página  
*  (o cierra y vuelve a abrir el navegador).
* Incluir un botón para reiniciar las estadísticas y comenzar una nueva partida.
* Opcional: Agregar modo claro/oscuro para la interfaz del juego con persistencia de la preferencia  
* del usuario utilizando almacenamiento local (localStorage).
* 2025/12/12
*/

// Variables de estadísticas
let total = 0,
  victUsuario = 0,
  victComputadora = 0,
  empates = 0;
let historial = [];

// Cargar datos guardados en localStorage
if (localStorage.getItem("stats")) {
  const stats = JSON.parse(localStorage.getItem("stats"));
  total = stats.total;
  victUsuario = stats.victUsuario;
  victComputadora = stats.victComputadora;
  empates = stats.empates;
  historial = stats.historial;
  actualizarEstadisticas();
}

// Función principal
function jugar(eleccionUsuario) {
  const opciones = ["piedra", "papel", "tijeras"];
  const eleccionComputadora = opciones[Math.floor(Math.random() * 3)];

  let resultado = "";
  if (eleccionUsuario === eleccionComputadora) {
    resultado = "Empate 🤝";
    empates++;
  } else if (
    (eleccionUsuario === "piedra" && eleccionComputadora === "tijeras") ||
    (eleccionUsuario === "papel" && eleccionComputadora === "piedra") ||
    (eleccionUsuario === "tijeras" && eleccionComputadora === "papel")
  ) {
    resultado = "Ganaste 🎉";
    victUsuario++;
  } else {
    resultado = "Perdiste 😢";
    victComputadora++;
  }

  total++;
  document.getElementById(
    "resultado"
  ).textContent = `Tú: ${eleccionUsuario} | PC: ${eleccionComputadora} → ${resultado}`;

  // Modo claro/oscuro con persistencia
  const toggleBtn = document.getElementById("toggle-theme");
}
