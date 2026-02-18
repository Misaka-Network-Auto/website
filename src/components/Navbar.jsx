import React from 'react';
import logo from '../assets/logo.png';

const Navbar = () => {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className="navbar">
            <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <img src={logo} alt="MNA Logo" className="logo-img" />
                <span className="glitch" data-text="MISAKA_NETWORK_AUTO">MISAKA_NETWORK_AUTO</span>
            </div>
            <div className="nav-links">
                <a href="#abstract" onClick={(e) => { e.preventDefault(); scrollToSection('abstract'); }}>ABSTRACT</a>
                <a href="#principles" onClick={(e) => { e.preventDefault(); scrollToSection('principles'); }}>PRINCIPLES</a>
                <a href="#architecture" onClick={(e) => { e.preventDefault(); scrollToSection('architecture'); }}>ARCHITECTURE</a>
                <a href="#lifecycle" onClick={(e) => { e.preventDefault(); scrollToSection('lifecycle'); }}>LIFECYCLE</a>
                <a href="#risks" className="alert-link" onClick={(e) => { e.preventDefault(); scrollToSection('risks'); }}>RISKS</a>
            </div>
        </nav>
    );
};

export default Navbar;
