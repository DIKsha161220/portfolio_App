import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const active = { fontWeight: "bold", textDecoration: "underline" };

  return (
    <nav
      style={{
        background: "#d2c80bff",
        padding: "12px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      <h2>My Portfolio</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <NavLink to="/" end style={({ isActive }) => (isActive ? active : undefined)}>
          Home
        </NavLink>

        <NavLink to="/projects" style={({ isActive }) => (isActive ? active : undefined)}>
          Projects
        </NavLink>

        <NavLink to="/contact" style={({ isActive }) => (isActive ? active : undefined)}>
          Contact
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
