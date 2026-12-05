// Lógica de la página Contacto: conserva borrador en sessionStorage mientras el usuario escribe,
// valida el formulario en el evento submit, guarda la consulta en localStorage y muestra historial.

document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById("contact-form");
    const nombreInput = document.getElementById("nombre");
    const emailInput = document.getElementById("email");
    const mensajeInput = document.getElementById("mensaje");
    const feedback = document.getElementById("contact-feedback");
    const historialContenedor = document.getElementById("contact-history");

    if (!formulario || !window.OffStorage) return;

    function restaurarBorrador() {
        const borrador = window.OffStorage.obtenerBorradorContacto();
        if (nombreInput && borrador.nombre) nombreInput.value = borrador.nombre;
        if (emailInput && borrador.email) emailInput.value = borrador.email;
        if (mensajeInput && borrador.mensaje) mensajeInput.value = borrador.mensaje;
    }

    function guardarBorradorActual() {
        window.OffStorage.guardarBorradorContacto({
            nombre: nombreInput ? nombreInput.value : "",
            email: emailInput ? emailInput.value : "",
            mensaje: mensajeInput ? mensajeInput.value : ""
        });
    }

    function renderizarHistorial() {
        if (!historialContenedor) return;
        const consultas = window.OffStorage.obtenerConsultas();
        historialContenedor.innerHTML = "";

        if (consultas.length === 0) return;

        const titulo = document.createElement("h3");
        titulo.textContent = "Tus últimas consultas enviadas";
        historialContenedor.appendChild(titulo);

        const lista = document.createElement("div");
        lista.className = "history-list";

        consultas.slice(0, 3).forEach(function (consulta) {
            const item = document.createElement("article");
            item.className = "history-item";

            const cabecera = document.createElement("strong");
            cabecera.textContent = consulta.nombre + " (" + consulta.email + ") - " + consulta.fecha;

            const texto = document.createElement("p");
            texto.textContent = consulta.mensaje;

            item.appendChild(cabecera);
            item.appendChild(texto);
            lista.appendChild(item);
        });

        historialContenedor.appendChild(lista);
    }

    [nombreInput, emailInput, mensajeInput].forEach(function (campo) {
        if (!campo) return;
        campo.addEventListener("input", guardarBorradorActual);
    });

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const nombre = nombreInput ? nombreInput.value.trim() : "";
        const email = emailInput ? emailInput.value.trim() : "";
        const mensaje = mensajeInput ? mensajeInput.value.trim() : "";

        if (!nombre || !email || !mensaje) {
            if (feedback) {
                feedback.className = "feedback-banner feedback-error";
                feedback.textContent = "Completá todos los campos antes de enviar.";
            }
            return;
        }

        const consulta = {
            id: Date.now(),
            nombre: nombre,
            email: email,
            mensaje: mensaje,
            fecha: new Date().toLocaleDateString("es-AR")
        };

        window.OffStorage.guardarConsulta(consulta);
        window.OffStorage.limpiarBorradorContacto();
        formulario.reset();
        renderizarHistorial();

        if (feedback) {
            feedback.className = "feedback-banner feedback-success";
            feedback.textContent = "¡Mensaje enviado, " + nombre + "! Nos vamos a contactar a " + email + ".";
        }
        if (window.OffUI) {
            window.OffUI.mostrarToast("Consulta enviada correctamente");
        }
    });

    restaurarBorrador();
    renderizarHistorial();
});
