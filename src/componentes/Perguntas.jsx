function Pergunta({ enunciado, alternativas, correta, onResposta }) {
    const handleClick = (index) => {
      const acertou = index === correta;
      onResposta(acertou);
    };
  
    return (
      <div>
        <h3>{enunciado}</h3>
        {alternativas.map((alt, index) => (
          <button key={index} onClick={() => handleClick(index)}>
            {alt}
          </button>
        ))}
      </div>
    );
  }
  
  export default Pergunta;
  