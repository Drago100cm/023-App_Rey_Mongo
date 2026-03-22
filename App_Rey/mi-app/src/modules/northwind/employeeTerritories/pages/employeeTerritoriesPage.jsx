import { useState, useEffect } from 'react';
import employeeTerritoriesService from '../service/employeeTerritoriesService.js';
import '../pages/employeeTerritoriesStyle.css';

export default function EmployeeTerritoriesPage() {
  const [employeeTerritories, setEmployeeTerritories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadEmployeeTerritories();
  }, []);

  const loadEmployeeTerritories = async () => {
    setLoading(true);
    try {
      const result = await employeeTerritoriesService.getAll();
      setEmployeeTerritories(result.data || []);
      setError('');
    } catch (err) {
      setError('Error al cargar los datos');
      console.error(err);
    }
    setLoading(false);
  };

  const filtered = employeeTerritories.filter(item =>
    JSON.stringify(item).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Territorios de Empleados</h1>
        <input
          type="text"
          placeholder="Buscar..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID Empleado</th>
                <th>ID Territorio</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? (
                filtered.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.EmployeeID || 'N/A'}</td>
                    <td>{item.TerritoryID || 'N/A'}</td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="2" style={{ textAlign: 'center' }}>Sin datos</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
