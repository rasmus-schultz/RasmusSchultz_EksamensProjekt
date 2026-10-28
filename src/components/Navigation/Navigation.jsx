// src/components/Navigation/Navigation.jsx

import { useEffect, useState } from "react";
import "./Navigation.css";
import { NavLink, useLocation } from "react-router-dom";
import { getUser } from "../../func/getUser";

const links = [
  ["FORSIDE", "/"],
  ["BLOG", "/blog-archive"],
  ["FAQ", "/faq"],
  ["KONTAKT", "/contact"],
];

export function Navigation() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    getUser().then((user) => {
      if (user) {
        setUser(user);
        if (user.role === "admin") {
          setIsAdmin(true);
        }
      }
    });
  }, []);

  function logOut() {
    const token = localStorage.getItem("token");
    if (token) {
      localStorage.removeItem("token");
      setUser(null);
      setIsAdmin(false);
      setIsOpen(false);
    }
  }

  return (
    <div className={`elmt_Navigation_764e3ecd ${isOpen ? "open" : ""}`}>
      <div className="logo" />
      <ul className="navBar">
        {links.map(([name, link]) => (
          <li key={link}>
            {location.pathname === link ? (
              <button
                onClick={() => setMenuOpen(false)}
                className="navLink active"
              >
                {name}
              </button>
            ) : (
              <NavLink className="navLink" to={link}>
                {name}
              </NavLink>
            )}
          </li>
        ))}
        <li>
          {user ? (
            <button className="navLink" onClick={() => logOut()}>
              Log ud
            </button>
          ) : (
            <NavLink className="navLink" to="/login">
              Log ind
            </NavLink>
          )}
        </li>
        {isAdmin && (
          <li>
            <NavLink className="navLink" to="/backoffice">
              Backoffice
            </NavLink>
          </li>
        )}
      </ul>
      <button className="btn" onClick={() => setIsOpen((state) => !state)} />
    </div>
  );
}
