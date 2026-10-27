// src/components/ReturnArrow/ReturnArrow.jsx

import { Link } from "react-router-dom";
import "./ReturnArrow.css";

export function ReturnArrow() {
  return (
    <Link to={"/"} className="elmt_ReturnArrow_a00b283b returnArrow">
      <div className="icon"></div>
      <div className="text">Return to home</div>
    </Link>
  );
}
