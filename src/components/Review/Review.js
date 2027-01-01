import React, { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { userContext } from '../../App';
import API_BASE_URL from '../../config/api';

const Review = () => {
  const { user } = useContext(userContext);
  const [userLogin] = user;
  const { register, handleSubmit, reset } = useForm();
  const [statusMsg, setStatusMsg] = useState('');

  const onSubmit = (data) => {
    const reviewData = { img: userLogin.photo, ...data };
    fetch(`${API_BASE_URL}/addReview`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reviewData),
    })
      .then((res) => res.json())
      .then((info) => {
        if (info) {
          setStatusMsg('Thank you for your kind review!');
          reset();
        }
      })
      .catch(() => {
        setStatusMsg('Could not submit review right now.');
      });
  };

  return (
    <div className="order-form-area">
      <form onSubmit={handleSubmit(onSubmit)} className="dashboard-form">
        <label htmlFor="review-name" className="sr-only">
          Your name
        </label>
        <input
          id="review-name"
          name="name"
          type="text"
          className="form-control mb-3"
          defaultValue={userLogin.name || ''}
          required
          placeholder="Your name"
          ref={register}
        />

        <label htmlFor="review-title" className="sr-only">
          Company's name, Designation
        </label>
        <input
          id="review-title"
          name="title"
          type="text"
          className="form-control mb-3"
          required
          placeholder="Company's name, Designation"
          ref={register}
        />

        <label htmlFor="review-description" className="sr-only">
          Description
        </label>
        <textarea
          id="review-description"
          name="description"
          className="form-control mb-3"
          cols="30"
          rows="4"
          required
          placeholder="Description"
          ref={register}
        />

        <button type="submit" className="btn-brand" style={{ width: '170px' }}>
          Submit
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

export default Review;
