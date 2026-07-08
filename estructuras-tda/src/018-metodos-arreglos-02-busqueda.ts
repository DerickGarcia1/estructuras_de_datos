//Busqueda en arreglos

const numeros: number[] = [10, 20, 30, 20, 40, 20, 50];

//indexof - primera ocurrencia O(n)
const resultado1 = numeros.indexOf(60);
const resultado2 = numeros.indexOf(40);
console.log({resultado1, resultado2});

//LastIndexOf - ultima ocurrencia O(n)
const resultado3 = numeros.lastIndexOf(20);
console.log({resultado3});

//Includes - verifica si un valor extiste dentro de un arreglo O(n)
const resultado4 = numeros.includes(20);
console.log({resultado4});

// find - primer elemento que cumple con la condicion O(n)
const resultado5 = numeros.find(numero => numero > 15);
console.log({resultado5});

// findIndex - indice del primer elemento O(n)
const resultado6 = numeros.findIndex(numero => numero > 15);
console.log({resultado6});