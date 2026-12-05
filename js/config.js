/* =========================================================
   CONFIGURACIÓN DE MONARCA
   Edita aquí los datos del negocio y el catálogo.
   ========================================================= */

window.MONARCA = {
  // Número de WhatsApp con indicativo de país, sin "+" ni espacios (57 = Colombia)
  // ⚠️ REEMPLAZAR por el número real
  whatsapp: "573000000000",

  telefono: "+57 300 000 0000",          // ⚠️ REEMPLAZAR
  direccion: "Carrera 182 # ... (actualizar), Bogotá", // ⚠️ REEMPLAZAR
  horario: "Lunes a sábado 9:00 a.m. – 7:00 p.m. · Domingos y festivos 10:00 a.m. – 4:00 p.m.", // ⚠️ REEMPLAZAR
  instagram: "monarca.floristeria",       // ⚠️ REEMPLAZAR (usuario sin @)

  // Texto que se busca en Google Maps para el mapa embebido
  mapa: "Monarca Chocolatería & Floristería, Bogotá", // nombre con el que aparece hoy en Google Maps; ⚠️ mejor poner la dirección exacta

  /* Catálogo
     - categoria: ramos | arreglos | joyeria | chocolates | combos | peluches
     - precio: en pesos (número). Pon null para "Precio a consultar".
     - foto: ruta a la imagen (ej. "img/productos/ramo-rosas.jpg").
             Si se deja vacío se muestra una ilustración. */
  productos: [
    { id: "ramo-mixto",     nombre: "Ramo primavera",             categoria: "ramos",      precio: 75000,  descripcion: "Mezcla de flores de temporada en tonos suaves.", foto: "" },
    { id: "ramo-rosas-12",  nombre: "Ramo de 12 rosas",          categoria: "ramos",      precio: 85000,  descripcion: "Rosas rojas frescas con follaje y papel coreano.", foto: "" },
    { id: "ramo-girasoles", nombre: "Ramo de girasoles",          categoria: "ramos",      precio: 70000,  descripcion: "Girasoles radiantes para alegrar el día.", foto: "" },
    { id: "arreglo-caja",   nombre: "Caja de rosas",              categoria: "arreglos",   precio: 110000, descripcion: "Rosas en caja negra con detalles dorados.", foto: "" },
    { id: "arreglo-base",   nombre: "Arreglo en base",            categoria: "arreglos",   precio: 95000,  descripcion: "Arreglo floral en base de cerámica, ideal para mesa.", foto: "" },
    { id: "joya-collar",    nombre: "Collar con dije",            categoria: "joyeria",    precio: 65000,  descripcion: "Collar delicado con dije, en estuche de regalo.", foto: "" },
    { id: "joya-aretes",    nombre: "Aretes",                     categoria: "joyeria",    precio: 45000,  descripcion: "Aretes elegantes para el día a día o una ocasión especial.", foto: "" },
    { id: "joya-pulsera",   nombre: "Pulsera",                    categoria: "joyeria",    precio: 50000,  descripcion: "Pulsera fina con detalles, lista para regalar.", foto: "" },
    { id: "combo-joya",     nombre: "Rosas + joya",               categoria: "combos",     precio: 140000, descripcion: "Caja de rosas con una pieza de joyería a tu elección.", foto: "" },
    { id: "choco-caja-12",  nombre: "Caja de 12 bombones",        categoria: "chocolates", precio: 45000,  descripcion: "Bombones artesanales con rellenos surtidos.", foto: "" },
    { id: "choco-fresas",   nombre: "Fresas con chocolate",       categoria: "chocolates", precio: 38000,  descripcion: "Fresas frescas bañadas en chocolate (12 und).", foto: "" },
    { id: "combo-amor",     nombre: "Combo Monarca",              categoria: "combos",     precio: 150000, descripcion: "Rosas + caja de bombones + globo + tarjeta.", foto: "" },
    { id: "combo-desayuno", nombre: "Desayuno sorpresa",          categoria: "combos",     precio: 120000, descripcion: "Desayuno completo con flores y chocolates.", foto: "" },
    { id: "peluche-oso",    nombre: "Oso de peluche",             categoria: "peluches",   precio: 40000,  descripcion: "Peluche suave, perfecto para acompañar tu detalle.", foto: "" },
    { id: "peluche-combo",  nombre: "Peluche + mini ramo",        categoria: "peluches",   precio: 80000,  descripcion: "Peluche con un mini ramo de flores.", foto: "" },
    { id: "personalizado",  nombre: "Diseño personalizado",       categoria: "arreglos",   precio: null,   descripcion: "Cuéntanos tu idea y la hacemos realidad.", foto: "" }
  ]
};
