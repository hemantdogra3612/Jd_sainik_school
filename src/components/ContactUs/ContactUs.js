  import React, { useState } from 'react';
  import { motion } from 'framer-motion';
  import './ContactUs.css';

  const ContactUs = () => {
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      phone: '',
      message: ''
    });

    const handleChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      console.log('Form submitted:', formData);
      // Handle form submission
    };

    const containerVariants = {
      initial: { opacity: 0 },
      animate: { 
        opacity: 1,
        transition: { duration: 0.8, staggerChildren: 0.2 }
      },
      exit: { opacity: 0 }
    };

    const itemVariants = {
      initial: { y: 50, opacity: 0 },
      animate: { 
        y: 0, 
        opacity: 1, 
        transition: { duration: 0.6 }
      }
    };

    return (
      <motion.div 
        className="contact-container"
        variants={containerVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <motion.div className="contact-header" variants={itemVariants}>
          <h1>Contact Us</h1>
          <p>Get in touch with JD Sainik Institute</p>
        </motion.div>

        <div className="contact-content">
          <motion.div className="contact-info" variants={itemVariants}>
            <h2>Get in Touch</h2>
            
            <motion.div 
              className="info-item"
              whileHover={{ x: 10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="info-icon">📧</div>
              <div>
                <h3>Email</h3>
                <p>jdsainikinstitute@gmail.com</p>
              </div>
            </motion.div>

            <motion.div 
              className="info-item"
              whileHover={{ x: 10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="info-icon">📞</div>
              <div>
                <h3>Phone</h3>
                <p>+91 9419131977</p>
              </div>
            </motion.div>

            <motion.div 
              className="info-item"
              whileHover={{ x: 10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="info-icon">📍</div>
              <div>
                <h3>Address</h3>
                <p>JD Sainik Institute Campus<br />Educational Excellence Center</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div className="contact-form" variants={itemVariants}>
            <form onSubmit={handleSubmit}>
              <motion.div 
                className="form-group"
                variants={itemVariants}
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </motion.div>

              <motion.div 
                className="form-group"
                variants={itemVariants}
              >
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </motion.div>

              <motion.div 
                className="form-group"
                variants={itemVariants}
              >
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </motion.div>

              <motion.div 
                className="form-group"
                variants={itemVariants}
              >
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </motion.div>

              <motion.button
                type="submit"
                className="submit-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </motion.div>
    );
  };

  export default ContactUs;
