import { protegerPagina } from "./auth.js";
protegerPagina();
const usuarioActivo=JSON.parse(localStorage.getItem("usuarioActivo"));

if (usuarioActivo===null) {
 window.location.href = "../index.html";
}

const cerrar=document.getElementById("cerrar-sesion");

cerrar.addEventListener("click", () => {
   localStorage.removeItem("usuarioActivo");
   window.location.href = "../index.html";
});

const reloj = document.getElementById("reloj");
function actualizarReloj() {
    const horaActual = new Date().toLocaleTimeString();
    reloj.textContent = horaActual;
}

actualizarReloj();
setInterval(actualizarReloj, 1000);