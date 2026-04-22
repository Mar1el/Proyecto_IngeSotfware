// LOGIN
function login() {
    let user = document.getElementById("usuario").value;
    let pass = document.getElementById("password").value;

    let usuarios = [
        { usuario: "Usduario A", password: "1234", id: "001" },
        { usuario: "Usuario B", password: "1212", id: "002" }
    ];

    let encontrado = usuarios.find(u => 
        u.usuario === user && u.password === pass
    );

    if (encontrado) {
        localStorage.setItem("usuarioActivo", encontrado.usuario);
        localStorage.setItem("idActivo", encontrado.id); 
        window.location.href = "dashboard.html";
    } else {
        alert("Usuario o contraseña incorrectos");
    }
}

function mostrarUsuario() {
    let user = localStorage.getItem("usuarioActivo");
    let elemento = document.getElementById("usuarioActivo");

    if (elemento && user) {
        elemento.textContent = "Bienvenido, " + user;
    }
}


// GUARDAR ASISTENCIA
function guardar(tipo) {
    let nombre = document.getElementById("nombre").value;
    let fecha = new Date().toLocaleString();

    let idActivo = localStorage.getItem("idActivo");

    if (nombre !== idActivo) {
        alert("Solo puedes registrar tu propio ID");
        return;
    }

    let lista = JSON.parse(localStorage.getItem("asistencias")) || [];

    let ultimo = lista[lista.length - 1];

    if (ultimo && ultimo.nombre === nombre && ultimo.tipo === tipo) {
        alert("No puedes repetir la misma acción");
        return;
    }

    lista.push({ nombre, tipo, fecha });

    localStorage.setItem("asistencias", JSON.stringify(lista));

    mostrar();
}

// MOSTRAR ASISTENCIAS
function mostrar() {
    let lista = JSON.parse(localStorage.getItem("asistencias")) || [];
    let tbody = document.getElementById("lista");

    if (!tbody) return;

    tbody.innerHTML = "";

    lista.forEach(item => {
        tbody.innerHTML += `
        <tr>
            <td>${item.nombre}</td>
            <td>${item.tipo}</td>
            <td>${item.fecha}</td>
        </tr>
        `;
    });
}


// BORRAR ASISTENCIAS (extra 🔥)
function borrar() {
    localStorage.removeItem("asistencias");
    mostrar();
}


// CARGAR AL ABRIR LA PÁGINA
document.addEventListener("DOMContentLoaded", () => {
    mostrar();
    mostrarUsuario();
})

function exportarExcel() {

    let lista = JSON.parse(localStorage.getItem("asistencias")) || [];

    if (lista.length === 0) {
        alert("No hay datos para exportar");
        return;
    }

    let contenido = "Nombre,Tipo,Fecha\n";

    lista.forEach(item => {
        contenido += `${item.nombre},${item.tipo},${item.fecha}\n`;
    });

    let blob = new Blob([contenido], { type: "text/csv;charset=utf-8;" });

    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "historial_asistencias.csv";
    link.click();

    alert("Exportando...");
}

function cerrarSesion() {
    localStorage.removeItem("usuarioActivo");
    localStorage.removeItem("idActivo");

    window.location.href = "index.html";
}

function verificarSesion() {
    let user = localStorage.getItem("usuarioActivo");

    if (!user) {
        window.location.href = "index.html";
    }
}