import {
  faClipboardList,
  faCommentAlt,
  faPlus,
  faShoppingCart,
  faUserPlus,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';
import './Sidebar.css';

const Sidebar = ({ page, setPage, isAdmin }) => {
  const adminLinks = [
    { id: 'service list', label: 'Service List', icon: faClipboardList },
    { id: 'add service', label: 'Add Service', icon: faPlus },
    { id: 'make admin', label: 'Make Admin', icon: faUserPlus },
  ];

  const userLinks = [
    { id: 'order', label: 'Order', icon: faShoppingCart },
    { id: 'service list', label: 'Service List', icon: faClipboardList },
    { id: 'review', label: 'Review', icon: faCommentAlt },
  ];

  const links = isAdmin ? adminLinks : userLinks;

  return (
    <aside className="sidebar-area">
      <nav aria-label="Dashboard">
        <ul className="nav flex-md-column flex-row flex-wrap">
          {links.map((item) => {
            const isActive = page === item.id;
            return (
              <li className="nav-item" key={item.id}>
                <button
                  type="button"
                  onClick={() => setPage(item.id)}
                  className={`sidebar-btn ${isActive ? 'active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <FontAwesomeIcon icon={item.icon} />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
