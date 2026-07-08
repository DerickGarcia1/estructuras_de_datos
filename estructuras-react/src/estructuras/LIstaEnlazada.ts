class Nodo<T>{
    dato: T;
    siguiente: Nodo<T> | null;

    constructor(dato: T, siguiente: Nodo<T> | null = null){
        this.dato =  dato;
        this.siguiente = siguiente;

    }
}

export class ListaEnlazada<T> implements Iterable<T>{
    private cabeza : Nodo<T> | null = null;

    agregar(dato: T): void {
        const nuevo = new Nodo(dato);

        //* Evaluar si la lista esta vacia
        if(!this.cabeza){
            this.cabeza = nuevo;
            return;
        } 

        //* Si no esta vacio vamos a recorrer hasta el ultimo nodo (el que tiene siguiente === null)
        let actual = this.cabeza;
        while(actual.siguiente) actual = actual.siguiente;

        //* Enlazar el ultimo nodo con el nuevo 
        actual.siguiente = nuevo;
    }


    [Symbol.iterator]() : Iterator<T> {
        let actual = this.cabeza;
        return {
            next(): IteratorResult<T> {
                if(actual) {
                    const value = actual.dato;
                    actual = actual.siguiente;
                    return {value, done: false};
                }

                return {value: undefined as unknown as T, done: true}
            }
        };
    }
}