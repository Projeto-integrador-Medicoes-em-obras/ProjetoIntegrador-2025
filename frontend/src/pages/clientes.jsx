import { useEffect, useState } from "react";
import api from "../api";
import "../styles/clientes.css";

export default function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);

  async function carregarClientes() {
    try {
      const res = await api.get("/clientes");
      setClientes(res.data);
    } catch (err) {
      alert("Erro ao listar clientes");
    }
    setLoading(false);
  }

  useEffect(() => {
    carregarClientes();
  }, []);

  return (
    <div className="page-container">
      <h1>Clientes</h1>

      <button
        className="btn-primary"
        onClick={() => (window.location.href = "/clientes/novo")}
      >
        + Novo Cliente
      </button>

      {loading && <p>Carregando...</p>}

      {!loading && clientes.length === 0 && (
        <p>Nenhum cliente cadastrado.</p>
      )}

      <div className="clientes-list">
        {clientes.map((c) => (
          <div key={c.id} className="cliente-card">
            <h3>{c.nome}</h3>
            <p>Telefone: {c.telefone}</p>
            <p>Endereço: {c.enderecos?.[0]?.logradouro}</p>

            <div className="card-buttons">
              <button
                className="btn-edit"
                onClick={() => (window.location.href = `/clientes/editar/${c.id}`)}
              >
                Editar
              </button>

              <button
                className="btn-delete"
                onClick={async () => {
                  if (confirm("Deseja remover este cliente?")) {
                    await api.delete(`/clientes/${c.id}`);
                    carregarClientes();
                  }
                }}
              >
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}