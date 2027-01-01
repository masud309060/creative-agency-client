import React, { useContext } from 'react';
import './Header.css';
import frame from '../../creative-agency-main/images/logos/Frame.png';
import NavBar from '../Navbar/Navbar';
import { userContext } from '../../App';

const Header = () => {
  const { user } = useContext(userContext);
  const [loginUser] = user;

  const stats = [
    { value: '150+', label: 'Projects Delivered' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '5+ Yrs', label: 'Industry Experience' },
  ];

  return (
    <header id="home" className="header-main">
      <NavBar loginUser={loginUser} />
      <div className="container py-4 py-md-5">
        <div className="row d-flex justify-content-center align-items-center">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <span className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              Award-Winning Digital Agency
            </span>
            <h1 className="hero-heading mt-3">
              Let's Grow Your <br />
              Brand To The <span className="hero-highlight">Next Level</span>
            </h1>
            <p className="text-dark my-4 hero-subtitle">
              We craft high-converting websites, mobile apps, and digital brand experiences
              tailored to help ambitious startups and businesses scale with confidence.
            </p>
            <div className="d-flex flex-wrap align-items-center" style={{ gap: '14px' }}>
              <a
                href="#contactUs"
                className="btn-brand hero-primary-cta d-inline-flex align-items-center justify-content-center"
                style={{ textDecoration: 'none' }}
              >
                Hire Us
              </a>
              <a
                href="#ourPortfolio"
                className="btn-brand-outline d-inline-flex align-items-center justify-content-center"
                style={{ textDecoration: 'none' }}
              >
                View Our Work
              </a>
            </div>
            <div className="hero-stats d-flex flex-wrap mt-4 pt-3">
              {stats.map((item) => (
                <div key={item.label} className="hero-stat-item mr-4 mb-2">
                  <strong className="d-block">{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6">
            <div className="header-img-wrap">
              <div className="header-img-glow" aria-hidden="true" />
              <img
                src={frame}
                alt="Creative agency team collaboration illustration"
                className="header-hero-img"
              />
              <div className="hero-floating-card d-none d-md-flex align-items-center">
                <span className="hero-floating-star" aria-hidden="true">&#9733;</span>
                <div>
                  <strong className="d-block">4.9 / 5 Rating</strong>
                  <span className="small text-muted">Trusted by 120+ clients</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
