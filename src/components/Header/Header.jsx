// ...existing code...
import React from 'react';
import './Header.css';
import logo from '../../assets/images/CHATAS.svg';

const Header = () => {
    return (
        <header className="navbar">
            {/* Logo + menu */}
            <div className="navbar-left">
                <img src={logo} alt="JobReady logo" className="logo" />
                <nav className="navbar-links">
                    <a href="#">Home</a>
                    <a href="#">About</a>
                    <a href="#">Contact</a>
                </nav>
            </div>
            {/* Login/Signup buttons */}
            <div className="navbar-right">
                <button className="login-btn">Login</button>
                <button className="signup-btn">Sign Up</button>
            </div>
        </header>
    );
};
export default Header;
