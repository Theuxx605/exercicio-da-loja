import React from 'react';
import Carrinho from './Carrinho';
import ListaDesejos from './ListaDesejos';
import HistoricoCompras from './HistoricoCompras';

const PaginaLoja = () => {
  const carrinho = [
    { nome: 'Camisa', preco: 49.9 },
    { nome: 'Calça', preco: 89.9 },
  ];

  const desejos = ['Tênis', 'Relógio', 'Mochila'];

  const historico = [
    { nome: 'Boné', preco: 29.9, data: '10/10/2025' },
    { nome: 'Óculos', preco: 99.9, data: '15/10/2025' },
  ];

  return (
    <div>
      <h1>Minha Loja</h1>
      <Carrinho produtos={carrinho} />
      <ListaDesejos desejos={desejos} />
      <HistoricoCompras historico={historico} />
    </div>
  );
};

export default PaginaLoja