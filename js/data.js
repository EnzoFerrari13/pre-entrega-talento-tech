// Catálogo de productos y reseñas iniciales para Off.
// Se expone en window.OffData para funcionar tanto en servidor local como abriendo index.html directamente.

window.OffData = (function () {
    const productos = [
        {
            id: 1,
            nombre: "Auriculares Off Pulse",
            categoria: "Audio",
            precio: 45990,
            destacado: true,
            descripcion: "Auriculares inalámbricos con cancelación de ruido activa y hasta 30 horas de batería.",
            imagen: "assets/img/auriculares.svg"
        },
        {
            id: 2,
            nombre: "Teclado Mecánico Off Key 65",
            categoria: "Periféricos",
            precio: 62500,
            destacado: true,
            descripcion: "Teclado compacto 65% con switches táctiles silenciosos e iluminación blanca regulable.",
            imagen: "assets/img/teclado.svg"
        },
        {
            id: 3,
            nombre: "Mouse Ergonómico Off Glide",
            categoria: "Periféricos",
            precio: 28900,
            destacado: true,
            descripcion: "Mouse inalámbrico recargable con sensor óptico de precisión y conexión dual Bluetooth/USB.",
            imagen: "assets/img/mouse.svg"
        },
        {
            id: 4,
            nombre: "Parlante Portátil Off Wave",
            categoria: "Audio",
            precio: 38400,
            destacado: false,
            descripcion: "Sonido envolvente 360°, resistencia a salpicaduras IPX6 y micrófono integrado para llamadas.",
            imagen: "assets/img/parlante.svg"
        },
        {
            id: 5,
            nombre: "Smartwatch Off Sync",
            categoria: "Wearables",
            precio: 74000,
            destacado: true,
            descripcion: "Pantalla AMOLED, monitoreo de ritmo cardíaco, sueño y notificaciones inteligentes.",
            imagen: "assets/img/smartwatch.svg"
        },
        {
            id: 6,
            nombre: "Hub USB-C Off Link 7 en 1",
            categoria: "Accesorios",
            precio: 24500,
            destacado: false,
            descripcion: "Adaptador de aluminio con salida HDMI 4K, 3 puertos USB 3.0, lector SD y carga rápida PD.",
            imagen: "assets/img/hub.svg"
        },
        {
            id: 7,
            nombre: "Lámpara de Escritorio Off Glow",
            categoria: "Accesorios",
            precio: 31200,
            destacado: false,
            descripcion: "Barra LED para monitor con control táctil de brillo y temperatura de color antirreflejo.",
            imagen: "assets/img/lampara.svg"
        },
        {
            id: 8,
            nombre: "Mousepad XL Off Desk",
            categoria: "Accesorios",
            precio: 14900,
            destacado: false,
            descripcion: "Superficie microtexturizada de 80x35 cm con base de goma antideslizante y bordes cosidos.",
            imagen: "assets/img/mousepad.svg"
        }
    ];

    const resenasIniciales = [
        {
            id: 101,
            autor: "Valentina Gómez",
            calificacion: 5,
            comentario: "Excelente servicio, muy rápido el envío y los auriculares suenan increíble.",
            fecha: "2026-10-12"
        },
        {
            id: 102,
            autor: "Mateo Fernández",
            calificacion: 5,
            comentario: "Me encantó la calidad del teclado mecánico. Súper cómodo para programar todo el día.",
            fecha: "2026-10-25"
        },
        {
            id: 103,
            autor: "Lucía Pereyra",
            calificacion: 4,
            comentario: "Volveré a comprar sin dudas. El hub USB-C me solucionó la vida con la notebook.",
            fecha: "2026-11-04"
        },
        {
            id: 104,
            autor: "Santiago Ruiz",
            calificacion: 5,
            comentario: "Atención al cliente de 10. Me asesoraron antes de elegir el mouse y llegó al día siguiente.",
            fecha: "2026-11-19"
        }
    ];

    return {
        productos: productos,
        resenasIniciales: resenasIniciales
    };
})();
