/**
 * PILA (Stack) - Estructura de Datos LIFO
 * 
 * LIFO = Last In. First Out (Último en entrar, primero en salir)
 * 
 * 8 -> Último en entrar (push)
 * 5
 * 10 -> Primero en entrar, último en salir
 * 
 */

export interface IPila<T> extends Iterable<T>{
    apilar(item: T): void; // push - agregar como último
    desapilar():T | undefined; //pop - retira el último
    verTope():T | undefined; // peek - consultar sin quitar
    estaVacia(): boolean;
    tamaño() : number;
    limpiar(): void;
}

export class Pila<T> implements IPila<T>{
    private elementos: T[] = [];
    apilar(item: T): void {
        this.elementos.push(item);
    }
    desapilar(): T | undefined {
        return this.elementos.pop();
    }
    verTope(): T | undefined {
        return this.elementos[this.elementos.length - 1];
    }
    estaVacia(): boolean {
        return this.elementos.length === 0;
    }
    tamaño(): number {
        return this.elementos.length;
    }
    limpiar(): void {
        this.elementos = [];
    }
    [Symbol.iterator](): Iterator<T> {
        let index = this.elementos.length - 1; //Inicia desde la última posición
        const elementos = this.elementos; //captura la referencia


        return {
            next(): IteratorResult<T, any, any>{
                if(index >= 0 ){
                    return{value: elementos[index--], done: false}
                }
                return {value: undefined as unknown as T, done: true}
            }
        };
    }
    

}