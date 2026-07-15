import { useState } from "react"
import "./FactorialRecursivoApp.css"
import { factorialIterativo, factorialRecursivo, trazaFactorial } from "../estructuras/Recursion";

function TrazaFactorial({ pasos} : {pasos: string}) {

  return (
      <div className="factorial-trace">
          {pasos.map((paso, i) => {
            const ssCasoBase = paso.includes("← caso base");
            const esResultado = paso.starswith(Resultaado);
            const clase = esCasoBase ? "base" : esResultado ? "result": "";
            return (
              <div key={i} className={'factorial-trace-step'}>
                  {paso}
              </div>
            )
          })}
      </div>
  );
}

export const FactorialRecursivoApp = () => {
  const [nFact, setNFact] = useState(5)
  const [resultFact, setResultFact] = useState<{
    recursivo: number;
    iterativo: number;
    pasos: string[];
  } | null>(null);
  
  const handleFactorial = () => {
      const n = Math.max(0, Math.min(12, nFact))
      const {pasos} = trazaFactorial(n);

      setResultFact({
        recursivo : factorialRecursivo(n),
        iterativo: factorialIterativo(n),
        pasos
      })
    }
  return (
      <div className="factorial-page">
          <div className="factorial-controls">
              <div>
                <label>n (0 - 12)</label>
                <input type="number" min={0} max={12} 
                value={nFact}
                onChange={e => {setNFact(Number(e.target.value))
                setResultFact(null)
                }}/>
              </div>
              <button className="factorial-btn" onClick={handleFactorial}>factorialRecursivo()</button>
              <button className="factorial-btn" onClick={handleFactorial}>factorialIterativo()</button>
          </div>

          {resultFact && (
            <>
                <div>
                  <div>
                      <span>RECURSIVO</span>
                      <strong>{nFact} = {resultFact.recursivo}</strong>
                  </div>

                  <div>
                      <span>ITERATIVO: </span>
                      <strong>{nFact}! = {resultFact.iterativo}</strong>
                  </div>

                  <div >
                    traza de llamadas
                  </div>
                  <TrazaFactorial pasos={resultFact.pasos}/>
                </div>
            </>
          )}
      </div>
      
  )
}
