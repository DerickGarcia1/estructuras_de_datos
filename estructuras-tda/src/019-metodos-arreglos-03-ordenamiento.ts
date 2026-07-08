/**
 * ordenamientos
 */

const numeros: number[] = [30, 10, 40, 10, 50, 90, 20, 60]
console.log({numeros});

const ordenadoasc = numeros.sort((a, b) => a - b);
console.log({ordenadoasc});

const ordenadodesc = numeros.reverse();
console.log({ordenadodesc});

