import { test } from 'node:test';
import assert from 'node:assert/strict';
import { carta } from '../src/data/carta.ts';

const ids = ['desayunos', 'brunch', 'viennoiseries', 'ensaladas', 'sopas-pasta', 'platos', 'grillados',
  'quiches-lasanas', 'sandwiches', 'postres', 'cafe', 'te-bebidas'];

const todos = carta.flatMap((c) => c.items);
const buscar = (nombre: string) => {
  const item = todos.find((i) => i.nombre.toLowerCase() === nombre.toLowerCase());
  assert.ok(item, `no existe ${nombre}`);
  return item;
};

test('12 categorías en orden', () => {
  assert.deepEqual(carta.map((c) => c.id), ids);
});

test('cada ítem tiene nombre y precio razonable', () => {
  for (const c of carta) {
    assert.ok(c.items.length > 0, `${c.id} vacía`);
    for (const i of c.items) {
      assert.ok(i.nombre.trim().length > 0);
      if (i.precio !== null) {
        assert.ok(Number.isInteger(i.precio) && i.precio >= 500 && i.precio <= 30000, `${i.nombre} ${i.precio}`);
      }
    }
  }
});

test('precios de control contra el PDF', () => {
  assert.equal(buscar('Confit de canard').precio, 16990);
  assert.equal(buscar('Brunch para compartir').precio, 24990);
  assert.equal(buscar('Madeleine').precio, 990);
  const espresso = buscar('Espresso');
  assert.equal(espresso.precio, 2790);
  assert.equal(espresso.precioDoble, 3490);
});

test('sin caracteres rotos', () => {
  const texto = JSON.stringify(carta);
  assert.ok(!texto.includes('�'));
});
