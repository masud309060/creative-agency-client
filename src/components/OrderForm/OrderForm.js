import React, { useContext, useState } from 'react';
import './OrderForm.css';
import { userContext } from '../../App';
import { useForm } from 'react-hook-form';
import { faCloudUploadAlt } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import API_BASE_URL from '../../config/api';

const OrderForm = () => {
  const { register, handleSubmit, reset } = useForm();
  const { service, user } = useContext(userContext);
  const [selectedService] = service;
  const [userLogin] = user;
  const [file, setFile] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');

  const onSubmit = (data) => {
    const formData = new FormData();
    if (file) {
      formData.append('file', file);
    }
    formData.append('name', data.name);
    formData.append('email', data.email);
    formData.append('message', data.message);
    formData.append('price', data.price);
    formData.append('serviceName', data.serviceName || selectedService?.name || '');
    formData.append('serviceDescription', selectedService?.description || '');
    formData.append(
      'serviceImg',
      selectedService?.image?.img || selectedService?.img || ''
    );
    formData.append('serviceId', selectedService?._id || '');

    fetch(`${API_BASE_URL}/addOrder`, {
      method: 'POST',
      body: formData,
    })
      .then((res) => res.json())
      .then((info) => {
        if (info) {
          setStatusMsg('Your order was placed successfully.');
          reset();
          setFile(null);
        } else {
          setStatusMsg('Could not place order. Please try again.');
        }
      })
      .catch(() => {
        setStatusMsg('Network error while placing order.');
      });
  };

  const handleFileChange = (e) => {
    const newFile = e.target.files[0];
    setFile(newFile || null);
  };

  return (
    <div className="order-form-area">
      <form onSubmit={handleSubmit(onSubmit)} className="dashboard-form">
        <label htmlFor="order-name" className="sr-only">
          Your name or company name
        </label>
        <input
          id="order-name"
          name="name"
          type="text"
          autoComplete="name"
          defaultValue={userLogin.name || ''}
          className="form-control mb-3"
          required
          placeholder="Your name / company's name"
          ref={register}
        />

        <label htmlFor="order-email" className="sr-only">
          Your email address
        </label>
        <input
          id="order-email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={userLogin.email || ''}
          className="form-control mb-3"
          required
          placeholder="Your email address"
          ref={register}
        />

        <label htmlFor="order-service" className="sr-only">
          Service name
        </label>
        <input
          id="order-service"
          name="serviceName"
          type="text"
          defaultValue={selectedService?.name || ''}
          className="form-control mb-3"
          required
          placeholder="Graphic Design"
          ref={register}
        />

        <label htmlFor="order-message" className="sr-only">
          Project details
        </label>
        <textarea
          id="order-message"
          name="message"
          className="form-control mb-3"
          cols="30"
          rows="4"
          placeholder="Project Details"
          ref={register}
        />

        <div className="d-flex flex-wrap align-items-center mb-3" style={{ gap: '16px' }}>
          <div style={{ flex: '1 1 180px' }}>
            <label htmlFor="order-price" className="sr-only">
              Price
            </label>
            <input
              id="order-price"
              name="price"
              type="text"
              className="form-control"
              required
              placeholder="Price"
              ref={register}
            />
          </div>
          <label className="file-upload mb-0">
            <input onChange={handleFileChange} type="file" />
            <FontAwesomeIcon icon={faCloudUploadAlt} />{' '}
            {file ? file.name : 'Upload project file'}
          </label>
        </div>

        <button type="submit" className="btn-brand">
          Send
        </button>

        {statusMsg && (
          <p className="mt-3 font-weight-bold text-success" role="status">
            {statusMsg}
          </p>
        )}
      </form>
    </div>
  );
};

export default OrderForm;
