import { useState, useEffect } from 'react';
import customerCustomerDemoService from '../service/customerCustomerDemoService.js';
import '../pages/customerCustomerDemoStyle.css';

export default function CustomerCustomerDemoPage() {
  const [demos, setDemos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadDemos();
  }, []);

  const loadDemos = async () => {
    setLoading(true);
    try {
      const result = await customerCustomerDemoService.getAll();
      setDemos(result.data || []);
      setError('');
    } catch (err) {
      setError('Error al cargar los datos');
      console.error(err);
    }
    setLoading(false);
  };

  const filtered = demos.filter(item =>
    JSON.stringify(item).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Relación Cliente-Demografía</h1>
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
                <th>ID Cliente</th>
                <th>ID Demogr.</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? (
                filtered.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.CustomerID || 'N/A'}</td>
                    <td>{item.CustomerTypeID || 'N/A'}</td>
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
