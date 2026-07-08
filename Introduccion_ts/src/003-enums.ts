/**
 * Enum
 * 
 * son un enumerador que solo almacena numeros para identificar constantes.
 */

enum Direccion {
    Arriba = 1,
    Abajo,
    Izquierda,
    Derecha,
}

let direccionActual = Direccion.Arriba;

console.log(direccionActual);

enum Genero{
    Mujer = 1,
    Hombre,
    Bicholover,
    NoDefinido,
}


console.log(Genero);