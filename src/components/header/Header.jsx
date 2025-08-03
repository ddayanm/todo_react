import React from "react";
import Icon from "../../assets/icon.svg";
import  "./Header.css"
import { NavLink } from "react-router-dom";
const Header = () => {
  return (
    <div>
      <div id="header">
        <div className="container">
          <div className="header">
            <img src={Icon} alt="" />
            <div className="nav">
              <NavLink
                to="/"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                <p>Menu</p>
              </NavLink>
              <NavLink
                to="/Admin"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                <p>Admin</p>
              </NavLink>
              <NavLink
                to="/orders"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                <p>Orders</p>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
