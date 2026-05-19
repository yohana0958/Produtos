'use client';

import Link from 'next/link';
import { useRegistro } from '../hooks/useRegistro';
import '../formStyle.css';

export default function Registro() {
  const {
    nome, setnome,
    usuario, setusuario,
    senha, setsenha,
    confirmarSenha, setconfirmarSenha,
    cadastrar
  } = useRegistro();

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Cadastro</h1>

        <form onSubmit={cadastrar}>

          <div className="input-group">
            <input
              type="text"
              placeholder="Digite seu Nome"
              value={nome}
              onChange={(e) => setnome(e.target.value)}
              className="input-field"
              required
            />
          </div>

          <div className="input-group">
            <input
              type="text"
              placeholder="Digite seu Usuário"
              value={usuario}
              onChange={(e) => setusuario(e.target.value)}
              className="input-field"
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Digite sua Senha"
              value={senha}
              onChange={(e) => setsenha(e.target.value)}
              className="input-field"
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Confirme sua Senha"
              value={confirmarSenha}
              onChange={(e) => setconfirmarSenha(e.target.value)}
              className="input-field"
              required
            />
          </div>

          <button type="submit" className="btn-login">
            Cadastrar
          </button>
        </form>

        <div className="footer-link">
          <span>Já possui conta? </span>
          <Link href="/">Entrar</Link>
        </div>
      </div>
    </div>
  );
}