// Implementacion de Arrays

interface Lista<T> {
    agregar(elemento: T): void;
    obtener(indice: number): T | undefined;
    eliminar(indice: number): boolean;
    tamaño(): number;
    estaVacia(): boolean;
    listar(): T[];
}

class ListaArreglo<T> implements Lista<T>{

    private elementos: T[] = [];

    agregar(elemento: T): void {
        this.elementos.push(elemento);
    }
    obtener(indice: number): T | undefined {
        return this.elementos[indice]
    }
    eliminar(indice: number): boolean {
        if(indice < 0 || indice >= this.elementos.length) return false;
        this.elementos.splice(indice, 1)
        return true;
    }
    tamaño(): number {
        return this.elementos.length;
    }
    estaVacia(): boolean {
        return this.elementos.length === 0;
    }

    listar(): T[] {

        return this.elementos;
    }
}

const Lista = new ListaArreglo<number>();

Lista.agregar(10);
Lista.agregar(20);
Lista.agregar(30);

console.log(Lista.obtener(1));
console.log(Lista.tamaño());

const numeros: number[] = Lista.listar();

for (let i = 0; i < numeros.length; i++) {
    console.log(numeros[i]);
    
    
}

