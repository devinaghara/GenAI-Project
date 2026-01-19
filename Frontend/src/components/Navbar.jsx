import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <span className="logo">🤖 GenAI Studio</span>
            </div>
            <div className="navbar-links">
                <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                    Text Generator
                </NavLink>
                <NavLink to="/summarizer" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                    Text Summarizer
                </NavLink>
                <NavLink to="/image" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                    Image Generator
                </NavLink>
            </div>
        </nav>
    );
}

export default Navbar;
