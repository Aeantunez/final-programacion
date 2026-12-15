// Pruebas con el test runner nativo de Node: node --test
const test = require('node:test');
const assert = require('node:assert');
const { calcularPulsaciones } = require('./teclado');

test('PERRO: ejemplo del enunciado', () => {
  const r = calcularPulsaciones('PERRO');
  assert.strictEqual(r.secuencia, '7 - 33 - 777 - 777 - 666');
  assert.strictEqual(r.total, 1 + 2 + 3 + 3 + 3); // 12
});

test('A = 2, B = 22, C = 222', () => {
  assert.strictEqual(calcularPulsaciones('a').secuencia, '2');
  assert.strictEqual(calcularPulsaciones('b').secuencia, '22');
  assert.strictEqual(calcularPulsaciones('c').secuencia, '222');
});

test('teclas de 4 letras (7 y 9)', () => {
  const r = calcularPulsaciones('sz');
  assert.strictEqual(r.secuencia, '7777 - 9999');
  assert.strictEqual(r.total, 8);
});

test('minúsculas y mayúsculas dan lo mismo', () => {
  assert.deepStrictEqual(calcularPulsaciones('Hola'), calcularPulsaciones('HOLA'));
});

test('caracteres inválidos y palabra vacía lanzan error', () => {
  assert.throws(() => calcularPulsaciones(''));
  assert.throws(() => calcularPulsaciones('hola1'));
  assert.throws(() => calcularPulsaciones('ñandu'));
});
