import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FaTachometerAlt, FaUsers, FaBoxOpen, FaCog } from 'react-icons/fa';

const LinkItem = ({ to, label, icon: Icon }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 ${isActive ? 'bg-gray-200 dark:bg-gray-700' : ''
      }`
    }
  >
    <Icon />
    <span>{label}</span>
  </NavLink>
);

export default function Sidebar() {
  const role = useSelector((s) => s.auth.role);

  return (
    <aside className="w-64 bg-white border-r  text-white dark:bg-[#353e53] dark:border-gray-800 hidden md:block">
      <div className="p-4 text-xl text-white  font-bold">Logo</div>
      <nav className="p-2 flex flex-col gap-1">
        <LinkItem to="/dashboard" label="Dashboard" icon={FaTachometerAlt} />
        {role === 'admin' && (
          <LinkItem to="/users" className="w-64 text-white" label="Users" icon={FaUsers} />
        )}
        {role === 'user' &&(
        <LinkItem to="/products" label="Products" icon={FaBoxOpen} />
        )}
        {role === 'admin' &&(
          <LinkItem to="/product-admin" className="w-64 text-white" label="Products" icon={FaBoxOpen}/>
        )}
        {role === 'admin' && (
          <LinkItem to="/settings" label="Settings" icon={FaCog} />
        )}
      </nav>
    </aside>
  );
}

