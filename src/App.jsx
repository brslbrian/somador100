import { useState } from "react";

export function App() {
  const [numero, setNumero] = useState(0);
  const [mostrarParagrafo, setMostrarParagrafo] = useState(true); // novo estado booleano

  function diminuir() {
    setNumero(numero - 100);
  }

  function aumentar() {
    setNumero(numero + 100);
  }

  function alternarParagrafo() {
    setMostrarParagrafo(!mostrarParagrafo);
  }

  return (
    <div>
      <h1>Número: {numero}</h1>
      
      <div>
        <button onClick={diminuir}>Diminuir</button>
        <button onClick={aumentar}>Aumentar</button>
      </div>

      <div style={{ marginTop: '20px' }}>
        <button onClick={alternarParagrafo}>
          {mostrarParagrafo ? 'Esconder' : 'Mostrar'}
        </button>

        {mostrarParagrafo ? (
          <p>Oie</p>
        ) : null}
      </div>
    </div>
  );
}
