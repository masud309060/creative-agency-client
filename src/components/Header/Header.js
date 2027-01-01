import React, { useContext } from 'react';
import './Header.css';
import frame from '../../creative-agency-main/images/logos/Frame.png';
import NavBar from '../Navbar/Navbar';
import { userContext } from '../../App';

const Header = () => {
  const { user } = useContext(userContext);
  const [loginUser] = user;

  return (
    <header id="home" className="header-main">
      <NavBar loginUser={loginUser} />
      <div className="container py-4 py-md-5">
        <div className="row d-flex justify-content-center align-items-center">
          <div className="col-md-6 mb-4 mb-md-0">
            <h1 className="brand-heading">
              Let's Grow Your <br />Brand To The <br />Next Level
            </h1>
            <p className="text-dark my-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat illo molestiae
              tempora ad aperiam nihil possimus ipsa sunt obcaecati repellat, Dolore assumenda ex
              non dolorum quasi tempora.
            </p>
            <a
              href="#contactUs"
              className="btn-brand d-inline-flex align-items-center justify-content-center"
              style={{ textDecoration: 'none' }}
            >
              Hire Us
            </a>
          </div>
          <div className="col-md-6">
            <div className="header-img">
              <img src={frame} alt="Creative agency team collaboration illustration" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
