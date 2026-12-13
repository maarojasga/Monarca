/* =========================================================
   CONFIGURACIÓN DE MONARCA
   Edita aquí los datos del negocio y el catálogo.
   ========================================================= */

window.MONARCA = {
  // Número de WhatsApp con indicativo de país, sin "+" ni espacios (57 = Colombia)
  whatsapp: "573192458581",

  telefono: "+57 319 245 8581",
  direccion: "Cra. 16 # 182B-11, Usaquén, Bogotá",
  horario: "Todos los días · 11:00 a.m. – 9:00 p.m.",
  // Horario para el aviso "Abierto ahora" (0 = domingo, 1 = lunes … 6 = sábado)
  horas: { dias: [0, 1, 2, 3, 4, 5, 6], abre: "11:00", cierra: "21:00" },
  instagram: "monarcafloresydetalles",  // usuario sin @

  // Mapa: ficha de "Monarca - Flores y Detalles" en Google Maps (Compartir → Insertar un mapa → el src del iframe)
  mapaEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248.50365846260053!2d-74.03743744541607!3d4.759833768002609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f85001fa3f87d%3A0x82706184a9ca7595!2sMonarca%20-%20Flores%20y%20Detalles!5e0!3m2!1ses-419!2sco!4v1797200790348!5m2!1ses-419!2sco",
  // Punto exacto de la tienda para "Cómo llegar" (latitud,longitud)
  ubicacion: "4.759834,-74.037437",
  // Texto de respaldo si no hay mapaEmbed / ubicacion
  mapa: "Carrera 16 # 182B-11, Usaquén, Bogotá, Colombia",

  /* Catálogo
     - categoria: armados | ramos | flores | arreglos | chocolates | licores
     - desde: true muestra "Desde $precio" (precio mínimo, el final depende del ramo)
     - precio / precioMax: rango en pesos que ve el cliente (si es un solo valor, deja precioMax igual o quítalo).
       Pon precio: null para "Precio a consultar".
       Son los precios de la tienda + $5.000 (chocolates y licores: + $3.000). Los costos y precios reales están en el sistema de gestión.
     - unidad: cómo se vende (por ramo, por rama…).
     - foto: ruta a la imagen (ej. "img/productos/lirio.webp"). Si se deja vacía se muestra una ilustración.
     Los envíos no están incluidos en ningún precio. */
  productos: [
    // Ramos armados (precio "desde")
    { id: "ramo-girasoles-azul",  nombre: "Ramo girasoles y margarita azul",  categoria: "armados", precio: 35000, desde: true, unidad: "por ramo", descripcion: "Tres girasoles con margarita azul y follaje.", foto: "img/productos/ramo-girasoles-y-margarita-azul.webp" },
    { id: "ramo-margaritas-rosas", nombre: "Ramo margaritas, rosas y claveles", categoria: "armados", precio: 35000, desde: true, unidad: "por ramo", descripcion: "Margarita amarilla, rosas, clavel bicolor y solidago.", foto: "img/productos/ramo-margaritas-rosas-y-claveles.webp" },
    { id: "ramo-girasoles-crisantemos", nombre: "Ramo girasoles y crisantemos", categoria: "armados", precio: 35000, desde: true, unidad: "por ramo", descripcion: "Girasoles, astromelia, clavel rosado y crisantemos lila y vino.", foto: "img/productos/ramo-girasoles-y-crisantemos.webp" },
    { id: "ramo-lirio-gerbera",   nombre: "Ramo lirio y gerbera",             categoria: "armados", precio: 35000, desde: true, unidad: "por ramo", descripcion: "Lirio, gerbera, rosas, crisantemo, clavel morado, limonium y dracena.", foto: "img/productos/ramo-lirio-y-gerbera.webp" },
    // Ramos de una sola flor
    { id: "margarita-amarilla",    nombre: "Margarita amarilla",      categoria: "ramos", precio: 20000, precioMax: 20000, unidad: "por ramo", descripcion: "Ramo de margaritas amarillas, envuelto.", foto: "img/productos/margarita-amarilla.webp" },
    { id: "crisantemo-blanco",     nombre: "Crisantemo spider blanco", categoria: "ramos", precio: 20000, precioMax: 20000, unidad: "por ramo", descripcion: "Ramo de crisantemo spider blanco, envuelto.", foto: "img/productos/crisantemo-spider-blanco.webp" },
    { id: "crisantemo-rosa",       nombre: "Crisantemo rosa pálido",  categoria: "ramos", precio: 20000, precioMax: 20000, unidad: "por ramo", descripcion: "Ramo de crisantemo rosa pálido, envuelto.", foto: "img/productos/crisantemo-rosa-palido.webp" },
    { id: "pompon-lila",           nombre: "Pompón lila",             categoria: "ramos", precio: 20000, precioMax: 20000, unidad: "por ramo", descripcion: "Ramo de pompón lila, envuelto.", foto: "img/productos/pompon-lila.webp" },
    { id: "pompon-bicolor-vino",   nombre: "Pompón bicolor vino",     categoria: "ramos", precio: 20000, precioMax: 20000, unidad: "por ramo", descripcion: "Ramo de pompón bicolor vino y amarillo, envuelto.", foto: "img/productos/pompon-bicolor-vino.webp" },
    { id: "margarita-morada",      nombre: "Margarita morada",        categoria: "ramos", precio: 20000, precioMax: 20000, unidad: "por ramo", descripcion: "Ramo de margaritas moradas, envuelto.", foto: "img/productos/margarita-morada.webp" },
    { id: "clavel-bicolor",        nombre: "Clavel bicolor",          categoria: "ramos", precio: 15000, desde: true, unidad: "por ramo", descripcion: "Ramo de claveles bicolor amarillo y rosa, envuelto.", foto: "img/productos/ramo-clavel-bicolor.webp" },
    { id: "clavel-rosado",         nombre: "Clavel rosado",           categoria: "ramos", precio: 15000, desde: true, unidad: "por ramo", descripcion: "Ramo de claveles rosados, envuelto.", foto: "img/productos/ramo-clavel-rosado.webp" },
    // Flores sueltas
    { id: "lirio",     nombre: "Lirio",     categoria: "flores", precio: 13000, precioMax: 17000, unidad: "por rama",   descripcion: "Lirio oriental rosado, por rama.", foto: "img/productos/lirio.webp" },
    { id: "girasol",   nombre: "Girasol",   categoria: "flores", precio: 12000, precioMax: 12000, unidad: "por unidad", descripcion: "Girasol grande, por unidad.", foto: "img/productos/girasol.webp" },
    { id: "bolsita-petalos", nombre: "Bolsita de pétalos", categoria: "flores", precio: 8000, precioMax: 15000, unidad: "por bolsita", descripcion: "Pétalos de rosa para decorar o sorprender. El precio depende de la cantidad.", foto: "" },
    // Arreglos
    { id: "arreglo-24-rosas", nombre: "Arreglo de 24 rosas", categoria: "arreglos", precio: 65000, precioMax: 85000, unidad: "por arreglo", descripcion: "24 rosas rojas con gypsophila, envueltas en papel kraft.", foto: "img/productos/arreglo-24-rosas.webp" },
    // Chocolates (para acompañar las flores)
    { id: "ferrero-x3", nombre: "Ferrero Rocher x3", categoria: "chocolates", precio: 15000, precioMax: 15000, unidad: "por paquete", descripcion: "Paquete de 3 bombones Ferrero Rocher.", foto: "img/productos/ferrero-x3.webp" },
    { id: "ferrero-x4", nombre: "Ferrero Rocher x4", categoria: "chocolates", precio: 19000, precioMax: 19000, unidad: "por caja", descripcion: "Caja de 4 bombones Ferrero Rocher.", foto: "img/productos/ferrero-x4.webp" },
    { id: "ferrero-x8", nombre: "Ferrero Rocher x8", categoria: "chocolates", precio: 33000, precioMax: 33000, unidad: "por caja", descripcion: "Caja de 8 bombones Ferrero Rocher.", foto: "img/productos/ferrero-x8.webp" },
    { id: "ferrero-corazon-x8", nombre: "Ferrero Rocher corazón x8", categoria: "chocolates", precio: 39000, precioMax: 39000, unidad: "por caja", descripcion: "Caja en forma de corazón con 8 bombones Ferrero Rocher.", foto: "img/productos/ferrero-corazon-x8.webp" },
    // Licores (solo mayores de edad)
    { id: "baileys", nombre: "Baileys Original", categoria: "licores", precio: 58000, precioMax: 58000, unidad: "por botella", descripcion: "Crema de whisky irlandesa. Venta solo a mayores de 18 años.", foto: "img/productos/baileys.webp" },
    { id: "espumoso-jp-chenet", nombre: "Espumoso JP. Chenet rosé", categoria: "licores", precio: 33000, precioMax: 33000, unidad: "por botella", descripcion: "Vino espumoso rosé, botella pequeña. Venta solo a mayores de 18 años.", foto: "img/productos/espumoso-jp-chenet.webp" },
    // A la medida
    { id: "personalizado", nombre: "Diseño personalizado", categoria: "armados", precio: 25000, desde: true, unidad: "por ramo", descripcion: "Este es un ejemplo: cuéntanos tu idea, tu presupuesto y la ocasión, y lo armamos para ti.", foto: "img/productos/diseno-personalizado.webp" }
  ]
};
