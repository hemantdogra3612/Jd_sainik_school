import React from 'react';
import { motion } from 'framer-motion';
import './AboutUs.css';

const aboutCards = [
  {
    title: "Our Legacy",
    icon: "🏫",
    desc: "Established in 1991 by Mr. Jeet Dogra & Mr. Dev Khosla, JD Sainik Institute has been shaping aspirants for over 34 years."
  },
  {
    title: "Expertise",
    icon: "🧮",
    desc: "With 28+ years of teaching maths and guiding 300-400 successful students, we ensure strong fundamentals and holistic growth."
  },
  {
    title: "Facilities",
    icon: "💻",
    desc: "Smart classrooms, online/offline courses, hostel & transport facilities, plus interaction with ex-students and defense officers."
  },
  {
    title: "Location",
    icon: "📍",
    desc: "Conveniently located near Govt Medical College, Bakshi Nagar, Jammu – the top choice for coaching Sainik & Military schools, NDA, and more."
  }
];

const AboutUs = () => {
  return (
    <div className="about-container">
      {/* Hero Section */}
      <div className="about-hero">
        <h1>JD Sainik Institute</h1>
        <p>Shaping tomorrow's leaders through excellence in coaching</p>
      </div>

      {/* About Cards Section */}
      <div className="about-content">
        <h2 style={{ textAlign: "center", marginBottom: "3rem" }}>Who We Are</h2>
        <div className="values-grid">
          {aboutCards.map((card, index) => (
            <motion.div
              key={index}
              className="value-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ rotateY: 10, scale: 1.02 }}
            >
              <div className="value-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats-section">
        <h2>Our Achievements</h2>
        <div className="stats-grid">
          {[
            { number: "34+", label: "Years of Experience" },
            { number: "300-400", label: "Successful Aspirants" },
            { number: "28+", label: "Years Teaching Maths" },
            { number: "100%", label: "Focused Coaching" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="stat-card"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 100, delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <h3>{stat.number}</h3>
              <p>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
