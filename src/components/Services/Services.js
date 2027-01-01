import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { userContext } from '../../App';
import API_BASE_URL from '../../config/api';
import './Services.css';

const Services = () => {
  const { service } = useContext(userContext);
  const [, setSelectedService] = service;
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/services`);
        if (!res.ok) {
          throw new Error('Failed to load services');
        }
        const data = await res.json();
        if (isMounted) {
          setServices(Array.isArray(data) ? data : []);
          setError('');
        }
      } catch (err) {
        if (isMounted) {
          setError('Services could not be loaded right now.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleOrderService = (serviceItem) => {
    setSelectedService(serviceItem);
    fetch(`${API_BASE_URL}/getService/${serviceItem._id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          setSelectedService(data);
        }
      })
      .catch(() => {});
  };

  return (
    <section id="services" className="py-5">
      <div className="container">
        <h2 className="services-heading">
          Provide awesome <span>Services</span>
        </h2>
        <div className="d-flex flex-wrap justify-content-around">
          {loading ? (
            <p className="text-muted py-4" role="status">
              Loading services...
            </p>
          ) : error ? (
            <p className="text-muted py-4" role="status">
              {error}
            </p>
          ) : services.length === 0 ? (
            <p className="text-muted py-4">No services available yet.</p>
          ) : (
            services.map((data) => (
              <Link
                to="/order"
                onClick={() => handleOrderService(data)}
                key={data._id}
                className="service-card-link"
              >
                <div className="card mb-5 text-center service-card">
                  <div className="card-body">
                    {data.image ? (
                      <img
                        className="img-effect"
                        src={`data:image/png;base64,${data.image.img}`}
                        alt={data.name}
                        height="74"
                      />
                    ) : (
                      <img
                        className="img-effect"
                        src={data.img}
                        alt={data.name}
                        height="74"
                      />
                    )}
                    <h3 className="card-title h5 my-3">{data.name}</h3>
                    <p className="card-text">{data.description}</p>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Services;
