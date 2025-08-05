import { useState } from 'react';

function TextoDinamico() {
  const [texto, setTexto] = useState('');
  const [exibir, setExibir] = useState('');

  return (
    <div>
      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <button onClick={() => setExibir(texto)}>Exibir</button>
      <h1>{exibir}</h1>
    </div>
  );
}

export default TextoDinamico;
