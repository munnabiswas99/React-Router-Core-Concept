import React from 'react';
import { NavLink } from 'react-router';
import "./Nav.css"

const Header = () => {
    return (
        <div>
            <h1>This is a header</h1>
            <nav>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/mobiles">Mobiles</NavLink>
                <NavLink to="/laptops">Laptops</NavLink>
                <NavLink to="/Users1">Users1</NavLink>
            </nav>
        </div>
    );
};

export default Header;