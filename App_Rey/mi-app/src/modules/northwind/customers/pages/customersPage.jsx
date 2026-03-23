import React, { useState, useEffect } from 'react';
import customersService from '../service/customersService';
import CustomerFormModal from '../components/CustomerFormModal';
import Modal from '../../../product/components/Modal';
import './customersStyle.css';

const CustomersPage = () => {

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState(null);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {

      setLoading(true);

      const data = await customersService.getAll();

      setCustomers(data);

      setError(null);

    } catch (err) {

      setError('Error al cargar los clientes');
      console.error(err);

    } finally {

      setLoading(false);

    }
  };

  const handleCreate = () => {

    setSelectedCustomer(null);
    setShowForm(true);

  };

  const handleEdit = (customer) => {

    setSelectedCustomer(customer);
    setShowForm(true);

  };

  const handleDelete = (customer) => {

    setCustomerToDelete(customer);
    setShowDeleteModal(true);

  };

  const confirmDelete = async () => {

    if (!customerToDelete) return;

    try {

      await customersService.delete(customerToDelete._id);

      loadCustomers();

      setShowDeleteModal(false);
      setCustomerToDelete(null);

    } catch (err) {

      const errorMsg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        'Error al eliminar el cliente';

      setError(errorMsg);

      console.error('Error detallado:', err.response?.data || err);

    }

  };

  const handleSaved = () => {

    loadCustomers();

  };

  const filteredCustomers = customers.filter(customer =>

    customer.CompanyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.ContactName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.ContactTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.City?.toLowerCase().includes(searchTerm.toLowerCase())

  );

  return (

    <div className="customers-page">

      <div className="customers-header">

        <h1>Clientes - Northwind</h1>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>

          <input
            type="text"
            placeholder="Buscar clientes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />

          <button
            className="btn primary"
            onClick={handleCreate}
          >
            Nuevo Cliente
          </button>

        </div>

      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (

        <div className="loading">
          Cargando clientes...
        </div>

      ) : (

        <div className="customers-table">

          <table>

            <thead>

              <tr>

                <th>Id</th>
                <th>Empresa</th>
                <th>Contacto</th>
                <th>Título</th>
                <th>Ciudad</th>
                <th>País</th>
                <th>Acciones</th>

              </tr>

            </thead>

            <tbody>

              {filteredCustomers.map(customer => (

                <tr key={customer.CustomerID}>

                  <td>{customer.CustomerID}</td>
                  <td>{customer.CompanyName}</td>
                  <td>{customer.ContactName}</td>
                  <td>{customer.ContactTitle}</td>
                  <td>{customer.City}</td>
                  <td>{customer.Country}</td>

                  <td>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>

                      <button
                        className="btn secondary"
                        onClick={() => handleEdit(customer)}
                      >
                        Editar
                      </button>

                      <button
                        className="btn danger"
                        onClick={() => handleDelete(customer)}
                      >
                        Eliminar
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          {filteredCustomers.length === 0 && (

            <div className="no-data">
              No se encontraron clientes
            </div>

          )}

        </div>

      )}

      <CustomerFormModal
        open={showForm}
        customer={selectedCustomer}
        onClose={() => setShowForm(false)}
        onSaved={handleSaved}
      />

      <Modal
        open={showDeleteModal}
        title="Confirmar Eliminación"
        onClose={() => setShowDeleteModal(false)}
        showCancel={true}
        confirmText="Eliminar"
        onConfirm={confirmDelete}
      >

        <p>
          ¿Estás seguro de que quieres eliminar al cliente "
          {customerToDelete?.CompanyName}"?
        </p>

        <p>
          Esta acción no se puede deshacer.
        </p>

      </Modal>

    </div>

  );

};

export default CustomersPage;