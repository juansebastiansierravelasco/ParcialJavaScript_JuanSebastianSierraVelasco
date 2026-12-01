import { protegerPagina } from "./auth.js";
import { obtenerUsuarios, guardarUsuarios } from "./storage.js";

// 1. Proteger la página
protegerPagina();

// 2. Obtener los usuarios
let usuarios = obtenerUsuarios() || [];
let identificacionOriginal = null;

// 3. Obtener los elementos HTML
const listaUsuarios = document.getElementById("lista-usuarios");
const campoIdentificacion = document.getElementById("identificacion");
const campoTelefono = document.getElementById("telefono");
const buscarUsuario = document.getElementById("buscar-usuario");

const botonRegistrar = document.getElementById("registrar-usuario");
const formularioRegistro = document.getElementById("formulario-registro");
const botonCancelar = document.getElementById("cancelar-registro");
const formularioUsuario = document.getElementById("formulario-usuario");
const totalUsuarios = document.getElementById("total-usuarios");

// 4. Validar que identificación y teléfono sean números
campoIdentificacion.addEventListener("input", () => {
    campoIdentificacion.value = campoIdentificacion.value.replace(/[^0-9]/g, "");
});

campoTelefono.addEventListener("input", () => {
    campoTelefono.value = campoTelefono.value.replace(/[^0-9]/g, "");
});

// 5. Mostrar usuarios en la tabla
function mostrarUsuarios(lista = usuarios) {

    listaUsuarios.replaceChildren();

    if (lista.length === 0) {
        const fila = document.createElement("tr");
        const celda = document.createElement("td");

        celda.textContent = "No se encontraron usuarios.";
        celda.colSpan = 10;

        fila.appendChild(celda);
        listaUsuarios.appendChild(fila);

        return;
    }

    lista.forEach((usuario) => {

        const fila = document.createElement("tr");

        const celdaIdentificacion = document.createElement("td");
        celdaIdentificacion.textContent = usuario.identificacion;
        fila.appendChild(celdaIdentificacion);

        const celdaNombre = document.createElement("td");
        celdaNombre.textContent = usuario.nombreCompleto;
        fila.appendChild(celdaNombre);

        const celdaEmail = document.createElement("td");
        celdaEmail.textContent = usuario.email;
        fila.appendChild(celdaEmail);

        const celdanacimiento=document.createElement("td")
        celdanacimiento.textContent = usuario.nacimiento;
        fila.appendChild(celdanacimiento);

        const celdaTelefono = document.createElement("td");
        celdaTelefono.textContent = usuario.telefono;
        fila.appendChild(celdaTelefono);

        const celdagenero=document.createElement("td");
        celdagenero.textContent=usuario.genero;
        fila.appendChild(celdagenero);

        const celdaCargo = document.createElement("td");
        celdaCargo.textContent = usuario.cargo;
        fila.appendChild(celdaCargo);

    

        const celdaAcciones = document.createElement("td");

        // Botón editar
        const botonEditar = document.createElement("button");
        botonEditar.textContent = "Editar";

        botonEditar.addEventListener("click", () => {

            formularioRegistro.style.display = "block";

            document.getElementById("identificacion").value = usuario.identificacion;
            document.getElementById("nombreCompleto").value = usuario.nombreCompleto;
            document.getElementById("email").value = usuario.email;
            document.getElementById("nacimiento").value=usuario.nacimiento;
            document.getElementById("telefono").value = usuario.telefono;
            document.getElementById("genero").value=usuario.genero;
            document.getElementById("cargo").value = usuario.cargo;
            document.getElementById("contrasena").value = usuario.contrasena;

            identificacionOriginal = usuario.identificacion;

        });

        celdaAcciones.appendChild(botonEditar);

        // Botón eliminar
        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";

        botonEliminar.addEventListener("click", () => {

            const confirmar = confirm("¿Estás seguro de eliminar este usuario?");

            if (!confirmar) {
                return;
            }

            usuarios = usuarios.filter((elemento) => {
                return elemento.identificacion !== usuario.identificacion;
            });

            guardarUsuarios(usuarios);
            filtrarUsuarios();

        });

        celdaAcciones.appendChild(botonEliminar);
        fila.appendChild(celdaAcciones);

        listaUsuarios.appendChild(fila);

    });

}

function actualizarContador() {
 const cuantos = usuarios.length;
 totalUsuarios.textContent = cuantos;
}

// 6. Filtrar usuarios por nombre o identificación
function filtrarUsuarios() {

    const textoBusqueda = buscarUsuario.value.trim().toLowerCase();

    const usuariosFiltrados = usuarios.filter((usuario) => {

        return usuario.nombreCompleto.toLowerCase().includes(textoBusqueda) ||
            usuario.identificacion.includes(textoBusqueda);

    });

    mostrarUsuarios(usuariosFiltrados);

}

// 7. Mostrar usuarios inicialmente
mostrarUsuarios();
actualizarContador();

// 8. Detectar escritura en el buscador
buscarUsuario.addEventListener("input", filtrarUsuarios);

// 9. Mostrar formulario de registro
botonRegistrar.addEventListener("click", () => {

    formularioRegistro.style.display = "block";

});

// 10. Cancelar registro o edición
botonCancelar.addEventListener("click", () => {

    formularioUsuario.reset();
    identificacionOriginal = null;
    formularioRegistro.style.display = "none";

});

// 11. Registrar o editar usuarios
formularioUsuario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const identificacion = campoIdentificacion.value.trim();
    const nombreCompleto = document.getElementById("nombreCompleto").value.trim();
    const email = document.getElementById("email").value.trim();
    const nacimiento=document.getElementById("nacimiento").value.trim();
    const telefono = campoTelefono.value.trim();
    const cargo = document.getElementById("cargo").value.trim();
    
    const contrasena = document.getElementById("contrasena").value;


    const genero=document.getElementById("genero").value;

    if (!/^[0-9]+$/.test(identificacion)) {
        alert("La identificación solamente debe contener números.");
        return;
    }

    if (!/^[0-9]+$/.test(telefono)) {
        alert("El teléfono solamente debe contener números.");
        return;
    }

    const usuarioExiste = usuarios.some((usuario) => {

        return (
            (usuario.identificacion === identificacion || usuario.email === email) &&
            usuario.identificacion !== identificacionOriginal
        );

    });

    if (usuarioExiste) {
        alert("Ya existe un usuario con esa identificación o correo electrónico.");
        return;
    }

    const nuevoUsuario = {
        identificacion: identificacion,
        nombreCompleto: nombreCompleto,
        email: email,
        nacimiento:nacimiento,
        genero:genero,
        telefono: telefono,
        cargo: cargo,
        contrasena: contrasena
    };

    if (identificacionOriginal !== null) {

        const indice = usuarios.findIndex((elemento) => {
            return elemento.identificacion === identificacionOriginal;
        });

        if (indice !== -1) {
            usuarios[indice] = nuevoUsuario;
        }

    } else {

        usuarios.push(nuevoUsuario);

    }

    identificacionOriginal = null;

    guardarUsuarios(usuarios);
    

    formularioUsuario.reset();
    formularioRegistro.style.display = "none";

    filtrarUsuarios();
    actualizarContador();

    alert("Usuario guardado correctamente.");

});
