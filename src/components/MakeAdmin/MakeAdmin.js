import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import API_BASE_URL from '../../config/api';

const MakeAdmin = () => {
  const { register, handleSubmit, reset } = useForm();
  const [statusMsg, setStatusMsg] = useState('');

  const onSubmit = (data) => {
    fetch(`${API_BASE_URL}/addAdmin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((info) => {
        if (info) {
          setStatusMsg('New admin added successfully.');
          reset();
        }
      })
      .catch(() => {
        setStatusMsg('Failed to add admin.');
      });
  };

  return (
    <div style={{ backgroundColor: 'white', minHeight: '240px', borderRadius: '15px', padding: '32px' }}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="admin-email" className="font-weight-bold d-block">
          Email
        </label>
        <div className="d-flex flex-wrap align-items-center" style={{ gap: '12px' }}>
          <input
            id="admin-email"
            className="form-control"
            style={{ height: '45px', maxWidth: '420px', flex: '1 1 240px' }}
            name="email"
            type="email"
            required
            placeholder="jon@gmail.com"
            ref={register}
          />
          <button className="btn btn-success px-4 py-2" type="submit">
            Submit
          </button>
        </div>
        {statusMsg && (
          <p className="mt-3 mb-0 font-weight-bold text-success" role="status">
            {statusMsg}
          </p>
        )}
      </form>
    </div>
  );
};

export default MakeAdmin;
