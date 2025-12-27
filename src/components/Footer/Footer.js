import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const containerVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const socialLinks = [
    { name: 'Facebook', icon: '📘', url: '#' }, // Blue book emoji as Facebook
    { name: 'Instagram', icon: '📸', url: '#' }, // Camera emoji for Instagram
    { name: 'Twitter', icon: '🐦', url: '#' }, // Bird emoji for Twitter
    { name: 'YouTube', icon: '▶️', url: '#' }, // Play button emoji for YouTube
    { name: 'LinkedIn', icon: '💼', url: '#' } // Briefcase for LinkedIn
  ];

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Courses', path: '/courses' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ];

  const courses = [
    "Sainik school [ AISSEE ]",
    "Rashtriya Military schools [ RMS ]",
    "Rashtriya Indian Military college [ RIMC ]",
    "Navodaya Vidyalaya",
    "Sainik school",
    "Army Public School, Dagshai [ APS ]",
    "NDA, CDSE, AFCAT, Para Military Forces",
  ];

  return (
    <motion.footer 
      className="footer"
      variants={containerVariants}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
    >
      <div className="footer-content">
        {/* Contact Info */}
        <motion.div className="footer-section" variants={itemVariants}>
          <motion.h3 className="footer-logo" whileHover={{ scale: 1.05 }}>
            JD SAINIK INSTITUTE
          </motion.h3>
          <p>Excellence in Education • Shaping Future Leaders</p>
          <div className="contact-info">
            <motion.div className="contact-item" whileHover={{ x: 5 }}>
              <span className="icon">📧</span>
              <span>jdsainikinstitute@gmail.com</span>
            </motion.div>
            <motion.div className="contact-item" whileHover={{ x: 5 }}>
              <span className="icon">📞</span>
              <span>+91 9419131977</span>
            </motion.div>
            <motion.div className="contact-item" whileHover={{ x: 5 }}>
              <span className="icon">📍</span>
              <span>JD Sainik Institute Campus</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div className="footer-section" variants={itemVariants}>
          <h4>Quick Links</h4>
          <ul>
            {quickLinks.map((link, index) => (
              <motion.li key={index} whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                <Link to={link.path}>{link.name}</Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Courses */}
        <motion.div className="footer-section" variants={itemVariants}>
          <h4>Our Courses</h4>
          <ul>
            {courses.map((course, index) => (
              <motion.li key={index} whileHover={{ x: 3 }} transition={{ duration: 0.2 }}>
                {course}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Social Links */}
        <motion.div className="footer-section" variants={itemVariants}>
          <h4>Connect With Us</h4>
          <div className="social-links">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                className="social-link"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                title={social.name}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer Bottom */}
      <motion.div className="footer-bottom" variants={itemVariants}>
        <div className="footer-bottom-content">
          <p>&copy; 2024 JD Sainik Institute. All rights reserved.</p>
          <div className="footer-bottom-links">
            <motion.a whileHover={{ scale: 1.05 }}>Privacy Policy</motion.a>
            <motion.a whileHover={{ scale: 1.05 }}>Terms of Service</motion.a>
            <motion.a whileHover={{ scale: 1.05 }}>Disclaimer</motion.a>
          </div>
        </div>
      </motion.div>

      {/* Floating Shapes */}
      <motion.div 
        className="floating-elements"
        animate={{ y: [-10, 10, -10], rotate: [0, 5, 0, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
