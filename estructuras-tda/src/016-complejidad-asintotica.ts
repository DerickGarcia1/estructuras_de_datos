/**
 * Complejidad Algoritmica
 * 
 * cuando implementamos estructuras de datos, necesitamos saberÑ
 * - Que tan rapido es un algoritmo?
 * - Cuanta memoria consume?
 * 
 * Al analizar un algoritmo vamos a evaluar las operaciones fundamentales 
 * que ejecuta el algoritmo, expresandolas como funcion de entrada N.
 * 
 */

function buscar(arr: number[], objetivo: number): number {
    for (let i = 0; i < arr.length; i++) { // n veces
        if (arr[i] === objetivo) {         // 1 comparacion
            return i;                      // 1 retorno
        }
    }
    return -1;                            // 1 retorno
}

/**
 *  Notacion Asintotica
 * Describe el comportamiento Limite cuando N crece indefinidamente
 * 
 *  O-Grande (cota superior)
 * describir el peor caso o la complejidad maxima
 * 
 * O(1)          -> Constante (La mejor)
 * O(Log n)      -> Logaritmico (muy buena)
 * O(n)          -> Lineal (buena)
 * O(n log n)    -> Casi Lineal (aceptable)
 * O(n²)         -> Cuadratica (Problematica)
 * O(2ⁿ)         -> Exponencial (Intratable)
 * 
 * codigo                      complejidad         explicacion
 * -------------------------------------------------
 * return arr[0]               O(1)               Acceso directo
 * for or arr                  O(n)               recorre todos
 * for i=0 ..n; for j=0 ..n    O(n²)              bucle anidado
 * fuction recursiva(n/2)      O(log n)           dividido en 2
 */

//O(n)     busqueda linael
function busquedaLinea<T>(arr: T[], objetivo: number): boolean {
    for(const elemento of arr) {
        if (elemento === objetivo) return true;
    }

    return false;
}

// O(Log n) - busqueda binaria (ordenando arreglo)
function busquedaBinaria(arr: number[], objetivo: number): boolean{
    
    let inicio = 0;
    let fin = arr.length - 1;

    while (inicio <= fin) {
        const medio = Math.floor((inicio + fin) / 2); // O(1)

        if(arr[medio] == undefined) return false;        
        if (arr[medio] === objetivo) return true;
        if (arr[medio] < objetivo) inicio = medio + 1;
        else fin = medio - 1;
    }

    return false;
}