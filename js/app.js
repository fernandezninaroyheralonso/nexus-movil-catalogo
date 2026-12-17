const celulares = [
    {
      id: 1,
      nombre: "Galaxy S24 Ultra",
      marca: "Samsung",
      gama: "gama-alta",
      gamaLabel: "Gama Alta",
      imagen: "galaxy-s24-ultra.jpg",
      pantalla: '6.8" AMOLED 120Hz',
      ramAlmacenamiento: "12 GB RAM · 256 GB",
      camara: "200 MP Principal",
      bateria: "5000 mAh",
      precio: "S/ 4,299",
      stock: "Disponible"
    },
    {
      id: 2,
      nombre: "Redmi Note 13 Pro 5G",
      marca: "Xiaomi",
      gama: "gama-media",
      gamaLabel: "Gama Media",
      imagen: "redmi-note-13-pro.jpeg",
      pantalla: '6.67" AMOLED 120Hz',
      ramAlmacenamiento: "8 GB RAM · 256 GB",
      camara: "200 MP OIS",
      bateria: "5100 mAh",
      precio: "S/ 1,199",
      stock: "Disponible"
    },
    {
      id: 3,
      nombre: "Pixel 8a",
      marca: "Google",
      gama: "gama-media",
      gamaLabel: "Gama Media",
      imagen: "pixel-8a.jpeg",
      pantalla: '6.1" OLED 120Hz',
      ramAlmacenamiento: "8 GB RAM · 128 GB",
      camara: "64 MP Dual",
      bateria: "4492 mAh",
      precio: "S/ 1,899",
      stock: "Disponible"
    },
    {
      id: 4,
      nombre: "Moto G54 5G",
      marca: "Motorola",
      gama: "economico",
      gamaLabel: "Económico",
      imagen: "moto-g54.jpeg",
      pantalla: '6.5" FHD+ 120Hz',
      ramAlmacenamiento: "8 GB RAM · 256 GB",
      camara: "50 MP OIS",
      bateria: "5000 mAh",
      precio: "S/ 749",
      stock: "Disponible"
    },
    {
      id: 5,
      nombre: "iPhone 15 Pro",
      marca: "Apple",
      gama: "gama-alta",
      gamaLabel: "Gama Alta",
      imagen: "iphone-15-pro.jpeg",
      pantalla: '6.1" Super Retina XDR',
      ramAlmacenamiento: "8 GB RAM · 128 GB",
      camara: "48 MP Pro",
      bateria: "Carga rápida USB-C",
      precio: "S/ 4,499",
      stock: "Disponible"
    },
    {
      id: 6,
      nombre: "Galaxy A15 LTE",
      marca: "Samsung",
      gama: "economico",
      gamaLabel: "Económico",
      imagen: "galaxy-a15.jpeg",  
      pantalla: '6.5" Super AMOLED 90Hz',
      ramAlmacenamiento: "4 GB RAM · 128 GB",
      camara: "50 MP Triple",
      bateria: "5000 mAh",
      precio: "S/ 569",
      stock: "Disponible"
    }
  ];
  
  let gamaActual = "todos";
  let textoBusqueda = "";
  
  const grillaEl = document.getElementById("grilla-celulares");
  const contadorEl = document.getElementById("contador-modelos");
  const buscadorEl = document.getElementById("buscador-celulares");
  const botonesFiltro = document.querySelectorAll(".filtro-btn");
  
  function renderizarCelulares() {
    const filtrados = celulares.filter((item) => {
      const coincideGama = gamaActual === "todos" || item.gama === gamaActual;
      const consulta = textoBusqueda.trim().toLowerCase();
      const coincideTexto =
        !consulta ||
        item.nombre.toLowerCase().includes(consulta) ||
        item.marca.toLowerCase().includes(consulta) ||
        item.ramAlmacenamiento.toLowerCase().includes(consulta);
  
      return coincideGama && coincideTexto;
    });
  
    contadorEl.textContent = `Mostrando ${filtrados.length} de ${celulares.length} modelos`;
  
    if (filtrados.length === 0) {
      grillaEl.innerHTML = `<p>No se encontraron celulares con ese criterio de búsqueda.</p>`;
      return;
    }
  
    grillaEl.innerHTML = filtrados
      .map(
        (cel) => `
        <article class="tarjeta-celular">
          <div>
            <img
              src="${cel.imagen}"
              alt="${cel.nombre}"
              class="imagen-celular"
              loading="lazy"
            <span class="insignia-gama">${cel.gamaLabel}</span>
            <h2>${cel.nombre}</h2>
            <p class="marca-texto">Marca: ${cel.marca}</p>
            <ul class="especificaciones">
              <li><strong>Pantalla:</strong> ${cel.pantalla}</li>
              <li><strong>Memoria:</strong> ${cel.ramAlmacenamiento}</li>
              <li><strong>Cámara:</strong> ${cel.camara}</li>
              <li><strong>Batería:</strong> ${cel.bateria}</li>
            </ul>
          </div>
          <div class="pie-tarjeta">
            <span class="precio">${cel.precio}</span>
            <span class="estado-stock">${cel.stock}</span>
          </div>
        <div class="acciones-contacto">
          <a
            href="https://wa.me/51945552717?text=${encodeURIComponent(`Hola Nexus Móvil, me interesa el ${cel.nombre} (${cel.precio})`)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-contacto btn-whatsapp"
          >
            WhatsApp
          </a>
          <a
            href="mailto:alonso.valentier@gmail.com?subject=${encodeURIComponent(`Consulta: ${cel.nombre}`)}&body=${encodeURIComponent(`Hola, quisiera información sobre el ${cel.nombre} (${cel.precio}).`)}"
            class="btn-contacto btn-correo"
          >
            Correo
          </a>
        </div>

          
        </article>
      `
      )
      .join("");
  }
  
  botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
      botonesFiltro.forEach((b) => b.classList.remove("activo"));
      boton.classList.add("activo");
      gamaActual = boton.dataset.gama;
      renderizarCelulares();
    });
  });
  
  buscadorEl.addEventListener("input", (evento) => {
    textoBusqueda = evento.target.value;
    renderizarCelulares();
  });
  
  renderizarCelulares();
