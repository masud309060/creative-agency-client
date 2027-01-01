import React, { useContext, useEffect, useState } from 'react';
import './Order.css';
import Sidebar from '../Sidebar/Sidebar';
import OrderNav from '../OrderNav/OrderNav';
import Review from '../Review/Review';
import ServiceList from '../ServiceList/ServiceList';
import AddService from '../AddService/AddService';
import MakeAdmin from '../MakeAdmin/MakeAdmin';
import OrderForm from '../OrderForm/OrderForm';
import { userContext } from '../../App';
import API_BASE_URL from '../../config/api';

const Order = () => {
  const { user } = useContext(userContext);
  const [userLogin] = user;
  const [page, setPage] = useState('order');
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (!userLogin.email) return;
    fetch(`${API_BASE_URL}/isAdmin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: userLogin.email }),
    })
      .then((res) => (res.ok ? res.json() : false))
      .then((data) => {
        const adminFlag = Boolean(data);
        setIsAdmin(adminFlag);
        if (adminFlag) {
          setPage('service list');
        }
      })
      .catch(() => {});
  }, [userLogin.email]);

  const activeTitle = page || (isAdmin ? 'service list' : 'order');

  return (
    <div>
      <OrderNav page={activeTitle} />
      <div className="order-area">
        <div className="order-area-left">
          <Sidebar page={activeTitle} setPage={setPage} isAdmin={isAdmin} />
        </div>
        <main className="order-area-right">
          {activeTitle === 'order' && !isAdmin ? (
            <OrderForm />
          ) : activeTitle === 'review' ? (
            <Review />
          ) : activeTitle === 'add service' ? (
            <AddService />
          ) : activeTitle === 'make admin' ? (
            <MakeAdmin />
          ) : (
            <ServiceList isAdmin={isAdmin} />
          )}
        </main>
      </div>
    </div>
  );
};

export default Order;
