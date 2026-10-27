// src/components/Navigation/Navigation.jsx

import { useState } from "react";
import "./Navigation.css";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`elmt_Navigation_764e3ecd ${isOpen ? "open" : ""}`}>
      <div className="logo" />
      <div className="navBar"></div>
      <button
        className="btn"
        onClick={() => setIsOpen((prev) => !prev)}
      />
    </div>
  );
}
