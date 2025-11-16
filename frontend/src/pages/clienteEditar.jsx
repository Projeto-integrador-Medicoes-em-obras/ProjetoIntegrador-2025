import { useState } from "react";
import api from "../api";
import "../styles/clientes.css";

export default function ClienteNovo() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [logradouro, setLogradouro] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [cep, setCep] = useState("");

  async function salvar(e) {
    e.preventDefault();

    try {
      await api.post("/clientes", {
        nome,
        telefone,
        endereco: { logradouro, bairro, cidade, cep }
      });

      alert("Cliente cadastrado!");
      window.location.href = "/clientes";

    } catch (err) {
      alert("Erro ao cadastrar cliente");
    }
  }

  return (
    <div className="page-container">
      <h1>Cadastrar Cliente</h1>

      <form className="cliente-form" onSubmit={salvar}>
        <input placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} required />

        <input placeholder="Telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} required />

        <h3>Endereço</h3>

        <input placeholder="Logradouro" value={logradouro} onChange={(e) => setLogradouro(e.target.value)} required />
        <input placeholder="Bairro" value={bairro} onChange={(e) => setBairro(e.target.value)} required />
        <input placeholder="Cidade" value={cidade} onChange={(e) => setCidade(e.target.value)} required />
        <input placeholder="CEP" value={cep} onChange={(e) => setCep(e.target.value)} required />

        <button className="btn-primary">Salvar</button>
      </form>
    </div>
  );
}