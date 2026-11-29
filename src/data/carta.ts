/**
 * Carta Toulouse 2026 — transcrita de insumos/CARTA_TLS_2026.pdf (ago-2026).
 * Para actualizar precios o platos, edita solo este archivo.
 */
export type Item = { nombre: string; precio: number | null; precioDoble?: number; detalle?: string };
export type Categoria = {
  id: string;
  titulo: string;
  bajada?: string;
  fotoId?: string;
  nota?: string;
  items: Item[];
};

export const carta: Categoria[] = [
  {
    id: 'desayunos',
    titulo: 'Desayunos & hora del té',
    fotoId: 'tostadas-francesas',
    items: [
      { nombre: 'Toulouse', precio: 10990, detalle: 'Tostada con palta y huevo revuelto, café o té y vitamina naranja.' },
      { nombre: 'Tostadas francesas', precio: 8990, detalle: 'Pan brioche dorado y crujiente, empapado en una mezcla cremosa de huevo y leche, servido con mantequilla, miel, frutos rojos y manzana caramelizada.' },
      { nombre: 'Desayuno fitness', precio: 10990, detalle: 'Tostadas integrales, mantequilla, mermelada, bowl con yogurt natural, granola y miel o frutos rojos, café o té, vitamina naranja y mini ensalada de frutas.' },
      { nombre: 'Croissant jamón queso', precio: 8990, detalle: 'Incluye café o té y vitamina naranja.' },
      { nombre: 'Tostadas con palta y queso fresco', precio: 7990, detalle: 'En pan baguette o de campo.' },
      { nombre: 'Omelette jamón/queso', precio: 6990, detalle: 'Tostadas de baguette con mantequilla.' },
      { nombre: 'Omelette queso/champiñón', precio: 7490, detalle: 'Tostadas de baguette con mantequilla.' },
      { nombre: 'Paila huevos', precio: 5990, detalle: 'Con tostadas de baguette.' },
      { nombre: 'Paila huevos con jamón o queso', precio: 6990, detalle: 'Y tostadas de baguette.' },
    ],
  },
  {
    id: 'brunch',
    titulo: 'Brunch',
    fotoId: 'brunch-merveilleux',
    items: [
      { nombre: 'Brunch Merveilleux', precio: 13990, detalle: 'Huevos fritos, salchicha, tocino, tomates cherry, champiñones al oliva, espinaca pochada y mix verde, café o té y vitamina naranja. Acompañado de pan de campo.' },
      { nombre: 'Brunch Délicieux', precio: 12990, detalle: 'Café o té y vitamina naranja más tostón en pan brioche con mayonesa a las finas hierbas. Elige: camarón, palta y huevo pochado · jamón, palta y huevo pochado · salmón ahumado, palta y huevo pochado.' },
      { nombre: 'Brunch para compartir', precio: 24990, detalle: 'Café o té y vitamina naranja, trozo de pastel y dos tostadas en pan brioche con mayonesa a las finas hierbas. Elige: camarón, palta y huevo pochado · jamón, palta y huevo pochado · salmón ahumado, palta y huevo pochado.' },
    ],
  },
  {
    id: 'viennoiseries',
    titulo: 'Viennoiseries & gourmandises',
    fotoId: 'viennoiseries',
    items: [
      { nombre: 'Croissant', precio: 2490 },
      { nombre: 'Pain au chocolat', precio: 2990 },
      { nombre: 'Torsade', precio: 2990 },
      { nombre: 'Rollo de canela', precio: 2990 },
      { nombre: 'Canelé', precio: 2390 },
      { nombre: 'Madeleine', precio: 990 },
      { nombre: 'Muffins', precio: 2990 },
      { nombre: 'Pasteles y tartas', precio: 5490 },
      { nombre: 'Macarons', precio: 2190 },
      { nombre: 'Congolais', precio: 990 },
    ],
  },
  {
    id: 'ensaladas',
    titulo: 'Ensaladas',
    bajada: 'Des salades nutritives pour le corps et l’esprit — ensaladas nutritivas para cuerpo y alma.',
    fotoId: 'salade-nicoise',
    items: [
      { nombre: 'La salade niçoise', precio: 12990, detalle: 'Atún sellado, huevo duro, anchoa, tomate, habas, cebolla, pimentón, aceitunas negras, mix de lechugas.' },
      { nombre: 'Chèvre chaud', precio: 9990, detalle: 'Tostadas con queso de cabra fundido, mix de lechugas, pistachos, sésamo tostado y dressing de mostaza.' },
      { nombre: 'César', precio: 10990, detalle: 'Mix de lechugas, pollo o camarones, crutones, aceitunas, tocino y queso parmesano.' },
      { nombre: 'Ensalada de quinoa y camarón', precio: 10990, detalle: 'Quinoa, camarón, palta, pimiento morrón, caviar de berenjenas, mix de lechugas y tostadas.' },
      { nombre: 'Toulouse', precio: 12990, detalle: 'Salmón ahumado, mix de lechugas, palta, tomate cherry, manzana verde, pepino y pistachos.' },
      { nombre: 'Tradicional queso fresco', precio: 9990, detalle: 'Mix de lechugas, queso fresco, tomate, zanahoria, palta y palmitos.' },
    ],
  },
  {
    id: 'sopas-pasta',
    titulo: 'Sopas & pasta',
    items: [
      { nombre: 'Sopa o crema del día', precio: 4990 },
      { nombre: 'Sopa de cebolla', precio: 6990, detalle: 'Con tostada y queso gratinado.' },
      { nombre: 'Pasta del día', precio: 8990, detalle: 'Pregunta por la variedad del día.' },
    ],
  },
  {
    id: 'platos',
    titulo: 'Platos',
    fotoId: 'confit-de-canard',
    items: [
      { nombre: 'Confit de canard', precio: 16990, detalle: 'Con champiñones salteados y papas dauphinoise.' },
      { nombre: 'Lomo Robespierre', precio: 13990, detalle: 'Sellado a la plancha con romero, pimienta verde y aceite de oliva, acompañado de espinacas a la crema y champiñones salteados.' },
      { nombre: 'Atún sellado', precio: 14990, detalle: 'Acompañado de risotto de champiñones.' },
      { nombre: 'Ceviche de salmón', precio: 13990, detalle: 'Con palta.' },
      { nombre: 'Salmón grillado', precio: 12990, detalle: 'Con espinaca a la crema y nueces.' },
      { nombre: 'Lomo de res', precio: 12990, detalle: 'Con salsa de champiñones, acompañado de papas salteadas al perejil.' },
      { nombre: 'Pollo grillé', precio: 11990, detalle: 'Con vegetales salteados.' },
    ],
  },
  {
    id: 'grillados',
    titulo: 'Grillados',
    fotoId: 'lomo-grillado',
    nota: 'Elige un acompañamiento por $ 4.490: papas fritas, papas salteadas, espinaca a la crema, vegetales salteados, champiñones salteados o ensalada surtida.',
    items: [
      { nombre: 'Lomo grillado', precio: 10990 },
      { nombre: 'Pollo grillado', precio: 9990 },
      { nombre: 'Atún sellado', precio: 12990 },
      { nombre: 'Salmón grillado', precio: 12990 },
    ],
  },
  {
    id: 'quiches-lasanas',
    titulo: 'Quiches & lasañas',
    items: [
      { nombre: 'Quiche lorraine', precio: 10990, detalle: 'Con ensalada de la estación.' },
      { nombre: 'Quiche de espinaca', precio: 10990, detalle: 'Con ensalada de la estación.' },
      { nombre: 'Lasaña boloñesa', precio: 9990 },
      { nombre: 'Lasaña salmón espinaca', precio: 11990 },
    ],
  },
  {
    id: 'sandwiches',
    titulo: 'Sándwiches',
    fotoId: 'sandwich-baguette',
    nota: 'Todos los sándwiches van acompañados con papas chips.',
    items: [
      { nombre: 'Croque monsieur', precio: 7490, detalle: 'Pan de campo con salsa blanca perfumada con cebolla roja, jamón pierna y queso parmesano gratinado.' },
      { nombre: 'Croque madame', precio: 7990, detalle: 'Pan de campo con salsa blanca perfumada con cebolla roja, jamón pierna, queso parmesano gratinado y huevo frito.' },
      { nombre: 'Club classic', precio: 8990, detalle: 'Pollo, tocino, tomate, huevo duro, lechuga y salsa golf en pan de molde.' },
      { nombre: 'Churrasco de res', precio: 10990, detalle: 'Carne de res, tomate y palta en pan baguette.' },
      { nombre: 'Integral', precio: 8990, detalle: 'Queso fresco, lechuga, tomate, palmito y aceite de oliva.' },
      { nombre: 'Ave palta', precio: 7990, detalle: 'Pollo laminado y palta en pan de molde o pan de campo.' },
      { nombre: 'Ave pimentón', precio: 7990, detalle: 'Pollo laminado y pimiento morrón en pan de molde o pan de campo.' },
      { nombre: 'Jamón/queso', precio: 4990, detalle: 'Con mantequilla en pan baguette.' },
    ],
  },
  {
    id: 'postres',
    titulo: 'Postres',
    bajada: '«Un dessert par jour éloigne la tristesse» — un postre al día mantiene la tristeza en la lejanía.',
    fotoId: 'creme-brulee',
    items: [
      { nombre: 'Crème brûlée', precio: 5990, detalle: 'Clásico postre francés.' },
      { nombre: 'Crêpes Suzette', precio: 6990, detalle: 'Crepes artesanales en una reducción cítrica de naranja, mandarina y mantequilla tostada, terminadas con un toque de licor de naranja flameado.' },
      { nombre: 'Tarte tatin', precio: 7990, detalle: 'Trozo de tarta de manzana con helado.' },
      { nombre: 'Peras poché al vino', precio: 6990, detalle: 'Especias y helado.' },
      { nombre: 'Mousse de chocolate', precio: 6490, detalle: 'Y salsa de berries.' },
      { nombre: 'Copa de helado', precio: 5490, detalle: 'Consulta por los sabores disponibles.' },
      { nombre: 'Ensalada de frutas', precio: 5990, detalle: 'De la estación.' },
    ],
  },
  {
    id: 'cafe',
    titulo: 'Cafetería',
    fotoId: 'taza-espresso',
    items: [
      { nombre: 'Espresso', precio: 2790, precioDoble: 3490 },
      { nombre: 'Lungo', precio: 2790 },
      { nombre: 'Americano', precio: 2990 },
      { nombre: 'Macchiato', precio: 3290 },
      { nombre: 'Capuccino', precio: 3690, precioDoble: 4390 },
      { nombre: 'Latte', precio: 3990 },
      { nombre: 'Latte chai', precio: 4590 },
      { nombre: 'Latte matcha', precio: 4590 },
      { nombre: 'Latte sabores', precio: 4990, detalle: 'Vainilla, caramelo, avellana.' },
      { nombre: 'Americano helado', precio: 3190 },
      { nombre: 'Americano Toulouse', precio: 3590, detalle: 'Helado. Vainilla o cranberry.' },
      { nombre: 'Latte helado', precio: 3990 },
      { nombre: 'Latte helado sabores', precio: 4990, detalle: 'O esencias.' },
      { nombre: 'Espresso naranja', precio: 2990, detalle: 'Helado.' },
      { nombre: 'Matcha helado', precio: 4590 },
      { nombre: 'Matcha mango/maracuyá', precio: 4990, detalle: 'Helado.' },
      { nombre: 'Espresso tonic', precio: 3990, detalle: 'Con indian tonic.' },
      { nombre: 'Espresso lemon tonic', precio: 3990, detalle: 'Con syrup citrus o jugo de limón sutil.' },
      { nombre: 'Espresso ginger tonic', precio: 3990, detalle: 'Con ginger beer.' },
      { nombre: 'Affogato', precio: 3590 },
      { nombre: 'Café helado', precio: 4490 },
    ],
  },
  {
    id: 'te-bebidas',
    titulo: 'Té & bebidas',
    items: [
      { nombre: 'Té', precio: 3990 },
      { nombre: 'Té con leche', precio: 4390 },
      { nombre: 'Limonada menta', precio: 3990 },
      { nombre: 'Limonada menta jengibre', precio: 4990 },
      { nombre: 'Limonada menta frambuesa', precio: 4990 },
      { nombre: 'Jugo de fruta 450 cc', precio: 4690 },
      { nombre: 'Agua mineral con y sin gas', precio: 2390 },
      { nombre: 'Bebida en lata', precio: 2690 },
    ],
  },
];

export const categoria = (id: string) => {
  const c = carta.find((x) => x.id === id);
  if (!c) throw new Error(`Categoría inexistente: ${id}`);
  return c;
};

export const item = (catId: string, nombre: string) => {
  const i = categoria(catId).items.find((x) => x.nombre === nombre);
  if (!i) throw new Error(`Ítem inexistente: ${catId}/${nombre}`);
  return i;
};

/** Rango [mín, máx] de precios de una o varias categorías. */
export const rango = (...ids: string[]): [number, number] => {
  const ps = ids.flatMap((id) => categoria(id).items.map((i) => i.precio).filter((p): p is number => p !== null));
  return [Math.min(...ps), Math.max(...ps)];
};
