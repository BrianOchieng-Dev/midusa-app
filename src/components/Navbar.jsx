import './Nav.css';
import logo from '../assets/logo.png';
import { FaHome, FaUser, FaLayerGroup, FaPaperPlane, FaBars, FaTimes } from 'react-icons/fa';
import { useState } from 'react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className='navbar'>
      <div className="logo-l">
        <img src={logo} alt="Midusa logo" className='logo' />
        <h1 className='logo-text'>Midusa</h1>
      </div>

      <div className={`nav-links ${isOpen ? 'open' : ''}`}>
        <a href="#home"><FaHome /> Home</a>
        <a href="#about"><FaUser /> About</a>
        <a href="#services"><FaLayerGroup /> Services</a>
        <a href="#contact" id="active"><FaPaperPlane /> Contact</a>
      </div>

      <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>
    </nav>
  );
}

export default Navbar;
