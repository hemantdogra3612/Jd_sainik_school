import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const itemVariants = {
    open: { opacity: 1, y: 0 },
    closed: { opacity: 0, y: -20 }
  };

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="nav-container">
        
        {/* LOGO */}
        <motion.div className="nav-logo" whileHover={{ scale: 1.05 }}>
          <Link to="/" className="logo-wrapper">
            <img src="/images/logo.jpeg" alt="JD Sainik Institute Logo" />
            <span>JD SAINIK INSTITUTE</span>
          </Link>
        </motion.div>

        {/* MENU */}
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          {['Home', 'About', 'Courses', 'Facilities', 'Contact'].map((item) => (
            <motion.div
              key={item}
              className="nav-item"
              variants={itemVariants}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                className="nav-link"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* HAMBURGER */}
        <div
          className={`hamburger ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>
    </motion.nav>
  );
};

export default Navbar;
