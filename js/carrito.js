// Lógica de la página Carrito: lee productos guardados en localStorage,
// permite modificar cantidades, eliminar, vaciar o confirmar el pedido.

document.addEventListener("DOMContentLoaded", function () {
    const listaContenedor = document.getElementById("cart-items");
    const resumenContenedor = document.getElementById("cart-summary");
    const subtotalEl = document.getElementById("cart-subtotal");
    const cantidadTotalEl = document.getElementById("cart-total-items");
    const btnVaciar = document.getElementById("clear-cart-btn");
    const btnFinalizar = document.getElementById("checkout-btn");
    const estadoMensaje = document.getElementById("cart-feedback");

    if (!listaContenedor || !window.OffData || !window.OffStorage || !window.OffUI) return;

    function buscarProducto(id) {
        return window.OffData.productos.find(function (p) {
            return p.id === id;
        });
    }

    function renderizarCarrito() {
        const carrito = window.OffStorage.obtenerCarrito();
        const basePath = window.OffUI.obtenerBasePath();
        listaContenedor.innerHTML = "";

        if (carrito.length === 0) {
            if (resumenContenedor) resumenContenedor.classList.add("hidden");

            const vacio = document.createElement("div");
            vacio.className = "empty-state";

            const texto = document.createElement("p");
            texto.textContent = "Tu carrito está vacío por el momento.";

            const enlace = document.createElement("a");
            enlace.href = "productos.html";
            enlace.className = "btn-secondary";
            enlace.textContent = "Explorar productos";

            vacio.appendChild(texto);
            vacio.appendChild(enlace);
            listaContenedor.appendChild(vacio);
            window.OffUI.actualizarContadorCarrito();
            return;
        }

        if (resumenContenedor) resumenContenedor.classList.remove("hidden");

        let totalPrecio = 0;
        let totalUnidades = 0;

        carrito.forEach(function (item) {
            const producto = buscarProducto(item.id);
            if (!producto) return;

            const subtotalItem = producto.precio * item.cantidad;
            totalPrecio += subtotalItem;
            totalUnidades += item.cantidad;

            const fila = document.createElement("article");
            fila.className = "cart-item";

            const img = document.createElement("img");
            img.src = basePath + producto.imagen;
            img.alt = producto.nombre;

            const info = document.createElement("div");
            info.className = "cart-item-info";

            const titulo = document.createElement("h3");
            titulo.textContent = producto.nombre;

            const precioUnit = document.createElement("p");
            precioUnit.className = "cart-item-unit";
            precioUnit.textContent = "Precio unitario: " + window.OffUI.formatearPrecio(producto.precio);

            info.appendChild(titulo);
            info.appendChild(precioUnit);

            const controles = document.createElement("div");
            controles.className = "cart-item-controls";

            const btnMenos = document.createElement("button");
            btnMenos.type = "button";
            btnMenos.className = "qty-btn";
            btnMenos.setAttribute("data-action", "decrease");
            btnMenos.setAttribute("data-id", String(producto.id));
            btnMenos.setAttribute("aria-label", "Disminuir cantidad de " + producto.nombre);
            btnMenos.textContent = "-";

            const qtySpan = document.createElement("span");
            qtySpan.className = "qty-value";
            qtySpan.textContent = String(item.cantidad);

            const btnMas = document.createElement("button");
            btnMas.type = "button";
            btnMas.className = "qty-btn";
            btnMas.setAttribute("data-action", "increase");
            btnMas.setAttribute("data-id", String(producto.id));
            btnMas.setAttribute("aria-label", "Aumentar cantidad de " + producto.nombre);
            btnMas.textContent = "+";

            const subtotalSpan = document.createElement("span");
            subtotalSpan.className = "cart-item-subtotal";
            subtotalSpan.textContent = window.OffUI.formatearPrecio(subtotalItem);

            const btnEliminar = document.createElement("button");
            btnEliminar.type = "button";
            btnEliminar.className = "btn-remove";
            btnEliminar.setAttribute("data-action", "remove");
            btnEliminar.setAttribute("data-id", String(producto.id));
            btnEliminar.textContent = "Eliminar";

            controles.appendChild(btnMenos);
            controles.appendChild(qtySpan);
            controles.appendChild(btnMas);
            controles.appendChild(subtotalSpan);
            controles.appendChild(btnEliminar);

            fila.appendChild(img);
            fila.appendChild(info);
            fila.appendChild(controles);
            listaContenedor.appendChild(fila);
        });

        if (subtotalEl) subtotalEl.textContent = window.OffUI.formatearPrecio(totalPrecio);
        if (cantidadTotalEl) cantidadTotalEl.textContent = String(totalUnidades);
        window.OffUI.actualizarContadorCarrito();
    }

    listaContenedor.addEventListener("click", function (evento) {
        const boton = evento.target.closest("[data-action]");
        if (!boton) return;

        const accion = boton.getAttribute("data-action");
        const id = Number(boton.getAttribute("data-id"));
        const carrito = window.OffStorage.obtenerCarrito();
        const item = carrito.find(function (entry) { return entry.id === id; });
        if (!item) return;

        if (accion === "increase") {
            window.OffStorage.actualizarCantidadCarrito(id, item.cantidad + 1);
        } else if (accion === "decrease") {
            window.OffStorage.actualizarCantidadCarrito(id, item.cantidad - 1);
        } else if (accion === "remove") {
            window.OffStorage.eliminarDelCarrito(id);
            window.OffUI.mostrarToast("Producto eliminado del carrito");
        }

        if (estadoMensaje) estadoMensaje.textContent = "";
        renderizarCarrito();
    });

    if (btnVaciar) {
        btnVaciar.addEventListener("click", function () {
            window.OffStorage.vaciarCarrito();
            if (estadoMensaje) {
                estadoMensaje.className = "feedback-banner";
                estadoMensaje.textContent = "Vaciaste el carrito.";
            }
            renderizarCarrito();
        });
    }

    if (btnFinalizar) {
        btnFinalizar.addEventListener("click", function () {
            const totalItems = window.OffStorage.obtenerTotalItemsCarrito();
            if (totalItems === 0) return;

            window.OffStorage.vaciarCarrito();
            renderizarCarrito();

            if (estadoMensaje) {
                estadoMensaje.className = "feedback-banner feedback-success";
                estadoMensaje.textContent = "¡Gracias por tu compra en Off.! Registramos tu pedido de " + totalItems + " producto(s).";
            }
            window.OffUI.mostrarToast("¡Pedido confirmado con éxito!");
        });
    }

    renderizarCarrito();
});
