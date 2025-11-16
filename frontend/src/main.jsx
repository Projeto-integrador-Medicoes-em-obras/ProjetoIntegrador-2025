<<<<<<< HEAD
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./styles/global.css";

import Login from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import Dashboard from "./pages/dashboard.jsx";
import Clientes from "./pages/clientes.jsx";
import ClienteNovo from "./pages/clienteNovo.jsx";
import ClienteEditar from "./pages/clienteEditar.jsx";
import Enderecos from "./pages/enderecos.jsx";
import Medicoes from "./pages/medicoes.jsx";

import ProtectedRoutes from "./componentes/ProtectedRoutes.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>

        {/* ROTAS PÚBLICAS */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ROTAS PROTEGIDAS */}
        <Route element={<ProtectedRoutes />}>
          <Route path="/dashboard" element={<Dashboard />} />

          {/* CLIENTES */}
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/clientes/novo" element={<ClienteNovo />} />
          <Route path="/clientes/editar/:id" element={<ClienteEditar />} />

          {/* OUTRAS */}
          <Route path="/enderecos" element={<Enderecos />} />
          <Route path="/medicoes" element={<Medicoes />} />

        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
=======
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Login from './pages/login.jsx'
import Dashboard from './pages/dashboard.jsx'
import Clientes from './pages/clientes.jsx'
import Enderecos from './pages/enderecos.jsx'
import Medicoes from './pages/medicoes.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/clientes" element={<Clientes />} />
      <Route path="/enderecos" element={<Enderecos />} />
      <Route path="/medicoes" element={<Medicoes />} />
    </Routes>
  </BrowserRouter>
)

>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
