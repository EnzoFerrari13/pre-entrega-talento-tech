// Utilidades de almacenamiento usando localStorage y sessionStorage
window.OffStorage = (function () {
    const KEYS = {
        CARRITO: "off_carrito",
        RESENAS: "off_resenas_usuario",
        CONSULTAS: "off_consultas",
        BORRADOR_CONTACTO: "off_contacto_borrador"
    };

    function leerJSON(storage, clave, valorPorDefecto) {
        try {
            const raw = storage.getItem(clave);
            return raw ? JSON.parse(raw) : valorPorDefecto;
        } catch (error) {
            console.warn("No se pudo leer almacenamiento:", error);
            return valorPorDefecto;
        }
    }

    function guardarJSON(storage, clave, valor) {
        try {
            storage.setItem(clave, JSON.stringify(valor));
            return true;
        } catch (error) {
            console.warn("No se pudo guardar en almacenamiento:", error);
            return false;
        }
    }

    // --- Carrito (localStorage) ---
    function obtenerCarrito() {
        return leerJSON(localStorage, KEYS.CARRITO, []);
    }

    function guardarCarrito(carrito) {
        guardarJSON(localStorage, KEYS.CARRITO, carrito);
    }

    function agregarAlCarrito(productoId, cantidad) {
        const cant = cantidad || 1;
        const carrito = obtenerCarrito();
        const existente = carrito.find(function (item) {
            return item.id === productoId;
        });

        if (existente) {
            existente.cantidad += cant;
        } else {
            carrito.push({ id: productoId, cantidad: cant });
        }

        guardarCarrito(carrito);
        return carrito;
    }

    function actualizarCantidadCarrito(productoId, nuevaCantidad) {
        let carrito = obtenerCarrito();
        if (nuevaCantidad <= 0) {
            carrito = carrito.filter(function (item) {
                return item.id !== productoId;
            });
        } else {
            carrito = carrito.map(function (item) {
                if (item.id === productoId) {
                    return { id: item.id, cantidad: nuevaCantidad };
                }
                return item;
            });
        }
        guardarCarrito(carrito);
        return carrito;
    }

    function eliminarDelCarrito(productoId) {
        const carrito = obtenerCarrito().filter(function (item) {
            return item.id !== productoId;
        });
        guardarCarrito(carrito);
        return carrito;
    }

    function vaciarCarrito() {
        guardarCarrito([]);
        return [];
    }

    function obtenerTotalItemsCarrito() {
        return obtenerCarrito().reduce(function (total, item) {
            return total + item.cantidad;
        }, 0);
    }

    // --- Reseñas de usuarios (localStorage) ---
    function obtenerResenasUsuario() {
        return leerJSON(localStorage, KEYS.RESENAS, []);
    }

    function guardarResenaUsuario(resena) {
        const resenas = obtenerResenasUsuario();
        resenas.unshift(resena);
        guardarJSON(localStorage, KEYS.RESENAS, resenas);
        return resenas;
    }

    // --- Consultas de contacto (localStorage) y borrador (sessionStorage) ---
    function obtenerConsultas() {
        return leerJSON(localStorage, KEYS.CONSULTAS, []);
    }

    function guardarConsulta(consulta) {
        const consultas = obtenerConsultas();
        consultas.unshift(consulta);
        guardarJSON(localStorage, KEYS.CONSULTAS, consultas);
        return consultas;
    }

    function obtenerBorradorContacto() {
        return leerJSON(sessionStorage, KEYS.BORRADOR_CONTACTO, {
            nombre: "",
            email: "",
            mensaje: ""
        });
    }

    function guardarBorradorContacto(borrador) {
        guardarJSON(sessionStorage, KEYS.BORRADOR_CONTACTO, borrador);
    }

    function limpiarBorradorContacto() {
        try {
            sessionStorage.removeItem(KEYS.BORRADOR_CONTACTO);
        } catch (error) {
            console.warn("No se pudo limpiar borrador:", error);
        }
    }

    return {
        obtenerCarrito: obtenerCarrito,
        agregarAlCarrito: agregarAlCarrito,
        actualizarCantidadCarrito: actualizarCantidadCarrito,
        eliminarDelCarrito: eliminarDelCarrito,
        vaciarCarrito: vaciarCarrito,
        obtenerTotalItemsCarrito: obtenerTotalItemsCarrito,
        obtenerResenasUsuario: obtenerResenasUsuario,
        guardarResenaUsuario: guardarResenaUsuario,
        obtenerConsultas: obtenerConsultas,
        guardarConsulta: guardarConsulta,
        obtenerBorradorContacto: obtenerBorradorContacto,
        guardarBorradorContacto: guardarBorradorContacto,
        limpiarBorradorContacto: limpiarBorradorContacto
    };
})();
