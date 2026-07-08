/**
 * Arreglos:
 * - Son un tipo de dato que permite almacenar una colección de elementos del mismo tipo.
 * - Se accede a los elementos mediante un índice numérico.
 * - Son de tamaño fijo, es decir, no se pueden agregar o eliminar elementos una vez creado el arreglo.
 * - Pueden contener elementos de cualquier tipo de dato, incluyendo otros arreglos.
 * - En JavaScript, los arreglos son objetos y pueden contener elementos de diferentes tipos.
 * 
 * Ejemplo de declaración e inicialización de un arreglo:
 * 
 * tipo[] nombreArreglo = [elemento1, elemento2, ...];
 * 
 * const numeros: number[] = [1, 2, 3, 4, 5];
 * const nombres: string[] = ['Alice', 'Bob', 'Charlie'];
 * const mixto: (number | string)[] = [1, 'Alice', 2, 'Bob'];
 */

//Declaracion e inicializacion de arreglos

const numeros: number[] = [100, 200, 300, 400, 500];
const nombres: Array<string> = [`Ana`, `Juan`, `Pedro`];

// Arreglos Misxtos, Genericos 

const mixto: (number | string)[] = [100, `Ana`, `Juan`, 200, `Pedro`, 5, 9 ];

// for (let i = 0; i < numeros.length; i++){
//     console.log(mixto[i]);
// }

// mixto[5] Imprime 5
// mixto[1] Imprime Ana
// mixto[2] Imprime Juan

// Acceso a elementos de un arreglo

//console.log(numeros[0]); // 100
//console.log(nombres[1]); // Juan
//console.log(mixto[2]);   // Juan

const frutas: string[] = ["Manzana", "Uva", "Limon", ];
// For de la Fiera RZ9
// for (let i = 0; i < frutas.length; i++){
//     console.log(frutas[i]);
// }

// For of (mas limpio)

// for(const fruta of frutas){
//     console.log(fruta);
// }

// forEach (mas funcional)

// frutas.forEach((fruta, i) => {
//     console.log(`${i}: ${fruta}`);
// })

// metodos Pricipales de los arreglos

const arr: number[] = [1, 2, 3, 4, 5];

//Metodos de Mutacion
// push: Agrega un elemento al final del arreglo
arr.push(10); // arr = [1, 2, 3, 4, 5, 10]
console.log(arr);

// pop: Elimina el ultimo elemento del arreglo y lo devuelve
const ultimo = arr.pop(); // arr = [1, 2, 3, 4, 5], ultimo 
console.log({arr, ultimo});

// unshift: Agrega un elemento al inicio del arreglo
arr.unshift(1000); // arr = [0, 1, 2, 3, 4, 5]
console.log({arr});


// shift: Elimina el primer elemento del arreglo y lo devuelve
const primero = arr.shift(); // arr = [1, 2, 3, 4, 5], primero = 0
console.log(arr);

//splice - insertar/quitar  en una posicion O(n)
arr.splice(1, 0, 99)
console.log(arr);

//metodos de arreglos inmutables
const original: number[] = [100, 105, 200, 300]

//map - transformar cada elemento O(n)
const duplicado = original.map(numero => numero * 2); 
console.log({original, duplicado});

//filter - elementos que cumplen una condicion O(n)
const pares = original.filter(numero => numero % 2 === 0);
console.log(pares);

//reduce - acumular a un solo valor O(n)
const suma = original.reduce((numero, x) => numero + x, 0 );
console.log({suma});

//concat - unir arreglos
const combinado = original.concat([400, 500])
console.log({combinado});

const combinado2 = [...original, 400, 500]

