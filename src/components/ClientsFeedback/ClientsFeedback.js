import React, { useEffect, useState } from 'react';
import API_BASE_URL from '../../config/api';

const ClientsFeedback = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    let isMounted = true;
    fetch(`${API_BASE_URL}/reviews`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (isMounted && Array.isArray(data)) {
          setReviews(data);
        }
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="ourTeam" className="container my-5">
      <h2 className="text-center h3" style={{ color: '#171B4E' }}>
        Clients <span style={{ color: '#7AB259' }}>Feedback</span>
      </h2>
      <div className="d-flex flex-wrap justify-content-around my-5">
        {reviews.map((data, index) => (
          <div className="card mb-4" key={data._id || index} style={{ width: '18rem', maxWidth: '100%' }}>
            <div className="card-body">
              <div className="d-flex align-items-center">
                <img
                  src={data.img}
                  alt={data.name}
                  width="50"
                  height="50"
                  style={{ borderRadius: '50%', objectFit: 'cover' }}
                />
                <div className="ml-3">
                  <h3 className="card-title h5 mt-2 mb-1">{data.name}</h3>
                  <p className="mb-0 font-weight-bold small">{data.title}</p>
                </div>
              </div>
              <p className="card-text mt-3">{data.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ClientsFeedback;
