import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

import {
  FaBars,
  FaBuilding,
  FaCartPlus,
  FaUsers,
  FaTruck,
  FaTag,
  FaBox,
  FaCompass,
  FaLocationDot
} from "react-icons/fa6";

import logo from '../../../assets/logo404.png';
import perfil from '../../../assets/perfil.png';

import './sidebar.css';

import { useAuth } from '../../../context/AuthContext';
import UserProfileModal from '../../../modules/user/components/UserProfileModal.jsx';

const Sidebar = () => {

  const { user } = useAuth();

  const [collapsed, setCollapsed] = useState(
    () => typeof window !== 'undefined' && window.innerWidth <= 900
  );

  const [showProfile, setShowProfile] = useState(false);

  const linkClass = ({ isActive }) => `nav-item ${isActive ? "active" : ""}`;

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>

      {/* HEADER */}
      <div className="sidebar-header">
        <img src={logo} alt="Logo" className="logo-icon" />
        {!collapsed && <small>{user?.nombre || user?.usuario}</small>}
      </div>

      {/* BOTON COLAPSAR */}
      <div className="sidebar-toggle-container">
        <button
          className="sidebar-toggle"
          onClick={() => setCollapsed(v => !v)}
          title={collapsed ? "Expandir menú" : "Contraer menú"}
        >
          <FaBars />
        </button>
      </div>

      <nav className="sidebar-nav">

        {/* VENTAS */}
        {!collapsed && <div className="nav-separator">Ventas</div>}

        <NavLink to="/ordenes" title="Órdenes" className={linkClass}>
          <FaCartPlus className="nav-icon" />
          {!collapsed && <span className="nav-text">Órdenes</span>}
        </NavLink>

        <NavLink to="/detalles-ordenes" title="Detalles de Orden" className={linkClass}>
          <FaTag className="nav-icon" />
          {!collapsed && <span className="nav-text">Detalles Orden</span>}
        </NavLink>

        {/* INVENTARIO */}
        {!collapsed && <div className="nav-separator">Inventario</div>}

        <NavLink to="/productos-northwind" title="Productos" className={linkClass}>
          <FaBox className="nav-icon" />
          {!collapsed && <span className="nav-text">Productos</span>}
        </NavLink>

        <NavLink to="/categorias" title="Categorías" className={linkClass}>
          <FaTag className="nav-icon" />
          {!collapsed && <span className="nav-text">Categorías</span>}
        </NavLink>

        <NavLink to="/proveedores-northwind" title="Proveedores" className={linkClass}>
          <FaTruck className="nav-icon" />
          {!collapsed && <span className="nav-text">Proveedores</span>}
        </NavLink>

        {/* PERSONAS */}
        {!collapsed && <div className="nav-separator">Personas</div>}

        <NavLink to="/clientes" title="Clientes" className={linkClass}>
          <FaBuilding className="nav-icon" />
          {!collapsed && <span className="nav-text">Clientes</span>}
        </NavLink>

        <NavLink to="/empleados" title="Empleados" className={linkClass}>
          <FaUsers className="nav-icon" />
          {!collapsed && <span className="nav-text">Empleados</span>}
        </NavLink>

        {/* LOGISTICA */}
        {!collapsed && <div className="nav-separator">Logística</div>}

        <NavLink to="/transportistas" title="Transportistas" className={linkClass}>
          <FaTruck className="nav-icon" />
          {!collapsed && <span className="nav-text">Transportistas</span>}
        </NavLink>

        {/* UBICACION */}
        {!collapsed && <div className="nav-separator">Ubicación</div>}

        <NavLink to="/territorios" title="Territorios" className={linkClass}>
          <FaCompass className="nav-icon" />
          {!collapsed && <span className="nav-text">Territorios</span>}
        </NavLink>

        <NavLink to="/regiones" title="Regiones" className={linkClass}>
          <FaLocationDot className="nav-icon" />
          {!collapsed && <span className="nav-text">Regiones</span>}
        </NavLink>

        {/* RELACIONES */}
        {!collapsed && <div className="nav-separator">Relaciones</div>}

        <NavLink to="/demografias-clientes" title="Demografías" className={linkClass}>
          <FaTag className="nav-icon" />
          {!collapsed && <span className="nav-text">Demografías</span>}
        </NavLink>

        <NavLink to="/cliente-demografias" title="Cliente Demografía" className={linkClass}>
          <FaTag className="nav-icon" />
          {!collapsed && <span className="nav-text">Cliente-Demog.</span>}
        </NavLink>

        <NavLink to="/empleado-territorios" title="Empleado Territorio" className={linkClass}>
          <FaTag className="nav-icon" />
          {!collapsed && <span className="nav-text">Empleado-Terr.</span>}
        </NavLink>

      </nav>

      {/* PERFIL */}
      <div className="sidebar-profile" onClick={() => setShowProfile(true)}>

        <img
          src={user?.foto || perfil}
          alt="Perfil"
          className="profile-avatar"
        />

        {!collapsed && (
          <div className="profile-info">
            <span className="profile-name">
              {user?.nombre || user?.usuario}
            </span>
            <small className="profile-link">Ver perfil</small>
          </div>
        )}

      </div>

      <UserProfileModal
        isOpen={showProfile}
        onClose={() => setShowProfile(false)}
      />

    </aside>
  );
};

export default Sidebar;