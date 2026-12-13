/* =========================================================
   CONFIGURACIÓN DE MONARCA
   Edita aquí los datos del negocio y el catálogo.
   ========================================================= */

window.MONARCA = {
  // Número de WhatsApp con indicativo de país, sin "+" ni espacios (57 = Colombia)
  // ⚠️ REEMPLAZAR por el número real
  whatsapp: "573000000000",

  telefono: "+57 300 000 0000",          // ⚠️ REEMPLAZAR
  direccion: "Cra. 16 # 182B-12, Usaquén, Bogotá",
  horario: "Martes a domingo · 9:00 a.m. – 8:00 p.m.",
  // Horario para el aviso "Abierto ahora" (0 = domingo, 1 = lunes … 6 = sábado)
  horas: { dias: [2, 3, 4, 5, 6, 0], abre: "09:00", cierra: "20:00" },
  instagram: "monarca_flores_y_detalles",  // usuario sin @

  // Texto que se busca en Google Maps para el mapa embebido
  mapa: "Carrera 16 # 182B-12, Usaquén, Bogotá, Colombia",

  /* Catálogo
     - categoria: armados | ramos | flores
     - precio / precioMax: rango en pesos que ve el cliente (si es un solo valor, deja precioMax igual o quítalo).
       Pon precio: null para "Precio a consultar".
       Son los precios de la tienda + $5.000. Los costos y precios reales están en el sistema de gestión.
     - unidad: cómo se vende (por ramo, por rama…).
     - foto: ruta a la imagen (ej. "img/productos/lirio.webp"). Si se deja vacía se muestra una ilustración.
     Los envíos no están incluidos en ningún precio. */
  productos: [
    // Ramos de una sola flor
    { id: "margarita-amarilla",    nombre: "Margarita amarilla",      categoria: "ramos", precio: 20000, precioMax: 20000, unidad: "por ramo", descripcion: "Ramo de margaritas amarillas, envuelto.", foto: "img/productos/margarita-amarilla.webp" },
    { id: "crisantemo-blanco",     nombre: "Crisantemo spider blanco", categoria: "ramos", precio: 20000, precioMax: 20000, unidad: "por ramo", descripcion: "Ramo de crisantemo spider blanco, envuelto.", foto: "img/productos/crisantemo-spider-blanco.webp" },
    { id: "crisantemo-rosa",       nombre: "Crisantemo rosa pálido",  categoria: "ramos", precio: 20000, precioMax: 20000, unidad: "por ramo", descripcion: "Ramo de crisantemo rosa pálido, envuelto.", foto: "img/productos/crisantemo-rosa-palido.webp" },
    { id: "pompon-lila",           nombre: "Pompón lila",             categoria: "ramos", precio: 20000, precioMax: 20000, unidad: "por ramo", descripcion: "Ramo de pompón lila, envuelto.", foto: "img/productos/pompon-lila.webp" },
    { id: "pompon-bicolor-vino",   nombre: "Pompón bicolor vino",     categoria: "ramos", precio: 20000, precioMax: 20000, unidad: "por ramo", descripcion: "Ramo de pompón bicolor vino y amarillo, envuelto.", foto: "img/productos/pompon-bicolor-vino.webp" },
    { id: "margarita-morada",      nombre: "Margarita morada",        categoria: "ramos", precio: 20000, precioMax: 20000, unidad: "por ramo", descripcion: "Ramo de margaritas moradas, envuelto.", foto: "img/productos/margarita-morada.webp" },
    // Flores sueltas
    { id: "lirio",     nombre: "Lirio",     categoria: "flores", precio: 13000, precioMax: 17000, unidad: "por rama",   descripcion: "Lirio oriental rosado, por rama.", foto: "img/productos/lirio.webp" },
    { id: "girasol",   nombre: "Girasol",   categoria: "flores", precio: 12000, precioMax: 12000, unidad: "por unidad", descripcion: "Girasol grande, por unidad.", foto: "img/productos/girasol.webp" },
    // A la medida
    { id: "personalizado", nombre: "Diseño personalizado", categoria: "armados", precio: null, unidad: "", descripcion: "Cuéntanos tu idea, tu presupuesto y la ocasión, y lo armamos para ti.", foto: "" }
  ]
};
