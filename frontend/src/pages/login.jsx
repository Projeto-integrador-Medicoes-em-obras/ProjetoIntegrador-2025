<<<<<<< HEAD
import { useState } from "react";
import "../styles/auth.css";

import file from "../assets/icons/file.png";  
import lock from "../assets/icons/lock.png";  
import key from "../assets/icons/key.jpg";
import logoMedobras from "../assets/icons/logoMedobras.jpeg"    

import api from "../api";

export default function Login() {
  const [cnpj, setCnpj] = useState("");
  const [senha, setSenha] = useState("");
  const [licenca, setLicenca] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const res = await api.post("/empresas/login", {
        cnpj,
        senha,
        licenca,
      });

      localStorage.setItem("token", res.data.token);

      alert("Login realizado!");
      window.location.href = "/dashboard";

    } catch (err) {
      alert("Erro: " + (err.response?.data?.erro || "Falha no login"));
=======
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'

export default function Login() {
  const [isCadastro, setIsCadastro] = useState(false)
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [cnpj, setCnpj] = useState('')
  const [senha, setSenha] = useState('')
  const navigate = useNavigate()

  const handleLogin = async () => {
    try {
      const res = await api.post('/empresas/login', { cnpj, senha })
      localStorage.setItem('token', res.data.token)
      navigate('/dashboard')
    } catch {
      alert('Erro ao fazer login')
    }
  }

  const handleCadastro = async () => {
    try {
      await api.post('/empresas/register', { nome, email, cnpj, senha })
      alert('Empresa cadastrada com sucesso! Agora faça login.')
      setIsCadastro(false)
    } catch {
      alert('Erro ao cadastrar empresa')
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
    }
  }

  return (
<<<<<<< HEAD
    <div className="login-wrapper">
      <div className="login-card">

        <div className="login-header">
          <img src={logoMedobras} alt="logo" className="login-logo" />
          <h1>Entrar</h1>
        </div>

        <form className="login-form" onSubmit={handleLogin}>

          <div className="login-field">
            <img src={file} alt="cnpj" />
            <input
              type="text"
              placeholder="CNPJ"
              value={cnpj}
              onChange={(e) => setCnpj(e.target.value)}
              required
            />
          </div>

          <div className="login-field">
            <img src={lock} alt="senha" />
            <input
              type="password"
              placeholder="Sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>

          <div className="login-field">
            <img src={key} alt="licença" />
            <input
              type="text"
              placeholder="Licença"
              maxLength={4}
              value={licenca}
              onChange={(e) => setLicenca(e.target.value)}
              required
            />
          </div>

          <button className="login-button">Entrar</button>

          <div className="login-footer">
            Não possui uma conta? <a href="/register">Inscrever-se</a>
          </div>

        </form>
      </div>
    </div>
  );
}
=======
    <div style={{ padding: 20 }}>
      <h2>{isCadastro ? 'Cadastro de Empresa' : 'Login da Empresa'}</h2>

      {isCadastro && (
        <>
          <input placeholder="Nome da Empresa" value={nome} onChange={e => setNome(e.target.value)} /><br/>
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /><br/>
        </>
      )}

      <input placeholder="CNPJ" value={cnpj} onChange={e => setCnpj(e.target.value)} /><br/>
      <input type="password" placeholder="Senha" value={senha} onChange={e => setSenha(e.target.value)} /><br/>

      {isCadastro ? (
        <button onClick={handleCadastro}>Cadastrar</button>
      ) : (
        <button onClick={handleLogin}>Entrar</button>
      )}

      <p>
        {isCadastro ? 'Já tem conta?' : 'Não tem conta?'}{' '}
        <button onClick={() => setIsCadastro(!isCadastro)}>
          {isCadastro ? 'Fazer login' : 'Cadastrar'}
        </button>
      </p>
    </div>
  )
}
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
