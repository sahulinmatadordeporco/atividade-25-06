function Produto({ nome, preco }) {
    return <p>{nome} - R$ {preco.toFixed(2)}</p>;
  }
  
  export default Produto;
  