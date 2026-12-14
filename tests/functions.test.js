const {
  sumArray,
  countWords,
  findMax,
  isDivisible,
} = require('../functions');

describe('sumArray', () => {
  test('suma un arreglo de números positivos', () => {
    expect(sumArray([1, 2, 3, 4])).toBe(10);
  });

  test('suma un arreglo de números negativos', () => {
    expect(sumArray([-1, -2, -3])).toBe(-6);
  });

  test('retorna 0 cuando el arreglo está vacío', () => {
    expect(sumArray([])).toBe(0);
  });

  test('suma correctamente un arreglo que incluye 0', () => {
    expect(sumArray([5, 0, 10])).toBe(15);
  });
});

describe('countWords', () => {
  test('cuenta las palabras de una cadena normal', () => {
    expect(countWords('Hola mundo esto es una prueba')).toBe(6);
  });

  test('ignora los espacios al inicio y al final', () => {
    expect(countWords('  Hola mundo  ')).toBe(2);
  });

  test('retorna 0 cuando la cadena está vacía', () => {
    expect(countWords('')).toBe(0);
  });

  test('cuenta correctamente cuando hay espacios consecutivos', () => {
    expect(countWords('Hola   mundo    esto es una prueba')).toBe(6);
  });
});

describe('findMax', () => {
  test('encuentra el número más grande de un arreglo positivo', () => {
    expect(findMax([5, 2, 9, 3])).toBe(9);
  });

  test('encuentra el número más grande de un arreglo negativo', () => {
    expect(findMax([-5, -2, -9, -3])).toBe(-2);
  });

  test('retorna null cuando el arreglo está vacío', () => {
    expect(findMax([])).toBeNull();
  });

  test('funciona cuando todos los números son iguales', () => {
    expect(findMax([7, 7, 7, 7])).toBe(7);
  });
});

describe('isDivisible', () => {
  test('retorna true cuando los números son divisibles', () => {
    expect(isDivisible(10, 2)).toBe(true);
  });

  test('retorna false cuando los números no son divisibles', () => {
    expect(isDivisible(10, 3)).toBe(false);
  });

  test('retorna el mensaje indicado cuando el divisor es 0', () => {
    expect(isDivisible(10, 0)).toBe('No se puede dividir entre cero');
  });

  test('funciona con números negativos', () => {
    expect(isDivisible(-10, 2)).toBe(true);
    expect(isDivisible(-10, 3)).toBe(false);
  });
});
