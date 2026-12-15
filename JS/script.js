//===========Valentina Ayala Rivero=================//
//=================Programación====================//

// Este archivo contiene el código JavaScript del proyecto Amorino,//
//que es un desarrollo web para una venta de flores//

//primero vamos a darle movimiento al carrusel//
const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');
const dotsContainer = document.getElementById('carouselDots');




let currentSlide = 0;
let autoPlay;


slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");


    if (index === 0) {
        dot.classList.add("active");
    }


    dot.addEventListener("click", () => {
        currentSlide = index;
        updateCarousel();
        restartAutoPlay();
    });


    dotsContainer.appendChild(dot);
});


const dots = document.querySelectorAll(".carousel-dot");


function updateCarousel() {
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;


    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });
}


function nextSlide() {
    currentSlide++;


    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    updateCarousel();
}


function previousSlide() {
    currentSlide--;


    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }


    updateCarousel();
}


nextButton.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
});


prevButton.addEventListener("click", () => {
    previousSlide();
    restartAutoPlay();
});


function startAutoPlay() {
    autoPlay = setInterval(nextSlide, 4000);
}


function restartAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
}


startAutoPlay();

//Clasificador de productos//
const productosamorino = [
    {
  id: 1,
  nombre: "Amor de Primavera",
  categoria: "Bodas",
  image: "IMG/boda 1.jpg",
  etiqueta: "30% de descuento",
  descripcion: "Elegante ramo de novia con orquídeas rosadas, calas blancas y follaje delicado. Un diseño romántico y sofisticado.",
  precio: 2850
},
{
  id: 2,
  nombre: "Pureza Eterna",
  categoria: "Bodas",
  image: "IMG/boda 2.jpg",
  etiqueta: "Más vendidos",
  descripcion: "Ramo nupcial en tonos blancos con calas, claveles, flores azules y lirios. Un diseño fresco, elegante y delicado.",
  precio: 3200
},
{
  id: 3,
  nombre: "Atardecer Romántico",
  categoria: "Bodas",
  image: "IMG/boda 3.jpg",
  etiqueta: "Ramos otoñales",
  descripcion: "Ramo de novia en tonos durazno, coral y blanco, con orquídeas, rosas y amapolas. Ideal para una boda cálida y romántica.",
  precio: 3500
},
{
  id: 4,
  nombre: "Elegancia Blanca",
  categoria: "Bodas",
  image: "IMG/boda 4.jpg",
  etiqueta: "Clásicos de boda",
  descripcion: "Espectacular ramo cascada compuesto por calas blancas y follaje natural. Un diseño minimalista y sofisticado para novias.",
  precio: 2900
},
{
  id: 5,
  nombre: "Romance de Medianoche",
  categoria: "Bodas",
  image: "IMG/boda 5.jpg",
  etiqueta: "Exclusivos",
  descripcion: "Ramo de novia estilo cascada con rosas blancas, calas y flores en tonos vino. Una combinación elegante y atrevida.",
  precio: 3900
},
{
  id: 6,
  nombre: "Royal Burgundy",
  categoria: "Bodas",
  image: "IMG/boda 6.jpg",
  etiqueta: "Romanticismo",
  descripcion: "Diseño floral exclusivo con rosas blancas, orquídeas y flores color borgoña. Perfecto para una boda elegante y sofisticada.",
  precio: 3200
},
{
  id: 7,
  nombre: "Pink Harmony",
  categoria: "Hogar",
  image: "IMG/florero 1.jpg",
  etiqueta: "Temporada primavera",
  descripcion: "Arreglo floral en florero con anturios rosados, dalias color vino y flores delicadas. Una combinación artística para decorar cualquier espacio.",
  precio: 1850
},
{
  id: 8,
  nombre: "White Serenity",
  categoria: "Hogar",
  image: "IMG/florero 2.jpg",
  etiqueta: "Clásicos de hogar",
  descripcion: "Arreglo elegante con hortensias blancas, flores rosadas y anturios. Presentado en un florero decorativo de estilo contemporáneo.",
  precio: 2200
},
{
  id: 9,
  nombre: "Blush Garden",
  categoria: "Hogar",
  image: "IMG/florero 3.jpg",
  etiqueta: "Drama floral",
  descripcion: "Composición floral con hortensias rosadas, rosas blancas, orquídeas y calas. Ideal para darle un toque romántico y elegante al hogar.",
  precio: 2450
},
{
  id: 10,
  nombre: "Burgundy Dreams",
  categoria: "Hogar",
  image: "IMG/florero 4.jpg",
  etiqueta: "Temporada otoñal",
  descripcion: "Arreglo decorativo con hortensias blancas, flores color vino y follaje natural. Una propuesta sofisticada para espacios modernos.",
  precio: 1950
},
{
  id: 11,
  nombre: "Coral Sunset",
  categoria: "Hogar",
  image: "IMG/florero 5.jpg",
  etiqueta: "Pop de color",
  descripcion: "Arreglo floral con dalias en tonos coral, flores amarillas y hortensias verdes. Un diseño lleno de color y personalidad.",
  precio: 2100
},
{
  id: 12,
  nombre: "Soft Elegance",
  categoria: "Hogar",
  image: "IMG/florero 6.jpg",
  etiqueta: "Soft Elegance",
  descripcion: "Composición artística con flores en tonos rosa pastel, durazno y blanco, acompañadas de follaje natural. Perfecta para decorar interiores.",
  precio: 2350
},
{
  id: 13,
  nombre: "Berry Love",
  categoria: "Diario",
  image: "IMG/ramos 1.jpg",
  etiqueta: "Unicos",
  descripcion: "Ramo especial con rosas rosadas, anturios, claveles y flores en tonos vino. Presentado en un envoltorio elegante en tonos rosa y borgoña.",
  precio: 1850
},
{
  id: 14,
  nombre: "Red Passion",
  categoria: "Diario",
  image: "IMG/ramos 2.jpg",
  etiqueta: "Más vendidos",
  descripcion: "Espectacular ramo de rosas rojas naturales con envoltura blanca y listones rojos. El detalle perfecto para expresar amor y admiración.",
  precio: 2200
},
{
  id: 15,
  nombre: "Golden Bouquet",
  categoria: "Diario",
  image: "IMG/ramos 3.jpg",
  etiqueta: "Temporada primavera",
  descripcion: "Ramo premium con rosas en tonos crema y durazno, ranúnculos y flores de temporada. Un diseño cálido, natural y elegante.",
  precio: 1950
},
{
  id: 16,
  nombre: "Autumn Romance",
  categoria: "Diario",
  image: "IMG/ramos 4.jpg",
  etiqueta: "Temporada otoña",
  descripcion: "Ramo de estilo otoñal con rosas blancas, flores color vino y tonos terracota. Envuelto en papel decorativo en tonos neutros.",
  precio: 1750
},
{
  id: 17,
  nombre: "Pink Dream",
  categoria: "Diario",
  image: "IMG/ramos 5.jpg",
  etiqueta: "Flores extranjeras",
  descripcion: "Hermoso ramo con peonías rosadas, rosas pequeñas y claveles en tonos pastel. Una combinación delicada y romántica.",
  precio: 2300
},
{
  id: 18,
  nombre: "Pretty in Pink",
  categoria: "Diario",
  image: "IMG/ramos 6.jpg",
  etiqueta: "Favoritos",
  descripcion: "Ramo abundante de peonías rosadas y flores de temporada con follaje verde. Un diseño vibrante y fresco para sorprender a alguien especial.",
  precio: 2100
}  

  ];

  //filtro para los productos//
  const gridProductos = document.getElementById("latona-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-latona");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];
let categoriaActual = "todos";


// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
  if (!gridProductos) return;


  const productosFiltrados =
    categoria === "todos"
      ? productosamorino
      : productosamorino.filter((item) => item.categoria === categoria);


  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/remolacha_hamburger.jpg";


      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// 3. Funciones del carrito de compras
function abrirCarrito() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
}


function cerrarCarrito() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
}


function agregarAlCarrito(idProducto) {
  const producto = productosamorino.find((item) => item.id === idProducto);
  if (!producto) return;


  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/remolacha_hamburger.jpg",
      cantidad: 1
    });
  }


  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;


  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }


  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  cartCount.textContent = totalUnidades;
  cartTotal.textContent = `$${totalPrecio} MXN`;


  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }


  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);


if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }
    alert(`¡Gracias por tu pedido en La Toña! Total a pagar: ${cartTotal.textContent}`);
    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Inicializar catálogo al cargar la página
renderizarProductos(categoriaActual);
  