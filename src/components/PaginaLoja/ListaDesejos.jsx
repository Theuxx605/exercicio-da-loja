import React from 'react';

const ListaDesejos = ({ desejos }) => {
  return (
    <div>
      <h2>Lista de Desejos</h2>
      <ul>
        {desejos.map((produto, index) => (
          <li key={index}>{produto}</li>
        ))}
      </ul>
    </div>
  );
};

export default ListaDesejos;