
import { guardarResultados, obtenerResultados } from "./storage.js";
import { protegerPagina } from "./auth.js";

protegerPagina();

let resultados = obtenerResultados() || [];

const listaResultados = document.getElementById("lista-resultados");
const mensajeVacio = document.getElementById("mensaje-vacio");
const filtroEstado = document.getElementById("filtro-estado");
const ordenarCalificaciones = document.getElementById("ordenar-calificaciones");

function mostrarResultados(lista = resultados) {

    listaResultados.replaceChildren();

    if (lista.length === 0) {
        mensajeVacio.style.display = "block";
        return;
    }

    mensajeVacio.style.display = "none";

    lista.forEach((resultado) => {

        const fila = document.createElement("tr");

        const celdaIdentificacion = document.createElement("td");
        celdaIdentificacion.textContent = resultado.identificacion;
        fila.appendChild(celdaIdentificacion);

        const celdaNombre = document.createElement("td");
        celdaNombre.textContent = resultado.nombre;
        fila.appendChild(celdaNombre);

        const celdaExamen = document.createElement("td");
        celdaExamen.textContent = resultado.tituloExamen;
        fila.appendChild(celdaExamen);

        const celdaCalificacion = document.createElement("td");
        celdaCalificacion.textContent = resultado.calificacion;
        fila.appendChild(celdaCalificacion);

        const celdaEstado = document.createElement("td");
        celdaEstado.textContent = resultado.estado;
        fila.appendChild(celdaEstado);

        const celdaFecha = document.createElement("td");
        celdaFecha.textContent = resultado.fecha;
        fila.appendChild(celdaFecha);

        const celdaAcciones = document.createElement("td");

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.classList.add("boton-eliminar");

        botonEliminar.addEventListener("click", () => {

            const confirmar = confirm("¿Estás seguro de eliminar este resultado?");

            if (!confirmar) {
                return;
            }

            resultados = resultados.filter((elemento) => {
                return elemento.id !== resultado.id;
            });

            guardarResultados(resultados);
            actualizarResultados();

        });

        celdaAcciones.appendChild(botonEliminar);
        fila.appendChild(celdaAcciones);

        listaResultados.appendChild(fila);

    });
}

function actualizarResultados() {

    const estadoSeleccionado = filtroEstado.value;
    const ordenSeleccionado = ordenarCalificaciones.value;

    let resultadosFiltrados = resultados.filter((resultado) => {

        if (estadoSeleccionado === "todos") {
            return true;
        }

        if (estadoSeleccionado === "reprobado") {
        return resultado.estado.toLowerCase() === "no aprobado";
         }

        return resultado.estado.toLowerCase() === estadoSeleccionado;

    });

    if (ordenSeleccionado === "mayor") {

        resultadosFiltrados.sort((a, b) => {
            return Number(b.calificacion) - Number(a.calificacion);
        });

    }

    if (ordenSeleccionado === "menor") {

        resultadosFiltrados.sort((a, b) => {
            return Number(a.calificacion) - Number(b.calificacion);
        });

    }

    mostrarResultados(resultadosFiltrados);
}

filtroEstado.addEventListener("change", actualizarResultados);

ordenarCalificaciones.addEventListener("change", actualizarResultados);

actualizarResultados();





