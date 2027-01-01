import { faCloudUploadAlt } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react';
import API_BASE_URL from '../../config/api';
import './AddService.css';

const AddService = () => {
  const [file, setFile] = useState(null);
  const [info, setInfo] = useState({ name: '', description: '' });
  const [statusMsg, setStatusMsg] = useState('');

  const handleFileChange = (e) => {
    const newFile = e.target.files[0];
    setFile(newFile || null);
  };

  const handleChange = (e) => {
    setInfo({ ...info, [e.target.name]: e.target.value });
  };

  const handleAddService = (e) => {
    e.preventDefault();
    if (!file) {
      setStatusMsg('Please select an icon image first.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('name', info.name);
    formData.append('description', info.description);

    fetch(`${API_BASE_URL}/addService`, {
      method: 'POST',
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          setStatusMsg('Service added successfully.');
          setInfo({ name: '', description: '' });
          setFile(null);
        }
      })
      .catch(() => {
        setStatusMsg('Failed to add service.');
      });
  };

  return (
    <div>
      <form onSubmit={handleAddService}>
        <div className="add-service-area">
          <div className="row">
            <div className="col-md-6 form-group">
              <label htmlFor="service-title" className="font-weight-bold">
                Service Title
              </label>
              <input
                id="service-title"
                name="name"
                value={info.name}
                onChange={handleChange}
                type="text"
                required
                className="form-control"
                placeholder="Enter title"
              />
            </div>
            <div className="col-md-6 form-group">
              <span className="font-weight-bold d-block mb-2">Icon</span>
              <label className="icon-upload mb-0">
                <input onChange={handleFileChange} type="file" accept="image/*" />
                <FontAwesomeIcon icon={faCloudUploadAlt} />{' '}
                {file ? file.name : 'Upload image'}
              </label>
            </div>
          </div>
          <div className="form-group col-md-6 px-0">
            <label htmlFor="service-description" className="font-weight-bold">
              Description
            </label>
            <textarea
              id="service-description"
              name="description"
              value={info.description}
              onChange={handleChange}
              required
              className="form-control"
              cols="30"
              rows="5"
              placeholder="Enter Description"
            />
          </div>
          {statusMsg && (
            <p className="mt-2 mb-0 font-weight-bold text-success" role="status">
              {statusMsg}
            </p>
          )}
        </div>
        <button type="submit" className="btn btn-success d-block mt-3 px-4 ml-auto">
          Submit
        </button>
      </form>
    </div>
  );
};

export default AddService;
