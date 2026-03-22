import { useState, useEffect } from 'react';
import customerDemographicsService from '../service/customerDemographicsService.js';
import '../pages/customerDemographicsStyle.css';

export default function CustomerDemographicsPage() {
  const [demographics, setDemographics] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadDemographics();
  }, []);

  const loadDemographics = async () => {
    setLoading(true);
    try {
      const result = await customerDemographicsService.getAll();
      setDemographics(result.data || []);
      setError('');
    } catch (err) {
      setError('Error al cargar los datos');
      console.error(err);
    }
    setLoading(false);
  };

  const filtered = demographics.filter(item =>
    JSON.stringify(item).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Demografía de Clientes</h1>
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
                <th>ID Demogr.</th>
                <th>Descripción</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? (
                filtered.map((item) => (
                  <tr key={item.CustomerTypeID}>
                    <td>{item.CustomerTypeID}</td>
                    <td>{item.CustomerDesc || 'N/A'}</td>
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
