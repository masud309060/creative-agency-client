import React, { useContext } from 'react';
import './OrderNav.css';
import logo from '../../creative-agency-main/images/logos/logo.png';
import { userContext } from '../../App';
import { Link } from 'react-router-dom';

const OrderNav = ({ page }) => {
  const { user } = useContext(userContext);
  const [userLogin] = user;

  return (
    <header className="d-flex flex-wrap align-items-center container-fluid py-2 px-3 px-md-5 bg-white">
      <div className="mr-4">
        <Link to="/">
          <img src={logo} alt="Creative Agency" height="50" />
        </Link>
      </div>
      <div className="ml-md-5">
        <h1 className="h4 mb-0 text-capitalize">{page}</h1>
      </div>
      <div className="ml-auto d-flex align-items-center">
        {userLogin.photo && (
          <img
            src={userLogin.photo}
            alt={userLogin.name}
            width="36"
            height="36"
            className="rounded-circle mr-2"
            style={{ objectFit: 'cover' }}
          />
        )}
        <span className="font-weight-bold">{userLogin.name}</span>
      </div>
    </header>
  );
};

export default OrderNav;
