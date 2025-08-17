function login(event) {
    event.preventDefault();
    alert("Inicio de sesión simulado");
    window.location.href = "panel.html";
}

function registroUsuario(event) {
    event.preventDefault();
    alert("Registro de usuario simulado");
    window.location.href = "index.html";
}

function registrarIncidencia(event) {
    event.preventDefault();
    alert("Incidencia registrada (simulado)");
    window.location.href = "lista_incidencias.html";
}

function aprobarReporte(id) {
    alert("Reporte " + id + " aprobado (simulado)");
}

function rechazarReporte(id) {
    alert("Reporte " + id + " rechazado (simulado)");
}
