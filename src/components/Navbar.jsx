
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        BlogSpace.
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <a href="#about">About</a>
      </div>

      <Link to="/" className="write-btn">
        Explore Blogs
      </Link>
    </nav>
  );
}

export default Navbar;
