// OLIVO — Línea «Huevos» (pedido de Olivo, 18 dic 2026). Marcas Yemita y La Granja.
// Va en un archivo aparte porque data.js se regenera desde el lienzo y borraría estos cambios.
// Se carga después de data-servilletas.js y antes de app.js.
// Datos tomados del flyer «Distribuidor exclusivo V Región» que entregó Olivo (sin precios: el portal nunca los muestra).
//
// Cada marca se muestra como UNA tarjeta con selector «Tamaño». Cada tamaño es un producto real con su
// propio SKU (campo `group` = la tarjeta a la que pertenece, `sizeLabel` = texto del selector), así la lista,
// la cotización, el correo y WhatsApp siguen recibiendo SKU, nombre y formato del tamaño elegido.
(function () {
  const CAT = {
    id: 'huevos', slug: 'huevos', name: 'Huevos', shortName: 'Huevos',
    badge: 'Distribuidor exclusivo V Región', featured: false,
    description: 'Huevos blancos Yemita y huevos de color La Granja de gallinas libres, por caja y por tamaño. Distribuidor exclusivo en la V Región.',
    image: 'images/cat-huevos.jpg',
    subcategories: [
      { id: 'huevos-yemita', name: 'Yemita' },
      { id: 'huevos-la-granja', name: 'La Granja (gallinas libres)' }
    ]
  };
  const SUB = {};
  CAT.subcategories.forEach((s) => { SUB[s.id] = s.name; });

  // Una foto por marca (los tamaños se ven iguales en foto). ?v=N: subir el número si se cambia la foto.
  const FOTO = {
    'huevos-yemita': 'images/products/huevos/yemita.jpg?v=1',
    'huevos-la-granja': 'images/products/huevos/la-granja.jpg?v=1'
  };

  const huevo = (n, sub, brand, group, tipo, tamano, gramaje, caja) => ({
    id: 'OLV-HUE-' + n, sku: 'OLV-HUE-' + n,
    name: `Huevo ${tipo} ${brand} ${tamano} (Caja ${caja} unidades)`,
    brand: brand,
    categoryId: CAT.id, categoryName: CAT.name, subcategoryId: sub, subcategoryName: SUB[sub],
    group: group, sizeLabel: tamano,
    format: `Caja ${caja} unidades · ${gramaje}`,
    image: FOTO[sub], unit: '', description: '', specs: {}
  });

  const HUEVOS = [
    // Yemita: huevos blancos, caja 180 unidades
    huevo('001', 'huevos-yemita', 'Yemita', 'yemita', 'Blanco', 'Especial / Super', 'más de 68 g', 180),
    huevo('002', 'huevos-yemita', 'Yemita', 'yemita', 'Blanco', 'Extra', '61 a 68 g', 180),
    huevo('003', 'huevos-yemita', 'Yemita', 'yemita', 'Blanco', 'Grande / Primera', '54 a 61 g', 180),
    huevo('004', 'huevos-yemita', 'Yemita', 'yemita', 'Blanco', 'Mediano', '47 a 54 g', 180),
    // La Granja: huevos de color, gallinas libres, caja 100 unidades
    huevo('005', 'huevos-la-granja', 'La Granja', 'la-granja', 'de Color', 'Especial / Super', 'más de 68 g', 100),
    huevo('006', 'huevos-la-granja', 'La Granja', 'la-granja', 'de Color', 'Extra', '61 a 68 g', 100),
    huevo('007', 'huevos-la-granja', 'La Granja', 'la-granja', 'de Color', 'Grande / Primera', '54 a 61 g', 100)
  ];
  HUEVOS.forEach((p) => INITIAL_PRODUCTS.push(p));

  // La línea va justo después de Proteínas.
  const i = INITIAL_CATEGORIES.findIndex((c) => c.id === 'proteinas');
  INITIAL_CATEGORIES.splice(i < 0 ? INITIAL_CATEGORIES.length : i + 1, 0, CAT);
})();
