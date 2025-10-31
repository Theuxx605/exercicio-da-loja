import React from 'react';

const HistoricoCompras = ({ historico }) => {
  return (
    <div>
      <h2>Histórico de Compras</h2>
      <ul>
        {historico.map((item, index) => (
          <li key={index}>
            {item.nome} - R$ {item.preco.toFixed(2)} - {item.data}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HistoricoCompras;