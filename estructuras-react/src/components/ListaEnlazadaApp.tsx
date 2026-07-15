import { ListaEnlazada } from "../estructuras/LIstaEnlazada";
import { VisualizarLista } from "./NodoVisual";

export const ListaEnlazadaApp = () => {
    const lista = new ListaEnlazada<number>();
    [10, 20, 30, 40].forEach((x) => lista.agregar(x));
  return (
    <>
        <VisualizarLista lista={lista} />
    </>
  )
}
