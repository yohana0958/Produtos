'use client';

import Link from 'next/link';
import './navbar.css';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const router = useRouter();
  const [nome, setNome] = useState("");

  useEffect(() => {
    const usuario = Cookies.get("usuario");

    if (usuario) {
      setNome(usuario);
    } else {
      router.push("/");
    }
  }, [router]);

  function logout() {
    Cookies.remove("logged");
    Cookies.remove("usuario");
    router.push("/");
  }

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h2>Sistema Login</h2>
        <p>Olá, {nome}</p>
      </div>

      <div className="navbar-links">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/dashboard/produtos">Produto</Link>

        <button onClick={logout} className="logout-btn">
          Sair
        </button>
      </div>
    </nav>
  );
}