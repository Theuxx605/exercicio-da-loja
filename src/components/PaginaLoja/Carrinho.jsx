import React from 'react';

const Carrinho = ({ produtos }) => {
  return (
    <div>
      <h2>Carrinho</h2>
      <ul>
        {produtos.map((produto, index) => (
          <li key={index}>
            {produto.nome} - R$ {produto.preco.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Carrinho;