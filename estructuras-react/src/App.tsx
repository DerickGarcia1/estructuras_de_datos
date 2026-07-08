function App() {
  const numeros = [10, 20, 30, 40, 50];

  return (
    <>
      <ul>
        {numeros.map((numero, i) => (
          <li key={i}>{numero}</li>
        ))}
      </ul>

        
    </>
  );
}

export default App;