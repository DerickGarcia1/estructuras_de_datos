import { useCounter } from "./hooks/useCounter"

function App() {

  const edad = useCounter({min: 18, max: 80, initialValue: 18});
  const cantidad = useCounter({min: 1, max: 10, initialValue: 18});

  return (
    <div style={{display: 'flex', gap: '2rem', flexWrap: 'wrap'}}>
      <div>
        <p>Edad</p>
        <button onClick={edad.decrement} disabled={edad.isMin}>-</button>
        <span style={{margin: '0 12px'}}>{edad.count}</span>
        <button onClick={edad.increment} disabled={edad.isMax}>+</button>
        <button onClick={edad.reset} style={{marginLeft: '12px'}}>Reiniciar</button>
      </div>

      <div>
        <p>Cantidad</p>
        <button onClick={cantidad.decrement} disabled={cantidad.isMin}>-</button>
        <span style={{margin: '0 12px'}}>{cantidad.count}</span>
        <button onClick={cantidad.increment} disabled={cantidad.isMax}>+</button>
        <button onClick={cantidad.reset} style={{marginLeft: '12px'}}>Reiniciar</button>
      </div>
    </div>
  )
}

export default App
