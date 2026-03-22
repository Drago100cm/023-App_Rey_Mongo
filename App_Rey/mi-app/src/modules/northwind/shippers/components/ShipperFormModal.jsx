import React, { useState, useEffect } from 'react';
import Modal from '../../../product/components/Modal';
import shippersService from '../service/shippersService';
import './shippersStyle.css';

const ShipperFormModal = ({ open, shipper, onClose, onSaved }) => {
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (shipper) {
      setCompanyName(shipper.CompanyName || '');
      setPhone(shipper.Phone || '');
    } else {
      setCompanyName('');
      setPhone('');
    }
  }, [shipper, open]);

  const handleSubmit = async () => {
    setSaving(true);
    try {
      if (shipper) {
        await shippersService.update(shipper._id, {
          CompanyName: companyName,
          Phone: phone
        });
      } else {
        await shippersService.create({
          CompanyName: companyName,
          Phone: phone
        });
      }

      onSaved();
      onClose();

    } catch (err) {
      console.error('Error guardando transportista', err);
      setError(err.response?.data?.message || err.message || 'Error al guardar');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      title={shipper ? 'Editar Transportista' : 'Nuevo Transportista'}
      onClose={onClose}
      showCancel={true}
      confirmText={saving ? 'Guardando...' : shipper ? 'Actualizar' : 'Guardar'}
      onConfirm={handleSubmit}
    >

      {error && <div className="error-message">{error}</div>}

      <form className="form-grid">

        <div className="form-group">
          <label>Empresa</label>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Teléfono</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

      </form>

    </Modal>
  );
};

export default ShipperFormModal;