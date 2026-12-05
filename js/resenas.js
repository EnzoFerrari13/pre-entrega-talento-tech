// Lógica de la página Reseñas: renderiza reseñas iniciales + reseñas guardadas en localStorage,
// calcula el promedio de estrellas, permite filtrar y publicar nuevas reseñas.

document.addEventListener("DOMContentLoaded", function () {
    const grilla = document.getElementById("reviews-grid");
    const resumen = document.getElementById("reviews-summary");
    const filtroSelect = document.getElementById("reviews-filter");
    const formulario = document.getElementById("review-form");
    const feedback = document.getElementById("review-feedback");

    if (!grilla || !window.OffData || !window.OffStorage) return;

    let filtroEstrellas = "todas";

    function obtenerTodasLasResenas() {
        const deUsuarios = window.OffStorage.obtenerResenasUsuario();
        return deUsuarios.concat(window.OffData.resenasIniciales);
    }

    function generarEstrellasTexto(cantidad) {
        let estrellas = "";
        for (let i = 1; i <= 5; i += 1) {
            estrellas += i <= cantidad ? "★" : "☆";
        }
        return estrellas;
    }

    function renderizarResumen(resenas) {
        if (!resumen) return;
        const total = resenas.length;
        const suma = resenas.reduce(function (acc, r) { return acc + Number(r.calificacion); }, 0);
        const promedio = total > 0 ? (suma / total).toFixed(1) : "0.0";
        resumen.textContent = "Calificación promedio: " + promedio + " / 5 (" + total + " reseñas)";
    }

    function renderizarResenas() {
        const todas = obtenerTodasLasResenas();
        renderizarResumen(todas);

        const filtradas = todas.filter(function (r) {
            if (filtroEstrellas === "todas") return true;
            if (filtroEstrellas === "5") return Number(r.calificacion) === 5;
            if (filtroEstrellas === "4") return Number(r.calificacion) === 4;
            return Number(r.calificacion) <= 3;
        });

        grilla.innerHTML = "";

        if (filtradas.length === 0) {
            const vacio = document.createElement("p");
            vacio.className = "empty-message";
            vacio.textContent = "Todavía no hay reseñas con esa calificación.";
            grilla.appendChild(vacio);
            return;
        }

        filtradas.forEach(function (resena) {
            const card = document.createElement("article");
            card.className = "review";

            const stars = document.createElement("div");
            stars.className = "review-stars";
            stars.setAttribute("aria-label", resena.calificacion + " de 5 estrellas");
            stars.textContent = generarEstrellasTexto(Number(resena.calificacion));

            const texto = document.createElement("p");
            texto.textContent = "\"" + resena.comentario + "\"";

            const autor = document.createElement("span");
            autor.textContent = "- " + resena.autor + (resena.fecha ? " (" + resena.fecha + ")" : "");

            card.appendChild(stars);
            card.appendChild(texto);
            card.appendChild(autor);
            grilla.appendChild(card);
        });
    }

    if (filtroSelect) {
        filtroSelect.addEventListener("change", function (evento) {
            filtroEstrellas = evento.target.value;
            renderizarResenas();
        });
    }

    if (formulario) {
        formulario.addEventListener("submit", function (evento) {
            evento.preventDefault();

            const nombreInput = document.getElementById("review-name");
            const ratingInput = document.getElementById("review-rating");
            const commentInput = document.getElementById("review-comment");

            const autor = nombreInput ? nombreInput.value.trim() : "";
            const calificacion = ratingInput ? Number(ratingInput.value) : 5;
            const comentario = commentInput ? commentInput.value.trim() : "";

            if (!autor || !comentario) {
                if (feedback) {
                    feedback.className = "feedback-banner feedback-error";
                    feedback.textContent = "Por favor completá tu nombre y tu comentario.";
                }
                return;
            }

            const nuevaResena = {
                id: Date.now(),
                autor: autor,
                calificacion: calificacion,
                comentario: comentario,
                fecha: new Date().toISOString().slice(0, 10)
            };

            window.OffStorage.guardarResenaUsuario(nuevaResena);
            formulario.reset();
            renderizarResenas();

            if (feedback) {
                feedback.className = "feedback-banner feedback-success";
                feedback.textContent = "¡Gracias! Tu reseña quedó guardada y publicada.";
            }
            if (window.OffUI) {
                window.OffUI.mostrarToast("Reseña publicada");
            }
        });
    }

    renderizarResenas();
});
