import React, { useState } from 'react';
import './Form.css';

const Form = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  return (
    <footer id="contactUs" className="form-container">
      <div className="container">
        <div className="row">
          <div className="col-md-6 mb-5">
            <h2 className="text-dark">
              Let us handle your <br />project, professionally.
            </h2>
            <p className="text-dark mt-3 small">
              With well written codes, we build amazing apps for <br /> all platforms, mobile and
              web apps in general.
            </p>
          </div>

          <div className="col-md-6">
            <form onSubmit={handleSubmit} className="contact-form">
              <label htmlFor="contact-email" className="sr-only">
                Your email address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="form-control mb-3"
                placeholder="Your email address"
              />
              <label htmlFor="contact-name" className="sr-only">
                Your name or company name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className="form-control mb-3"
                placeholder="Your name / company's name"
              />
              <label htmlFor="contact-message" className="sr-only">
                Your message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                className="form-control mb-3"
                cols="30"
                rows="6"
                placeholder="Your message"
              />
              <button type="submit" className="btn-brand contact-submit-btn">
                Send
              </button>
              {submitted && (
                <p className="mt-3 text-dark font-weight-bold" role="status">
                  Thank you for your message! We will get back to you soon.
                </p>
              )}
            </form>
          </div>
        </div>
        <p className="text-center mt-5 mb-2">
          Copyright &copy; {new Date().getFullYear()} Creative Agency. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Form;
