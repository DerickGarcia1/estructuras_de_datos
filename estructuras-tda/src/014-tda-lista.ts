/**
 *  TDA
 * tipo de dato abstracto
 * 
 * un TDA es un modelo matematico que define
 * - Un conjunto de valores sobre un mismo dominio
 * - un conjunto de operaciones validas sobre esos valores
 * 
 * - un TDA especifica que se puede hacer, no como esta implementado
 * 
 * EJEMPLO:
 *  Dominio: secuencia de elementos del mismo tipo 
 *  Operaciones: get(i), add(e), remove(i), size(), isEmpty(); 
 * 
 * TDA - Estructura de datos concreta
 * Lista - arreglo, Lista enlazada
 * pila - Im[lementacion con arreglo o lista
 * Cola - Implementacion con arreglo circular o lista
 * 
 * el TDA es la especificacion: la estructura de datos es la implementacion
 */

// definicion de TDA en lista

export interface Lista<T> {
    agregar(elemento: T): void;
    obtener(indice: number): T | undefined;
    eliminar(indice: number): boolean;
    tamaño(): number;
    estaVacia(): boolean;
}

//genericos con multiples tipos

interface Pareja<K , V> {
    clave: K;
    valor: V;
}

const entrada: Pareja<string, number> = {clave: "edad", valor: 25};
const entrada2: Pareja<string, boolean> = {clave: "edad", valor: true};