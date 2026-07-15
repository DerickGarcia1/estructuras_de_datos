interface NodoVisualProps<T> {
    datos: T;
    siguiente?:NodoVisualProps<T>
}
export function NodoVisual<T> ({ datos, siguiente}: NodoVisualProps<T>)  {
  return (
    <div style={{display: 'flex', alignItems: 'center'}}>
        <div className="nodo">
            <span className="dato">{String(datos)}</span>
            <span className="puntero">→</span>
        </div>
        {siguiente && <NodoVisual {...siguiente} />}
    </div>
  )
}

export function VisualizarLista<T> ({lista}: {lista: Iterable<T>}) {
    
    const elementos: T[] = [...lista];

    return(
        <div className="lista-enlazada">
            {elementos.map((dato, i) => (
                <NodoVisual
                    key={i}
                    datos={dato}
                    siguiente={i < elementos.length - 1 ? {datos: elementos[i+1]} : undefined}
                />
            ))}
        </div>
    )
}





  
    
    




