'use client';

import Link from 'next/link';
import { useLogin } from './hooks/useLogin';
import './formStyle.css';

export default function Home() {
  // Puxamos as funções e variáveis do nosso Hook
  const { 
    usuario, setusuario, 
    senha, setsenha, 
    entrar 
  } = useLogin();

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Área de Acesso</h1>
        
        {/* Quando o formulário for submetido, chama a função entrar */}
        <form onSubmit={entrar}>
          
          <div className="input-group">
            <input
              type="text"
              placeholder="Digite seu Usuário"
              value={usuario}
              onChange={(e) => setusuario(e.target.value)} // Atualiza apenas o usuario
              className="input-field"
              required
            />
          </div>
          
          <div className="input-group">
            <input
              type="password"
              placeholder="Digite sua Senha"
              value={senha}
              onChange={(e) => setsenha(e.target.value)} // Atualiza apenas o senha
              className="input-field"
              required
            />
          </div>

          <button type="submit" className="btn-login">
            Entrar no Sistema
          </button>
        </form>

        <div className="footer-link">
          <span>Ainda não tem conta? </span>
          <Link href="/registro">Cadastre-se aqui</Link>
        </div>
      </div>
    </div>
  );
}