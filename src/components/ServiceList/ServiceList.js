import React, { useContext, useEffect, useState } from 'react';
import './ServiceList.css';
import { userContext } from '../../App';
import API_BASE_URL from '../../config/api';

const ServiceList = ({ isAdmin }) => {
  const { user } = useContext(userContext);
  const [userLogin] = user;
  const [serviceList, setServiceList] = useState([]);

  useEffect(() => {
    if (!userLogin.email) return;
    fetch(`${API_BASE_URL}/serviceList/${encodeURIComponent(userLogin.email)}`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) {
          setServiceList(data);
        }
      })
      .catch(() => {});
  }, [userLogin.email]);

  const handleStatusChange = (id, status) => {
    fetch(`${API_BASE_URL}/updateOrderStatus/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
      .then((res) => res.json())
      .then((updated) => {
        if (updated) {
          setServiceList((prev) =>
            prev.map((item) => (item._id === id ? { ...item, status } : item))
          );
        }
      })
      .catch(() => {});
  };

  if (isAdmin) {
    return (
      <div className="bg-white p-4" style={{ borderRadius: '20px' }}>
        <div className="table-responsive">
          <table className="table mb-0">
            <thead style={{ backgroundColor: '#F5F6FA' }}>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Email ID</th>
                <th scope="col">Service</th>
                <th scope="col">Project Details</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {serviceList.map((data) => (
                <tr key={data._id}>
                  <td>{data.name}</td>
                  <td>{data.email}</td>
                  <td>{data.serviceName}</td>
                  <td>{data.message}</td>
                  <td>
                    <select
                      aria-label={`Order status for ${data.name}`}
                      className="select-menu"
                      value={data.status || 'pending'}
                      onChange={(e) => handleStatusChange(data._id, e.target.value)}
                    >
                      <option style={{ color: '#FF4545' }} value="pending">
                        Pending
                      </option>
                      <option style={{ color: '#009444' }} value="done">
                        Done
                      </option>
                      <option style={{ color: '#FFBD3E' }} value="ongoing">
                        On going
                      </option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex flex-wrap justify-content-start">
      {serviceList.length === 0 ? (
        <p className="text-muted">You have no orders yet.</p>
      ) : (
        serviceList.map((data) => {
          const imgSrc = data.serviceImg
            ? data.serviceImg.startsWith('http') || data.serviceImg.startsWith('data:')
              ? data.serviceImg
              : `data:image/png;base64,${data.serviceImg}`
            : null;
          return (
            <div
              className="card mb-4 mr-md-4 service-list-card"
              key={data._id}
              style={{ width: '415px', maxWidth: '100%', borderRadius: '20px' }}
            >
              <div className="card-body m-3 border-0">
                <div className="d-flex justify-content-between align-items-center">
                  {imgSrc && <img src={imgSrc} alt={data.serviceName} height="74" />}
                  <span className="status-bar text-capitalize">{data.status || 'pending'}</span>
                </div>
                <h2 className="card-title h5 my-3">{data.serviceName}</h2>
                <p className="card-text">
                  {data.serviceDescription || data.serviceDescripton}
                </p>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default ServiceList;
