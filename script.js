
let carritoItems = JSON.parse(localStorage.getItem("carritoItems")) || [];
let totalMonto = parseFloat(localStorage.getItem("totalMonto")) || 0;
let listaFavoritos = JSON.parse(localStorage.getItem("listaFavoritos")) || [];
let usuarioLogueado = localStorage.getItem("usuarioLogueado") === "true";

let intervaloTimer = null;

// ===== UBICACIÓN REAL DEL LOCAL: Pizza Mape's, Surinam, Trujillo =====
// Tip: en Google Maps haz clic derecho sobre tu local y copia las coordenadas.
const LOCAL_DIRECCION = "Pizza Mape's, Surinam, Trujillo 13011, La Libertad, Perú";
const LOCAL_LAT = -8.1125; 
const LOCAL_LNG = -79.0355;
const RADIO_COBERTURA_KM = 8;
const DESTINO_DEFECTO = { lat: -8.1116, lng: -79.0288 }; // Plaza de Armas de Trujillo
const TIEMPO_ENTREGA_SEG = 25 * 60;

const catalogoPizzas = [
    { id: 1, nombre: "Continental", precio: 22.00, personas: "1", img: "img/pizza Continentalle.jpg" },
    { id: 2, nombre: "Española", precio: 24.00, personas: "2", img: "img/pizza Española.jpg" },
    { id: 3, nombre: "All The Meats", precio: 36.00, personas: "3-4", img: "img/pizza All The Meats.webp" },
    { id: 4, nombre: "The Works", precio: 38.00, personas: "3-4", img: "img/pizza The Works.jpg" },
    { id: 5, nombre: "Veggie 6 Quesos", precio: 32.00, personas: "2", img: "img/pizza Veggie 6 Quesos.jpg" },
    { id: 6, nombre: "Tocino 6 Quesos", precio: 34.00, personas: "3-4", img: "img/pizza Tocino 6 Quesos.webp" },
    { id: 7, nombre: "Hawaiana Chicken BBQ", precio: 30.00, personas: "2", img: "img/pizza Hawaiana Chicken BBQ.jpg" },
    { id: 8, nombre: "Pizza Romana", precio: 28.00, personas: "2", img: "img/Pizza Romana.JPG" },
    { id: 9, nombre: "Pizza Al Taglio", precio: 25.00, personas: "1", img: "img/Pizza Al Taglio.webp" },
    { id: 10, nombre: "Marinera", precio: 35.00, personas: "3-4", img: "img/pizza Marinera.jpg" },
    { id: 11, nombre: "Cuatro Estaciones", precio: 33.00, personas: "3-4", img: "img/pizza Cuatro Estaciones.jpg" },
    { id: 12, nombre: "Fungi (Champiñones)", precio: 26.00, personas: "2", img: "img/Pizza Fungi (Champiñones).jpg" },
    { id: 13, nombre: "Carbonara", precio: 32.00, personas: "3-4", img: "img/pizza Carbonara.jpg" },
    { id: 14, nombre: "Prosciutto", precio: 38.00, personas: "3-4", img: "img/pizza Prosciutto.jpg" },
    { id: 15, nombre: "Pizza Turca", precio: 29.00, personas: "2", img: "img/pizza turca.jpg" },
    { id: 16, nombre: "Pizza de Jamón y Rúcula", precio: 31.00, personas: "2", img: "img/Pizza de Jamón y Rúcula.jpg" },
    { id: 17, nombre: "Pizza de Pan Frito", precio: 20.00, personas: "1", img: "img/Pizza de Pan Frito.jpg" },
    { id: 18, nombre: "Pizza al Pesto", precio: 27.00, personas: "2", img: "img/Pizza al Pesto.webp" },
    { id: 19, nombre: "Pizza de Salmón Ahumado", precio: 42.00, personas: "3-4", img: "img/Pizza de Salmón Ahumado.jpg" },
    { id: 20, nombre: "Pizza Andina", precio: 28.00, personas: "2", img: "img/Pizza Andina.jpg" },
    { id: 21, nombre: "De la Casa Carnes", precio: 39.00, personas: "5+", img: "img/pizza De la Casa Carnes.webp" },
    { id: 22, nombre: "Pizza Bacon Especial", precio: 34.00, personas: "3-4", img: "img/pizza  Bacon Especial.jpg" },
    { id: 23, nombre: "Pizza Trufada & Queso", precio: 45.00, personas: "3-4", img: "img/pizza Trufada & Queso.jpg" },
    { id: 24, nombre: "Pizza Veggie Supreme", precio: 28.00, personas: "2", img: "img/pizza Vegetariana.jpg" },
    { id: 25, nombre: "Pizza Artesanal Mape's", precio: 25.00, personas: "2", img: "img/pizza-artesanal.jpg" },
    { id: 26, nombre: "Pepperoni Clásica", precio: 28.00, personas: "2", img: "img/pizza Pepperoni Clásica.jpg" },
    { id: 27, nombre: "Hawaiana Especial", precio: 27.00, personas: "2", img: "img/pizza Hawaiana Especial.jpg" },
    { id: 28, nombre: "Mape's Suprema", precio: 35.00, personas: "3-4", img: "img/pizza Suprema.jpg" },
    { id: 29, nombre: "Cuatro Quesos Tradicional", precio: 34.00, personas: "3-4", img: "img/pizza Cuatro Quesos.jpg" },
    { id: 30, nombre: "Margarita Italiana", precio: 22.00, personas: "1", img: "img/pizza Margarita.jpg" },
    { id: 31, nombre: "Carnívora Deluxe", precio: 40.00, personas: "5+", img: "img/pizza Carnívora.jpg" },
    { id: 32, nombre: "Pollo BBQ Especial", precio: 33.00, personas: "3-4", img: "img/pizza de pollo a la bbq.jpg" },
    { id: 33, nombre: "Trufada de la Casa", precio: 46.00, personas: "3-4", img: "img/pizza Trufada & Queso.jpg" }
];

const catalogoComplementos = [
    { nombre: "Tequeños de Queso", categoria: "Complementos", desc: "Tequeños rellenos de queso.", precio: 15.00, img: "img/tequeños.jpg" },
    { nombre: "Alitas BBQ x6", categoria: "Complementos", desc: "Seis alitas bañadas en salsa BBQ.", precio: 22.00, img: "img/alitas.jpg" },
    { nombre: "Pan al Ajo", categoria: "Complementos", desc: "Pan crocante con mantequilla y ajo.", precio: 10.00, img: "img/pan-ajo.jpg" },
    { nombre: "Papas Fritas", categoria: "Complementos", desc: "Porción de papas fritas.", precio: 12.00, img: "img/papas.jpg" },
    { nombre: "Guacamole", categoria: "Complementos", desc: "Tazón de guacamole.", precio: 8.00, img: "img/guacamole.webp" },
    { nombre: "Inca Kola 1.5L", categoria: "Bebidas", desc: "Gaseosa Inca Kola familiar.", precio: 9.00, img: "img/inca-kola.jpg" },
    { nombre: "Coca Cola 1.5L", categoria: "Bebidas", desc: "Gaseosa Coca Cola familiar.", precio: 9.00, img: "img/coca-cola.jpg" },
    { nombre: "Agua Mineral", categoria: "Bebidas", desc: "Agua mineral de 600 ml.", precio: 4.00, img: "img/agua.jpg" },
    { nombre: "Sprite", categoria: "Bebidas", desc: "Gaseosa Sprite de 600 ml.", precio: 4.00, img: "img/sprite.webp" },
    { nombre: "Chicha Morada", categoria: "Bebidas", desc: "Refrescante chicha morada.", precio: 7.00, img: "img/chicha.jpg" },
    { nombre: "Torta de Chocolate", categoria: "Postres", desc: "Torta húmeda de chocolate.", precio: 12.00, img: "img/torta-chocolate.jpg" },
    { nombre: "Cheesecake de Fresa", categoria: "Postres", desc: "Cheesecake con salsa de fresa.", precio: 14.00, img: "img/cheesecake.jpg" },
    { nombre: "Brownie", categoria: "Postres", desc: "Brownie de chocolate.", precio: 8.00, img: "img/brownie.jpg" },
    { nombre: "Helado", categoria: "Postres", desc: "Helado de vainilla y chocolate.", precio: 7.00, img: "img/helado.jpg" },
    { nombre: "Cupcake", categoria: "Postres", desc: "Cupcake de vainilla con chispas.", precio: 6.00, img: "img/cupcake.webp" }
];

const promosImperdibles = [
    { id: 101, nombre: "Cyber Duo Clásico Familiar", desc: "2 Pizzas Familiares + Gaseosa", precio: 49.90, img: "img/pizza Continentalle.jpg" },
    { id: 102, nombre: "Cyber Trío Grande Clásico", desc: "3 Pizzas Grandes Clásicas", precio: 59.90, img: "img/pizza Española.jpg" },
    { id: 103, nombre: "Pizza Todas las Carnes", desc: "1 Pizza Todas las Carnes", precio: 44.90, img: "img/todasLasCarnes.webp" },
    { id: 104, nombre: "Combo Especial Familiar + Pepperoni", desc: "1 Pizza Hawaiana + 1 Pizza de Pepperoni", precio: 54.90, img: "img/ComboEspecialFamiliarPepperoni.webp" }
];

function escaparTextoJS(texto) {
    return String(texto).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, "\\n").replace(/\r/g, "\\r");
}

function guardarCarrito() {
    localStorage.setItem("carritoItems", JSON.stringify(carritoItems));
    localStorage.setItem("totalMonto", totalMonto.toString());
}

function guardarFavoritos() {
    localStorage.setItem("listaFavoritos", JSON.stringify(listaFavoritos));
}

document.addEventListener("DOMContentLoaded", function () {
    actualizarBadgeCarrito();
    cambiarVista("menu");
    renderizarPizzas(catalogoPizzas);
    renderizarTablaCarta();
    renderizarPromos();
    renderizarComplementos();

    // Parece que actualizar el mapa sin querer muestra la ubicacion incorrecta
    //cargarMapasLocal();
});

function cambiarVista(vista) {
    const secciones = document.querySelectorAll(".vista-seccion");
    secciones.forEach(sec => { sec.style.display = "none"; });
    const vistaDestino = document.getElementById("vista-" + vista);
    if (vistaDestino) {
        vistaDestino.style.display = "block";
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

function actualizarBadgeCarrito() {
    const elMonto = document.getElementById("monto-carrito");
    if (elMonto) { elMonto.innerText = totalMonto.toFixed(2); }
}

function renderizarPizzas(lista) {
    const contenedor = document.getElementById("contenedor-menu-principal");
    if (!contenedor) return;
    let html = "";
    lista.forEach(pizza => {
        const esFavorito = listaFavoritos.some(f => f.nombre === pizza.nombre);
        const corazonColor = esFavorito ? "#ef4444" : "#ccc";
        const nombreSeguro = escaparTextoJS(pizza.nombre);
        const imagenSegura = escaparTextoJS(pizza.img);
        const pPersonal = (pizza.precio * 0.6).toFixed(2);
        const pMediana = (pizza.precio * 0.85).toFixed(2);
        const pFamiliar = pizza.precio.toFixed(2);
        html += `
            <div class="tarjeta-pizza-grande" onclick="abrirDetallePizzaCompleto('${nombreSeguro}', ${pizza.precio}, '${imagenSegura}')">
                <span class="corazon-favorito" onclick="event.stopPropagation(); toggleFavorito(this, '${nombreSeguro}', ${pizza.precio}, '${imagenSegura}')" style="color:${corazonColor}; font-size:20px; cursor:pointer;">❤️</span>
                <img src="${pizza.img}" alt="${pizza.nombre}">
                <h3>${pizza.nombre}</h3>
                <p class="descripcion">Ideal para: ${pizza.personas} personas</p>
                <div style="background:#fff; padding:8px; border-radius:6px; margin:8px 0; border:1px solid #f3e8d8; font-size:13px; text-align:left;">
                    <div><strong>Personal (22cm):</strong> S/ ${pPersonal}</div>
                    <div><strong>Mediana (30cm):</strong> S/ ${pMediana}</div>
                    <div><strong>Familiar (38cm):</strong> S/ ${pFamiliar}</div>
                </div>
                <button type="button" class="btn-agregar-pedido" onclick="event.stopPropagation(); abrirDetallePizzaCompleto('${nombreSeguro}', ${pizza.precio}, '${imagenSegura}')" style="margin-top:5px; padding:8px 12px; background:#b91c1c; color:white; border:none; border-radius:4px; font-weight:bold; cursor:pointer;">Pedir Pizza</button>
            </div>
        `;
    });
    contenedor.innerHTML = html;
}

function renderizarPromos() {
    const contenedor = document.getElementById("grid-10-promos");
    if (!contenedor) return;
    let html = "";
    promosImperdibles.forEach(promo => {
        const nombreSeguro = escaparTextoJS(promo.nombre);
        const imagenSegura = escaparTextoJS(promo.img);
        html += `
            <div class="tarjeta-pizza-grande" onclick="abrirDetallePizzaCompleto('${nombreSeguro}', ${promo.precio}, '${imagenSegura}')">
                <img src="${promo.img}" alt="${promo.nombre}">
                <h3>${promo.nombre}</h3>
                <p class="descripcion">${promo.desc}</p>
                <span class="precio">S/ ${promo.precio.toFixed(2)}</span>
                <button type="button" class="btn-agregar-pedido" onclick="event.stopPropagation(); abrirDetallePizzaCompleto('${nombreSeguro}', ${promo.precio}, '${imagenSegura}')" style="margin-top:8px; padding:8px 12px; background:#b91c1c; color:white; border:none; border-radius:4px; font-weight:bold; cursor:pointer;">Aprovechar Promo</button>
            </div>
        `;
    });
    contenedor.innerHTML = html;
}

function renderizarComplementos() {
    const contenedor = document.getElementById("grid-complementos-masivos");
    if (!contenedor) return;
    const categorias = ["Complementos", "Bebidas", "Postres"];
    let html = "";
    categorias.forEach(categoria => {
        const productosCategoria = catalogoComplementos.filter(producto => producto.categoria === categoria);
        html += `<div class="categoria-productos"><h2>${categoria}</h2><div class="grid-pizzas-grandes">`;
        productosCategoria.forEach(producto => {
            const nombreSeguro = escaparTextoJS(producto.nombre);
            html += `
                <div class="tarjeta-pizza-grande">
                    <img src="${producto.img}" alt="${producto.nombre}" onerror="this.onerror=null; this.src='img/no-disponible.jpg'">
                    <h3>${producto.nombre}</h3>
                    <p class="descripcion">${producto.desc}</p>
                    <span class="precio">S/ ${producto.precio.toFixed(2)}</span>
                    <button type="button" class="btn-agregar-pedido" onclick="agregarComplementoDirecto('${nombreSeguro}', ${producto.precio})">Agregar al carrito</button>
                </div>
            `;
        });
        html += `</div></div>`;
    });
    contenedor.innerHTML = html;
}

function renderizarTablaCarta() {
    const cuerpoTabla = document.getElementById("tabla-cuerpo-carta");
    if (!cuerpoTabla) return;
    let html = "";
    catalogoPizzas.forEach(p => {
        const precioPersonal = (p.precio * 0.6).toFixed(2);
        const precioMediana = (p.precio * 0.85).toFixed(2);
        const precioFamiliar = p.precio.toFixed(2);
        html += `
            <tr style="border-bottom:1px solid #ddd;">
                <td style="padding:10px;"><strong>${p.nombre}</strong></td>
                <td style="padding:10px;">S/ ${precioPersonal}</td>
                <td style="padding:10px;">S/ ${precioMediana}</td>
                <td style="padding:10px;">S/ ${precioFamiliar}</td>
            </tr>
        `;
    });
    cuerpoTabla.innerHTML = html;
}

function filtrarPorPersonas(filtro) {
    if (filtro === "todas") {
        renderizarPizzas(catalogoPizzas);
    } else {
        const filtradas = catalogoPizzas.filter(p => p.personas === filtro);
        renderizarPizzas(filtradas);
    }
}

function abrirDetallePizzaCompleto(nombre, precio, img) {
    const modal = document.getElementById("modal-personalizacion");
    if (!modal) return;
    const titulo = document.getElementById("modal-titulo");
    const precioModal = document.getElementById("modal-precio");
    const imagenModal = document.getElementById("modal-img");
    if (titulo) titulo.innerText = nombre;
    if (precioModal) precioModal.innerText = "S/ " + Number(precio).toFixed(2);
    if (imagenModal) imagenModal.src = img;
    
    modal.classList.add("activo");
}

function cerrarModal() {
    const modal = document.getElementById("modal-personalizacion");
    if (modal) { 
        modal.classList.remove("activo");
    }
}

function confirmarAgregadoCarrito() {
    const elementoTamano = document.getElementById("p1-tamano");
    const elementoMasa = document.getElementById("p1-masa");
    const elementoAperitivo = document.getElementById("p1-aperitivo");
    const elementoBebida = document.getElementById("p1-bebida");
    const tamano = elementoTamano ? elementoTamano.value : "Familiar";
    const masa = elementoMasa ? elementoMasa.value : "Tradicional";
    const aperitivo = elementoAperitivo ? elementoAperitivo.value : "Ninguno";
    const bebida = elementoBebida ? elementoBebida.value : "Ninguna";
    const titulo = document.getElementById("modal-titulo");
    const precioElemento = document.getElementById("modal-precio");
    if (!titulo || !precioElemento) { alert("No se encontró la información del producto."); return; }
    const nombreProd = titulo.innerText;
    const precioBase = parseFloat(precioElemento.innerText.replace("S/", "").trim());
    
    let extraAperitivo = 0;
    if (aperitivo.includes("+S/ 6.00")) extraAperitivo = 6.00;
    if (aperitivo.includes("+S/ 15.00")) extraAperitivo = 15.00;
    if (aperitivo.includes("+S/ 22.00")) extraAperitivo = 22.00;
    let extraBebida = 0;
    if (bebida.includes("+S/ 9.00")) extraBebida = 9.00;
    if (bebida.includes("+S/ 4.00")) extraBebida = 4.00;
    
    const precioTotalItem = precioBase + extraAperitivo + extraBebida;
    const descripcionPersonalizada = `Tamaño: ${tamano} | Masa: ${masa} | Extra: ${aperitivo} | Bebida: ${bebida}`;
    
    carritoItems.push({ producto: nombreProd, tamano: tamano, masa: masa, cuartos: descripcionPersonalizada, precio: precioTotalItem });
    totalMonto += precioTotalItem;
    guardarCarrito();
    actualizarBadgeCarrito();
    alert(`¡${nombreProd} agregada al carrito con éxito!\n${descripcionPersonalizada}`);
    cerrarModal();
}

function agregarComplementoDirecto(nombre, precio) {
    carritoItems.push({ producto: nombre, precio: Number(precio), cuartos: "Complemento directo" });
    totalMonto += Number(precio);
    guardarCarrito();
    actualizarBadgeCarrito();
    alert(`¡${nombre} agregado al carrito!`);
}

function abrirCarritoPago() {
    if (carritoItems.length === 0) { alert("Tu carrito está vacío."); return; }
    let html = "<ul style='padding-left:15px;'>";
    carritoItems.forEach(item => {
        html += `<li><strong>${item.producto}</strong> - S/ ${Number(item.precio).toFixed(2)}<br><small>${item.cuartos || "Complemento directo"}</small></li><hr>`;
    });
    html += `</ul><p style="font-size:18px; color:#b91c1c; font-weight:bold;">Total a Pagar: S/ ${totalMonto.toFixed(2)}</p>`;
    const cont = document.getElementById("detalle-carrito-contenido");
    if (cont) { cont.innerHTML = html; }
    const modalC = document.getElementById("modal-carrito");
    if (modalC) { 
        modalC.classList.add("activo");
    }
}

function cerrarCarrito() {
    const modalC = document.getElementById("modal-carrito");
    if (modalC) { 
        modalC.classList.remove("activo");
    }
}

function mostrarOpcionesBanco(mostrar) {
    const contenedor = document.getElementById("contenedor-seleccion-banco");
    if (contenedor) { contenedor.style.display = mostrar ? "block" : "none"; }
}

function procesarPagoInteligente() {
    if (carritoItems.length === 0) { alert("Tu carrito está vacío."); return; }
    if (!usuarioLogueado) { alert("Debes iniciar sesión antes de confirmar tu pago."); abrirLogin(); cerrarCarrito(); return; }
    const opcionPago = document.querySelector('input[name="pago"]:checked');
    if (!opcionPago) { alert("Selecciona un método de pago."); return; }
    const metodoPago = opcionPago.value;

    if (metodoPago === "yape") {
        let confirmarYape = confirm(`[SIMULADOR YAPE / PLIN]\nEmpresa: PIZZA MAPE'S TRUJILLO\nMonto: S/ ${totalMonto.toFixed(2)}\n\n¿Deseas confirmar la transferencia?`);
        if (confirmarYape) { alert("¡Pago por Yape/Plin procesado con éxito!"); finalizarCompraExitosa(); }
    } else if (metodoPago === "tarjeta") {
        const banco = document.getElementById("select-banco-tarjeta").value;
        let confirmarBanco = confirm(`[PASARELA SEGURA: ${banco}]\nConectando con ${banco}...\n¿Autorizar cobro de S/ ${totalMonto.toFixed(2)}?`);
        if (confirmarBanco) { alert(`¡Pago aprobado con éxito desde ${banco}!`); finalizarCompraExitosa(); }
    } else {
        alert("Pedido registrado con pago en efectivo.");
        finalizarCompraExitosa();
    }
}

function finalizarCompraExitosa() {
    let numPedidoGen = Math.floor(Math.random() * 80) + 10;
    localStorage.setItem("ultimoPedido", String(numPedidoGen));
    alert(`¡PEDIDO REGISTRADO EXITOSAMENTE!\nTu número de pedido asignado es: #${numPedidoGen}\nYa puedes rastrearlo desde el menú "Sigue tu pedido".`);
    carritoItems = [];
    totalMonto = 0;
    localStorage.removeItem("carritoItems");
    localStorage.removeItem("totalMonto");
    actualizarBadgeCarrito();
    cerrarCarrito();
}

function abrirLogin() {
    const modalL = document.getElementById("modal-login");
    if (modalL) { 
        modalL.classList.add("activo");
    }
}

function cerrarLogin() {
    const modalL = document.getElementById("modal-login");
    if (modalL) { 
        modalL.classList.remove("activo");
    }
}

function procesarLogin(event) {
    if (event) { event.preventDefault(); }
    const campoEmail = document.getElementById("login-email");
    if (!campoEmail || !campoEmail.value.trim()) { alert("Ingresa tu correo electrónico."); return; }
    const email = campoEmail.value.trim();
    usuarioLogueado = true;
    localStorage.setItem("usuarioLogueado", "true");
    alert(`¡Bienvenido/a a Pizza Mape's, ${email}!`);
    cerrarLogin();
}

function toggleFavorito(elemento, nombre, precio, img) {
    const index = listaFavoritos.findIndex(f => f.nombre === nombre);
    if (index > -1) {
        listaFavoritos.splice(index, 1);
        if (elemento) { elemento.style.color = "#ccc"; }
        alert(`${nombre} eliminado de favoritos.`);
    } else {
        listaFavoritos.push({ nombre: nombre, precio: Number(precio), img: img });
        if (elemento) { elemento.style.color = "#ef4444"; }
        alert(`❤️ ¡${nombre} guardado en favoritos!`);
    }
    guardarFavoritos();
}

function abrirMisFavoritosModal() {
    const contenedor = document.getElementById("lista-favoritos-contenido");
    if (!contenedor) return;
    if (listaFavoritos.length === 0) {
        contenedor.innerHTML = `<p style="text-align:center; width:100%;">❤️ Aún no tienes favoritos guardados. Presiona el corazón en cualquier pizza.</p>`;
    } else {
        let html = "";
        listaFavoritos.forEach(fav => {
            const nombreSeguro = escaparTextoJS(fav.nombre);
            const imagenSegura = escaparTextoJS(fav.img);
            html += `
                <div class="tarjeta-pizza-grande" style="text-align:center;">
                    <img src="${fav.img}" alt="${fav.nombre}">
                    <h3>${fav.nombre}</h3>
                    <span class="precio" style="display:block; margin-bottom:10px;">S/ ${Number(fav.precio).toFixed(2)}</span>
                    <button type="button" class="btn-agregar-pedido" onclick="cerrarFavoritosModal(); abrirDetallePizzaCompleto('${nombreSeguro}', ${Number(fav.precio)}, '${imagenSegura}')" style="padding:8px 12px; background:#b91c1c; color:white; border:none; font-weight:bold; cursor:pointer; border-radius:4px;">Pedir / Comprar</button>
                </div>
            `;
        });
        contenedor.innerHTML = html;
    }
    const modal = document.getElementById("modal-favoritos");
    if (modal) { 
        modal.classList.add("activo");
    }
}

function cerrarFavoritosModal() {
    const modalF = document.getElementById("modal-favoritos");
    if (modalF) { 
        modalF.classList.remove("activo");
    }
}

// ===== DISTANCIA ENTRE DOS PUNTOS GPS (fórmula de Haversine, en km) =====
function distanciaKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Pone el mapa correcto del local en las páginas Locales (contacto) y Zonas de Delivery
function cargarMapasLocal() {
    const urlLocal = `https://www.google.com/maps?q=${LOCAL_LAT},${LOCAL_LNG}&z=17&output=embed`;
    // Toma cualquier mapa de Google de la página (Locales, Zonas de Delivery), menos el de seguimiento
    const mapas = document.querySelectorAll('iframe[data-mapa="local"]');
    mapas.forEach(frame => { frame.src = urlLocal; });
}

// Si la imagen del banner no carga, prueba con otras extensiones
function probarOtraExtension(img) {
    const base = "img/ComboEspecialFamiliarPepperoni";
    const opciones = [".webp", ".jpg", ".jpeg", ".png", ".JPG", ".webp.webp", ".jpg.webp"];
    const intento = Number(img.dataset.intento || 0) + 1;
    img.dataset.intento = intento;
    if (intento < opciones.length) {
        img.src = base + opciones[intento];
    } else {
        console.error("No se encontró la imagen del banner en la carpeta img/. Revisa el nombre exacto del archivo.");
        img.style.display = "none";
    }
}

// SEGUIMIENTO DE PEDIDO EN TIEMPO REAL CON CRONÓMETRO GPS
function iniciarSeguimientoPedido() {
    const nroPedido = prompt("Ingresa tu número de pedido (Ej: 28):", localStorage.getItem("ultimoPedido") || "");
    if (!nroPedido || nroPedido.trim() === "") return;

    if (!navigator.geolocation) {
        alert("Tu navegador no soporta GPS. Mostrando temporizador estándar de 25 min.");
        activarPanelSeguimiento(nroPedido, "Trujillo Centro");
        return;
    }

    alert("Solicitando permiso GPS para calcular los minutos exactos de tu entrega...");
    navigator.geolocation.getCurrentPosition(
        function (position) {
            let lat = position.coords.latitude;
            let lng = position.coords.longitude;
            let coordsTxt = `Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`;
            activarPanelSeguimiento(nroPedido, coordsTxt, lat, lng);
        },
        function () {
            alert("No se pudo acceder al GPS. Se asignó punto predeterminado en Trujillo.");
            activarPanelSeguimiento(nroPedido, "Trujillo Centro");
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
}

function activarPanelSeguimiento(numPedido, ubicacionTxt, lat = null, lng = null) {
    const modalS = document.getElementById("modal-seguimiento");
    if (modalS) { modalS.classList.add("activo"); }
    document.getElementById("rastreo-pedido-id").innerText = `Pedido #${numPedido}`;
    document.getElementById("coordenadas-usuario-txt").innerText = ubicacionTxt;

    const destLat = lat !== null ? lat : DESTINO_DEFECTO.lat;
    const destLng = lng !== null ? lng : DESTINO_DEFECTO.lng;

    let segundosRestantes = TIEMPO_ENTREGA_SEG;
    if (intervaloTimer) clearInterval(intervaloTimer);

    function pintarSeguimiento() {
        let mins = Math.floor(segundosRestantes / 60);
        let segs = segundosRestantes % 60;
        let minsTxt = mins < 10 ? "0" + mins : mins;
        let segsTxt = segs < 10 ? "0" + segs : segs;
        const progreso = 1 - segundosRestantes / TIEMPO_ENTREGA_SEG;

        let estado = "Preparando tu pizza";
        if (progreso >= 0.3) estado = "En camino";
        if (progreso >= 0.9) estado = "Llegando a tu dirección";

        if (segundosRestantes <= 0) {
            clearInterval(intervaloTimer);
            document.getElementById("contador-tiempo-restante").innerText = "¡LLEGÓ TU PEDIDO!";
            document.getElementById("rastreo-estado-badge").innerText = "¡Entregado!";
            return;
        }

        document.getElementById("contador-tiempo-restante").innerText = `${minsTxt}:${segsTxt} min`;
        document.getElementById("rastreo-estado-badge").innerText = estado;

        // el mapa se actualiza al inicio y luego cada 20 segundos
        if (segundosRestantes === TIEMPO_ENTREGA_SEG || segundosRestantes % 20 === 0) {
            const lugarLat = LOCAL_LAT + (destLat - LOCAL_LAT) * progreso;
            const lugarLng = LOCAL_LNG + (destLng - LOCAL_LNG) * progreso;
            document.getElementById("iframe-mapa-rastreo").src =
                `https://www.google.com/maps?q=${lugarLat},${lugarLng}&z=15&output=embed`;
        }
    }

    pintarSeguimiento();
    intervaloTimer = setInterval(() => {
        segundosRestantes--;
        pintarSeguimiento();
    }, 1000);
}

function cerrarSeguimiento() {
    const modalS = document.getElementById("modal-seguimiento");
    if (modalS) { modalS.classList.remove("activo"); }
}

function obtenerUbicacion() {
    const resultado = document.getElementById("resultado-ubicacion");
    if (!resultado) return;
    if (!navigator.geolocation) {
        resultado.innerHTML = `<p>Tu navegador no permite geolocalización.</p>`;
        return;
    }
    resultado.innerHTML = `<p>Obteniendo ubicación GPS exacta en Trujillo...</p>`;
    navigator.geolocation.getCurrentPosition(
        function (position) {
            let lat = position.coords.latitude;
            let lng = position.coords.longitude;
            const km = distanciaKm(LOCAL_LAT, LOCAL_LNG, lat, lng);
            const dentro = km <= RADIO_COBERTURA_KM;
            const mensajeCobertura = dentro
                ? `Estás dentro de nuestra zona de cobertura (a ${km.toFixed(1)} km del local).`
                : `Estás fuera de nuestra zona de cobertura (a ${km.toFixed(1)} km del local).`;
            const colorCobertura = dentro ? "green" : "#b91c1c";
            resultado.innerHTML = `
                <div style="background-color:#e3f2fd; padding:10px; border-radius:5px;">
                    <h3>Ubicación GPS Encontrada</h3>
                    <p><strong>Latitud:</strong> ${lat.toFixed(6)}</p>
                    <p><strong>Longitud:</strong> ${lng.toFixed(6)}</p>
                    <p style="color:${colorCobertura}; font-weight:bold;">${mensajeCobertura}</p>
                </div>
            `;
            const mapa = document.getElementById("mapa-cobertura-iframe");
            if (mapa) { mapa.src = `https://www.google.com/maps?q=${lat},${lng}&z=15&output=embed`; }
        },
        function (error) {
            let mensaje = "No se pudo obtener la ubicación GPS.";
            if (error.code === 1) mensaje = "Debes permitir el acceso a tu ubicación.";
            resultado.innerHTML = `<p>${mensaje}</p>`;
        }
    );
}

const btnHamburguesa = document.getElementById("btn-hamburguesa");
const menuNavegacion = document.getElementById("menu-navegacion");

btnHamburguesa.addEventListener("click", function () {
    btnHamburguesa.classList.toggle("activo");
    menuNavegacion.classList.toggle("activo");
});

const enlacesMenu = menuNavegacion.querySelectorAll("a");
enlacesMenu.forEach(enlace => {
    enlace.addEventListener("click", function () {
        btnHamburguesa.classList.remove("activo");
        menuNavegacion.classList.remove("activo");
    });
});

document.addEventListener("click", function (evento) {
    const estaDentroDelMenu = menuNavegacion.contains(evento.target);
    const esElBoton = btnHamburguesa.contains(evento.target);

    if (!estaDentroDelMenu && !esElBoton && menuNavegacion.classList.contains("activo")) {
        btnHamburguesa.classList.remove("activo");
        menuNavegacion.classList.remove("activo");
    }
});

// Cerrar ventanas con la tecla Escape o haciendo clic en la zona oscura
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        document.querySelectorAll(".modal-fondo.activo").forEach(m => m.classList.remove("activo"));
    }
});

document.querySelectorAll(".modal-fondo").forEach(fondo => {
    fondo.addEventListener("click", function (e) {
        if (e.target === fondo) { fondo.classList.remove("activo"); }
    });
});
