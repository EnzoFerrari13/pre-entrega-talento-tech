// Lógica de la página Productos: renderizado dinámico desde arreglo de objetos,
// filtrado por categoría, búsqueda por texto, ordenamiento y agregado al carrito.

document.addEventListener("DOMContentLoaded", function () {
    const contenedor = document.getElementById("products-container");
    const filtrosContenedor = document.getElementById("category-filters");
    const buscador = document.getElementById("product-search");
    const selectorOrden = document.getElementById("product-sort");
    const contadorResultados = document.getElementById("products-count");

    if (!contenedor || !window.OffData || !window.OffUI || !window.OffStorage) return;

    const productos = window.OffData.productos;
    let categoriaActiva = "Todas";
    let textoBusqueda = "";
    let ordenActivo = "destacados";

    function renderizarFiltros() {
        if (!filtrosContenedor) return;
        const categorias = ["Todas"];
        productos.forEach(function (p) {
            if (categorias.indexOf(p.categoria) === -1) {
                categorias.push(p.categoria);
            }
        });

        filtrosContenedor.innerHTML = "";
        categorias.forEach(function (cat) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "filter-btn" + (cat === categoriaActiva ? " active" : "");
            btn.setAttribute("data-category", cat);
            btn.textContent = cat;
            filtrosContenedor.appendChild(btn);
        });
    }

    function obtenerProductosFiltrados() {
        const filtrados = productos.filter(function (p) {
            const coincideCategoria = categoriaActiva === "Todas" || p.categoria === categoriaActiva;
            const query = textoBusqueda.trim().toLowerCase();
            const coincideTexto = !query ||
                p.nombre.toLowerCase().indexOf(query) !== -1 ||
                p.descripcion.toLowerCase().indexOf(query) !== -1 ||
                p.categoria.toLowerCase().indexOf(query) !== -1;
            return coincideCategoria && coincideTexto;
        });

        if (ordenActivo === "precio-asc") {
            filtrados.sort(function (a, b) { return a.precio - b.precio; });
        } else if (ordenActivo === "precio-desc") {
            filtrados.sort(function (a, b) { return b.precio - a.precio; });
        } else if (ordenActivo === "nombre") {
            filtrados.sort(function (a, b) { return a.nombre.localeCompare(b.nombre, "es"); });
        }

        return filtrados;
    }

    function renderizarProductos() {
        const lista = obtenerProductosFiltrados();
        contenedor.innerHTML = "";

        if (contadorResultados) {
            contadorResultados.textContent = "Mostrando " + lista.length + " de " + productos.length + " productos";
        }

        if (lista.length === 0) {
            const vacio = document.createElement("p");
            vacio.className = "empty-message";
            vacio.textContent = "No encontramos productos que coincidan con tu búsqueda.";
            contenedor.appendChild(vacio);
            return;
        }

        lista.forEach(function (producto) {
            contenedor.appendChild(window.OffUI.crearTarjetaProducto(producto));
        });
    }

    if (filtrosContenedor) {
        filtrosContenedor.addEventListener("click", function (evento) {
            const boton = evento.target.closest("[data-category]");
            if (!boton) return;
            categoriaActiva = boton.getAttribute("data-category");
            renderizarFiltros();
            renderizarProductos();
        });
    }

    if (buscador) {
        buscador.addEventListener("input", function (evento) {
            textoBusqueda = evento.target.value;
            renderizarProductos();
        });
    }

    if (selectorOrden) {
        selectorOrden.addEventListener("change", function (evento) {
            ordenActivo = evento.target.value;
            renderizarProductos();
        });
    }

    contenedor.addEventListener("click", function (evento) {
        const boton = evento.target.closest("[data-add-id]");
        if (!boton) return;
        const id = Number(boton.getAttribute("data-add-id"));
        const producto = productos.find(function (p) { return p.id === id; });
        if (!producto) return;

        window.OffStorage.agregarAlCarrito(id, 1);
        window.OffUI.actualizarContadorCarrito();
        window.OffUI.mostrarToast("Agregaste \"" + producto.nombre + "\" al carrito");
    });

    renderizarFiltros();
    renderizarProductos();
});
