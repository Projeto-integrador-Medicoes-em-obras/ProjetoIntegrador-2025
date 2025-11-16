<<<<<<< HEAD
import { useEffect, useState } from "react";
import api from "../api";
import "../styles/dashboard.css";

export default function Dashboard() {
  const [clientes, setClientes] = useState([]);
  const [medicoes, setMedicoes] = useState([]);

  useEffect(() => {
    async function carregar() {
      try {
        const [c, m] = await Promise.all([
          api.get("/clientes"),
          api.get("/medicoes"),
        ]);
        setClientes(c.data || []);
        setMedicoes(m.data || []);
      } catch (err) {
        console.error("Erro ao carregar dashboard:", err);
      }
    }
    carregar();
  }, []);

  const totalClientes = clientes.length;
  const totalMedicoes = medicoes.length;
  const pendentes = medicoes.filter((m) => m.status === "pendente").length;
  const concluidas = medicoes.filter((m) => m.status === "concluido").length;

  const recentes = [...medicoes]
    .sort(
      (a, b) =>
        new Date(b.dataAgendada || b.createdAt) -
        new Date(a.dataAgendada || a.createdAt)
    )
    .slice(0, 3);

  return (
    <div className="dash-container">
      <h2 className="dash-title">Início</h2>
      <p className="dash-subtitle">
        Gerencie suas medições de canteiro de obras com eficiência e precisão.
      </p>

      {/* cards principais */}
      <div className="dash-cards">
        <div className="dash-card primary">
          <div>
            <span className="dash-card-label">Clientes</span>
            <div className="dash-card-number">{totalClientes}</div>
            <span className="dash-card-foot">
              Aumentou desde o último mês
            </span>
          </div>
        </div>

        <div className="dash-card">
          <span className="dash-card-label">Medições Pendentes</span>
          <div className="dash-card-number">{pendentes}</div>
          <span className="dash-card-foot">Em andamento</span>
        </div>

        <div className="dash-card">
          <span className="dash-card-label">Medições Concluídas</span>
          <div className="dash-card-number">{concluidas}</div>
          <span className="dash-card-foot">Últimos 30 dias</span>
        </div>

        <div className="dash-card">
          <span className="dash-card-label">Total de Medições</span>
          <div className="dash-card-number">{totalMedicoes}</div>
          <span className="dash-card-foot">Registradas no sistema</span>
        </div>
      </div>

      <div className="dash-grid">
        {/* Atalhos rápidos */}
        <section className="dash-panel">
          <div className="dash-panel-header">
            <h3>Atalhos Rápidos</h3>
          </div>

          <div className="shortcut-list">
            <button
              className="shortcut-item primary"
              onClick={() => (window.location.href = "/medicoes")}
            >
              <div className="shortcut-icon">＋</div>
              <div>
                <div className="shortcut-title">Nova Medição</div>
                <div className="shortcut-text">
                  Cadastrar uma nova visita ao cliente
                </div>
              </div>
            </button>

            <button
              className="shortcut-item"
              onClick={() => (window.location.href = "/clientes")}
            >
              <div className="shortcut-icon">👤</div>
              <div>
                <div className="shortcut-title">Cadastrar Cliente</div>
                <div className="shortcut-text">
                  Adicionar novas empresas ou pessoas
                </div>
              </div>
            </button>

            <button
              className="shortcut-item"
              onClick={() => (window.location.href = "/enderecos")}
            >
              <div className="shortcut-icon">📍</div>
              <div>
                <div className="shortcut-title">Gerenciar Endereços</div>
                <div className="shortcut-text">
                  Visualizar e atualizar locais de medição
                </div>
              </div>
            </button>
          </div>
        </section>

        {/* Medições recentes */}
        <section className="dash-panel">
          <div className="dash-panel-header">
            <h3>Medições Recentes</h3>
          </div>

          <div className="recent-list">
            {recentes.length === 0 && (
              <p className="empty-text">Nenhuma medição cadastrada ainda.</p>
            )}
            {recentes.map((m) => (
              <div key={m.id} className="recent-item">
                <div>
                  <div className="recent-title">
                    {m.descricao || "Medição sem descrição"}
                  </div>
                  <div className="recent-sub">
                    Cliente: {m.cliente?.nome || "-"}
                  </div>
                </div>
                <div className="recent-right">
                  <span
                    className={
                      "badge " +
                      (m.status === "concluido"
                        ? "success"
                        : m.status === "pendente"
                        ? "warning"
                        : "")
                    }
                  >
                    {m.status}
                  </span>
                  <div className="recent-date">
                    {m.dataAgendada
                      ? new Date(m.dataAgendada).toLocaleDateString("pt-BR")
                      : "-"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
=======
import { Link } from 'react-router-dom'

export default function Dashboard() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Dashboard</h1>
      <Link to="/clientes"><button>Gerenciar Clientes</button></Link>
      <Link to="/enderecos"><button>Gerenciar Endereços</button></Link>
      <Link to="/medicoes"><button>Gerenciar Medições</button></Link>
    </div>
  )
}
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
