import React, { useEffect, useState } from 'react';
import API_BASE_URL from '../../config/api';

const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'C';

const ReviewerAvatar = ({ src, name }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!src || imgFailed) {
    return (
      <div
        aria-hidden="true"
        className="d-flex align-items-center justify-content-center flex-shrink-0"
        style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          backgroundColor: '#111430',
          color: '#FBD062',
          fontWeight: 600,
          fontSize: '16px',
        }}
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      width="50"
      height="50"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className="flex-shrink-0"
      style={{ borderRadius: '50%', objectFit: 'cover' }}
    />
  );
};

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
          <div
            className="card mb-4"
            key={data._id || index}
            style={{ width: '18rem', maxWidth: '100%' }}
          >
            <div className="card-body">
              <div className="d-flex align-items-center">
                <ReviewerAvatar src={data.img} name={data.name} />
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
