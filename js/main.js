// Funcionalidades compartidas en todo el sitio: navegación móvil, contador del carrito,
// notificaciones toast, utilidades de formato y productos destacados en Inicio.

window.OffUI = (function () {
    function obtenerBasePath() {
        return document.body.getAttribute("data-base-path") || "";
    }

    function formatearPrecio(valor) {
        return "$" + Number(valor).toLocaleString("es-AR");
    }

    function actualizarContadorCarrito() {
        const badge = document.getElementById("cart-count");
        if (!badge || !window.OffStorage) return;
        const total = window.OffStorage.obtenerTotalItemsCarrito();
        badge.textContent = String(total);
        badge.setAttribute("aria-label", total + " productos en el carrito");
    }

    function mostrarToast(mensaje) {
        let toast = document.getElementById("off-toast");
        if (!toast) {
            toast = document.createElement("div");
            toast.id = "off-toast";
            toast.className = "toast";
            toast.setAttribute("role", "status");
            toast.setAttribute("aria-live", "polite");
            document.body.appendChild(toast);
        }

        toast.textContent = mensaje;
        toast.classList.add("toast-visible");

        clearTimeout(toast._timerId);
        toast._timerId = setTimeout(function () {
            toast.classList.remove("toast-visible");
        }, 2600);
    }

    function crearTarjetaProducto(producto) {
        const basePath = obtenerBasePath();
        const article = document.createElement("article");
        article.className = "card";
        article.setAttribute("data-id", String(producto.id));

        const img = document.createElement("img");
        img.src = basePath + producto.imagen;
        img.alt = producto.nombre;
        img.loading = "lazy";

        const badge = document.createElement("span");
        badge.className = "card-category";
        badge.textContent = producto.categoria;

        const title = document.createElement("h3");
        title.textContent = producto.nombre;

        const desc = document.createElement("p");
        desc.className = "card-description";
        desc.textContent = producto.descripcion;

        const footer = document.createElement("div");
        footer.className = "card-footer";

        const price = document.createElement("span");
        price.className = "card-price";
        price.textContent = formatearPrecio(producto.precio);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-add-cart";
        btn.setAttribute("data-add-id", String(producto.id));
        btn.textContent = "Agregar al carrito";

        footer.appendChild(price);
        footer.appendChild(btn);

        article.appendChild(img);
        article.appendChild(badge);
        article.appendChild(title);
        article.appendChild(desc);
        article.appendChild(footer);

        return article;
    }

    function inicializarMenuMovil() {
        const toggle = document.getElementById("nav-toggle");
        const nav = document.getElementById("main-nav");
        if (!toggle || !nav) return;

        toggle.addEventListener("click", function () {
            const abierto = nav.classList.toggle("nav-open");
            toggle.setAttribute("aria-expanded", String(abierto));
        });
    }

    function inicializarDestacadosInicio() {
        const contenedor = document.getElementById("featured-products");
        if (!contenedor || !window.OffData) return;

        const destacados = window.OffData.productos.filter(function (p) {
            return p.destacado;
        });

        contenedor.innerHTML = "";
        destacados.forEach(function (producto) {
            contenedor.appendChild(crearTarjetaProducto(producto));
        });

        contenedor.addEventListener("click", function (evento) {
            const boton = evento.target.closest("[data-add-id]");
            if (!boton) return;
            const id = Number(boton.getAttribute("data-add-id"));
            const producto = window.OffData.productos.find(function (p) {
                return p.id === id;
            });
            if (!producto) return;

            window.OffStorage.agregarAlCarrito(id, 1);
            actualizarContadorCarrito();
            mostrarToast("Agregaste \"" + producto.nombre + "\" al carrito");
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        inicializarMenuMovil();
        actualizarContadorCarrito();
        inicializarDestacadosInicio();
    });

    return {
        obtenerBasePath: obtenerBasePath,
        formatearPrecio: formatearPrecio,
        actualizarContadorCarrito: actualizarContadorCarrito,
        mostrarToast: mostrarToast,
        crearTarjetaProducto: crearTarjetaProducto
    };
})();
