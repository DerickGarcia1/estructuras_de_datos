/**
 * Funciones
 */
/*function mensaje() {
    console.log('Hola Mundo');
    
}*/


//setTimeout(() => console.log('Hola Mundo!!'), 5000);

/*const mensaje = function(name: string) {
    console.log(`hola ${name}`);
    
}

mensaje('juan perez');

const mensaje2 = (name: string) => console.log(`hola ${name}`);

mensaje2('Karla Mejia');*/

const operaciones = (n1: number, n2: number) => {
    console.log(`
        SUMA ${n1 + n2}\n
        RESTA: ${n1 - n2} \n
        MULTIPLICACION ${n1 * n2} \n
        DIVISION ${n1 / n2}`);
    
}

operaciones(5, 5)