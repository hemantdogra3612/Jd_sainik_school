import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  const containerVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: { duration: 1, staggerChildren: 0.3 }
    },
    exit: { opacity: 0, transition: { duration: 0.5 } }
  };

  const itemVariants = {
    initial: { y: 100, opacity: 0 },
    animate: { 
      y: 0, 
      opacity: 1, 
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const floatingVariants = {
    animate: {
      y: [-20, 20, -20],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const features = [
    {
      title: "Comprehensive Courses",
      icon: "🎓",
      desc: "Online and offline coaching for Sainik Schools, Military Schools, RIMC, and Navodaya Vidyalaya."
    },
    {
      title: "Smart Classrooms",
      icon: "💡",
      desc: "Air-conditioned classrooms with smart board panels and modern teaching techniques."
    },
    {
      title: "Hostel & Transport",
      icon: "🏠",
      desc: "Comfortable hostel/PG for outstation students and transport facilities within Jammu city."
    },
    {
      title: "Assessments & Feedback",
      icon: "📝",
      desc: "Weekly OMR test series with feedback and progress reports for every student."
    },
    {
      title: "Personal Attention",
      icon: "🤝",
      desc: "Teacher-student ratio 1:20 ensuring individual attention and follow-up for each aspirant."
    },
    {
      title: "Friendly Atmosphere",
      icon: "🌟",
      desc: "Cordial and supportive environment for learning and overall development."
    }
  ];

  return (
    <motion.div 
      className="home-container"
      variants={containerVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="hero-section">
        <motion.div className="floating-elements">
          <motion.div 
            className="floating-circle circle-1"
            variants={floatingVariants}
            animate="animate"
          />
          <motion.div 
            className="floating-circle circle-2"
            variants={floatingVariants}
            animate="animate"
          />
        </motion.div>

        {/* HERO TEXT – NO ANIMATION */}
        <div className="hero-content">
          <h1 className="hero-title">Welcome to</h1>
          <h2 className="institute-name">JD SAINIK INSTITUTE</h2>
          <p className="hero-subtitle">
            Excellence in Education • Shaping Future Leaders
          </p>

          <motion.div 
            className="cta-buttons"
            variants={itemVariants}
          >
            <motion.button 
              className="cta-btn primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/courses')}
            >
              Explore Courses
            </motion.button>
            <motion.button 
              className="cta-btn secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/contact')}
            >
              Contact Us
            </motion.button>
          </motion.div>
        </div>
      </div>

      <motion.div 
        className="features-section"
        variants={containerVariants}
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="feature-card"
            variants={itemVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Home;
