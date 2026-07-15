import { useRef, useState } from "react"
import { Pila } from "../estructuras/Pilas";

export const PilaComponent = () => {
    const pilaRef = useRef(new Pila<string>());
    const [elementos, setElementos] = useState<string[]>([]);
    const [input, setInput] = useState<string>("");
    const [resultado, setResultado] = useState<string | null>(null);
    
    const sincronizar = () =>setElementos([...pilaRef.current])

    const handleApilar = () =>{
        const valor = input.trim();
        if(!valor) return;
        pilaRef.current.apilar(valor);
        setInput('');
        sincronizar();
    }

    const handleDesapilar = () => {
        const retirado = pilaRef.current.desapilar();
        setResultado(
            retirado !== undefined
                ?`desapilar() → "${retirado}"`
                : "desapilar() → pila vacía, retorna undefined"
        );
        sincronizar();
    }

    const handleVerTope = () => {
        const tope = pilaRef.current.verTope();
        setResultado(
            tope !== undefined
                ?`verTope() → "${tope}" (sin remover)`
                : "verTope() → pila vacía, retorna undefined"
        );
    }

    const handleLimpiar = () => {
        pilaRef.current.limpiar();
        setResultado("limpiar() - pila vacía");
        sincronizar();
    }

  return (
    <div style={{ fontFamily: "monospace", maxWidth: 420, padding: 24 }}>
        <h2 style={{margin: "0 0 16px"}}>Pila - Implementación </h2>
        <div style={{display: "flex", gap: 8, marginBottom: 8}}>
            <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleApilar()}
                type="text"
                style={{padding: "6px 8px", width:120, fontSize: 13}} />
                <button onClick={handleApilar}>apilar()</button>
        </div>
        {/** Opciones */}
        <div style={{display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16}}>
            <button onClick={handleDesapilar}>desapilar()</button>
            <button onClick={handleVerTope}>verTop()</button>
            <button onClick={handleLimpiar}>limpiar()</button>
        </div>

        {/** Resultado */}
        {
            resultado && (
                <div style={{
                    backgroundColor: "#ceadadfe",
                    padding: "6px 10px",
                    borderLeft: "3px solid #0f0f74bb",
                    fontSize: 13,
                    marginBottom: 16
                }}>
                    {resultado}
                </div>
            )
        }

        {/** tamaño() */}
        <div style={{fontSize: 13, marginBottom: 12, color: "#555"}}>
            tamaño(): <strong>{elementos.length}</strong>
        </div>

        {/**Visualización de la pila */}
        <div style={{display: "inline-flex", flexDirection: "column", minWidth: 140}}>
            {elementos.length === 0 ? (
                <div style={{color: "#052b42"}} >(pila vacía)</div>
            ) : (
                elementos.map((el, i) => (
                    <div 
                    key={i}
                    style={{
                        padding: "6px 14px",
                        border:"1px solid #02131efd",
                        borderBottom: i === 0 ? "none" : "1px solid #02131efd",
                        backgroundColor: i === 0 ? "#fad8be" : "#fff",
                        fontSize: 14,
                        display: "flex",
                        justifyContent: "space-beetwen",
                        gap: 12

                    }}>
                        <span>{el}</span>
                        {i === 0 && <span style={{color: "#197bd1", fontSize: 12}}>← Tope</span>}
                    </div>
                ))
            )}

            <div style={{
                borderTop: "2px solid #393f3f",
                fontSize: 11,
                color: "#393f3f",
                paddingTop: 3
            }}>
               0 fondo
            </div>

        </div>

    </div>
  )
}
