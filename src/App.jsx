import Saudacao from './componentes/Saudacao';
import Usuario from './componentes/Usuario';
import Contador from './componentes/Contador';
import TextoDinamico from './componentes/TextoDinamico';
import TituloColorido from './componentes/TituloColorido';
import Produto from './componentes/Produtos';
import Pergunta from './componentes/Perguntas';
import { useState } from 'react';

function App() {
  const produtos = [
    { nome: 'Notebook', preco: 3500 },
    { nome: 'Mouse', preco: 150 },
    { nome: 'Teclado', preco: 200 },
  ];

  const perguntas = [
    {
      enunciado: 'Qual a capital do Brasil?',
      alternativas: ['São Paulo', 'Brasília', 'Rio de Janeiro'],
      correta: 1,
    },
    {
      enunciado: 'Quanto é 2 + 2?',
      alternativas: ['3', '4', '5'],
      correta: 1,
    },
    {
      enunciado: 'Cor primária?',
      alternativas: ['Verde', 'Roxo', 'Vermelho'],
      correta: 2,
    },
  ];

  const [indicePergunta, setIndicePergunta] = useState(0);
  const [pontuacao, setPontuacao] = useState(0);
  const [fim, setFim] = useState(false);

  const handleResposta = (acertou) => {
    if (acertou) setPontuacao(pontuacao + 1);
    const proxima = indicePergunta + 1;
    if (proxima < perguntas.length) {
      setIndicePergunta(proxima);
    } else {
      setFim(true);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Exercício 1</h2>
      <Saudacao nome="Maria" />
      <Saudacao nome="Carlos" />

      <h2>Exercício 2</h2>
      <Usuario nome="Maria" idade={25} cidade="São Paulo" />

      <h2>Exercício 3</h2>
      <Contador />

      <h2>Exercício 4</h2>
      <TextoDinamico />

      <h2>Exercício 5</h2>
      <TituloColorido cor="red" />
      <TituloColorido cor="blue" />

      <h2>Exercício 6</h2>
      {produtos.map((p, i) => (
        <Produto key={i} nome={p.nome} preco={p.preco} />
      ))}

      <h2>Exercício 7</h2>
      {fim ? (
        <h3>✅ Você acertou {pontuacao} de {perguntas.length} perguntas!</h3>
      ) : (
        <Pergunta
          {...perguntas[indicePergunta]}
          onResposta={handleResposta}
        />
      )}
    </div>
  );
}

export default App;
