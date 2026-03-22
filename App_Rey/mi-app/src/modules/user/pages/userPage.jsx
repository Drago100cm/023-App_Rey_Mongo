import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";
import UserFormModal from "../components/UserFormModal.jsx";
import UserDeleteModal from "../components/UserDeleteModal.jsx";
import Can from "../../../components/can";
import { useSearch } from '../../product/hooks/useSearch'
import "./page.css";

export default function UsersPage() {
  const { users, loading, createUser, updateUser, deleteUser } = useUsers();
  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const {
    query,
    filteredItems: usersFiltrados,
    onChange: onSearchChange,
    clear: clearSearch,
  } = useSearch(users || [], (u, q) => {
    const queryLower = q.toLowerCase();
    return (
      String(u.id ?? u._id).toLowerCase().includes(queryLower) ||
      String(u.name).toLowerCase().includes(queryLower) ||
      String(u.username).toLowerCase().includes(queryLower)
    );
  });

  if (loading) return <p className="loading">Cargando usuarios...</p>;

  return (
    <div className="users-page">

      <div className="header">
        <h1>👥 Usuarios</h1>

        <Can permiso="USER_CREATE">
          <button className="btn-primary" onClick={() => setShowForm(true)}>
            + Nuevo usuario
          </button>
        </Can>
      </div>

      {/* Buscador */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Buscar por id, nombre o usuario..."
          value={query}
          onChange={onSearchChange}
        />
        {query && <button onClick={clearSearch}>✖</button>}
      </div>

      {/* Tabla */}
      <div className="table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Usuario</th>
              <th>Correo</th>
            </tr>
          </thead>
          <tbody>
            {(usersFiltrados || []).map((u) => (
              <tr key={u.id ?? u._id}>
                <td>{u.id ?? u._id}</td>

                <td 
                  className="user-link"
                  onClick={() => navigate(`/usuario/${u.id ?? u._id}`)}
                >
                  {u.name}
                </td>

                <td>{u.username}</td>
                <td>{u.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL CREAR/EDITAR */}
      {showForm && (
        <UserFormModal
          isOpen={showForm}
          user={selectedUser}
          onClose={() => setShowForm(false)}
          onSubmit={(data) => {
            if (selectedUser) {
              updateUser(selectedUser.id ?? selectedUser._id, data);
            } else {
              createUser(data);
            }
            setShowForm(false);
          }}
        />
      )}

      {/* MODAL ELIMINAR */}
      {showDelete && (
        <UserDeleteModal
          user={selectedUser}
          onClose={() => setShowDelete(false)}
          onConfirm={() => {
            deleteUser(selectedUser.id ?? selectedUser._id);
            setShowDelete(false);
          }}
        />
      )}

    </div>
  );
}