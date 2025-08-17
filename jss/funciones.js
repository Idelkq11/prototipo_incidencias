// Navegación simple
function navIr(pagina) {
    window.location.href = pagina;
}

function logout() {
    alert("Sesión cerrada (simulada)");
    navIr("index.html");
}

// LOGIN
function loginBasico(email, password) {
    if (email && password) {
        alert("Inicio de sesión exitoso (simulado)");
        navIr("mapa.html");
    } else {
        alert("Por favor ingresa correo y contraseña");
    }
}

// REGISTRO
function validarRegistro(data) {
    if (!data.nombre || !data.email || !data.password || !data.confirm) {
        alert("Por favor completa todos los campos");
        return;
    }
    if (data.password !== data.confirm) {
        alert("Las contraseñas no coinciden");
        return;
    }
    alert("Registro exitoso (simulado)");
    navIr("index.html");
}

// OAUTH simulado
function simularOAuth(tipo) {
    alert(`Inicio de sesión con ${tipo} simulado`);
    navIr("mapa.html");
}

// MAPA
function cargarMapa() {
    const cont = document.getElementById("mapaSimulado");
    if (!cont) return;
    cont.innerHTML = `
        <div class="map-placeholder">
            <p><strong>Mapa simulado</strong></p>
            <button onclick="verDetalle()">Ver ejemplo de incidencia</button>
        </div>
    `;
}

function aplicarFiltros() {
    alert("Filtros aplicados (simulado)");
}
function limpiarFiltros() {
    document.getElementById("fProvincia").value = "";
    document.getElementById("fTipo").value = "";
    document.getElementById("fDesde").value = "";
    document.getElementById("fHasta").value = "";
}

// MODAL
function verDetalle() {
    document.getElementById("modal").setAttribute("aria-hidden", "false");
    document.getElementById("mTitulo").textContent = "Accidente en Av. Principal";
    document.getElementById("mFecha").textContent = "2025-08-13";
    document.getElementById("mDescripcion").textContent = "Descripción simulada de la incidencia.";
    document.getElementById("mProvincia").textContent = "Santo Domingo";
    document.getElementById("mMunicipio").textContent = "Este";
    document.getElementById("mBarrio").textContent = "Centro";
    document.getElementById("mMuertos").textContent = "0";
    document.getElementById("mHeridos").textContent = "1";
    document.getElementById("mPerdida").textContent = "5000";
    document.getElementById("mCoord").textContent = "18.5, -69.99";
}
function cerrarModal() {
    document.getElementById("modal").setAttribute("aria-hidden", "true");
}

// PANEL REPORTERO
function renderBienvenida() {
    const el = document.getElementById("bienvenida");
    if (el) el.textContent = "¡Hola, Reportero Simulado!";
}

function renderMisIncidencias() {
    const lista = document.getElementById("misIncidencias");
    if (!lista) return;
    lista.innerHTML = `
        <div class="item">
            <strong>Accidente en Av. Principal</strong>
            <span class="muted">2025-08-12</span>
        </div>
    `;
}

// REGISTRO DE INCIDENCIAS
function guardarIncidencia(data) {
    console.log("Incidencia simulada guardada:", data);
    alert("Incidencia guardada (simulada)");
    navIr("panel-reportero.html");
}

// PANEL /super
function cargarPendientes() {
    const lista = document.getElementById("pendientes");
    if (!lista) return;
    lista.innerHTML = `
        <div class="item">
            <strong>Pelea en el mercado</strong> - <button onclick="alert('Validado (simulado)')">Validar</button>
        </div>
    `;
}

function dibujarEstadisticas() {
    const canvas = document.getElementById("grafico");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#eee";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#000";
    ctx.fillText("Gráfico simulado", 10, 20);
}
