import React from "react";
import { Link } from "react-router-dom";

const Sidenav = () => {
  return (
    <div>
      <nav className="side-nav">
        <Link to="/">Side Nav1</Link>
        <Link to="/">Side Nav2</Link>
        <Link to="/">Side Nav3</Link>
        <Link to="/">Side Nav5</Link>
      </nav>
    </div>
  );
};

export default Sidenav;
