'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../lib/api';

export function useRegistro() {
  const router = useRouter();

  const [nome, setnome] = useState('');
  const [usuario, setusuario] = useState('');
  const [senha, setsenha] = useState('');
  const [confirmarSenha, setconfirmarSenha] = useState('');

  function cadastrar(evento: React.FormEvent) {
    evento.preventDefault();

    if (senha !== confirmarSenha) {
      alert('Erro: As senhas não coincidem!');
      return;
    }

    const dadosCadastro = {
      nome: nome,
      usuario: usuario,
      senha: senha
    };

    api.post('/users/', dadosCadastro)
      .then(() => {
        alert('Cadastro realizado com sucesso!');

        
        router.push('/');
      })
     .catch((erro) => {
  console.log(erro);
  alert('Erro ao cadastrar usuário!');
});
  }

  return {
    nome, setnome,
    usuario, setusuario,
    senha, setsenha,
    confirmarSenha, setconfirmarSenha,
    cadastrar
  };
}