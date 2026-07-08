/**
 * destructuracion
 * permite extraer valores almacenados en arrays u objetos
 */

let obj = {x: 1, y: 2, z: 3}

console.log(obj.x);

//let x = obj.x;

let {x, z} = obj;

//console.log(x);
//console.log(z);

let array = [4, 5, 6];

let v1 = array[0];

console.log(v1);

let [primero, , tercero] = array;

console.log(primero);
console.log(tercero);
