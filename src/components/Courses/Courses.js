import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Courses.css';

const Courses = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const courses = [
    {
      id: 1,
      title: "Sainik School [AISSEE]",
      category: "Residential Schools",
      duration: "2 Years",
      description: "Comprehensive preparation for All India Sainik School Entrance Exam.",
      features: ["Subject Focused Training", "Mock Tests", "Study Material", "Personality Development"],
      icon: "🏫"
    },
    {
      id: 2,
      title: "Rashtriya Military Schools [RMS]",
      category: "Residential Schools",
      duration: "2 Years",
      description: "Specialized training for admissions to Rashtriya Military Schools.",
      features: ["Military Aptitude", "Discipline Training", "Mock Exams", "Physical Fitness"],
      icon: "🎖️"
    },
    {
      id: 3,
      title: "Rashtriya Indian Military College [RIMC]",
      category: "Residential Schools",
      duration: "2 Years",
      description: "Focused preparation for RIMC entrance including academics and physical training.",
      features: ["Academic Coaching", "Physical Fitness", "Leadership Skills", "Interview Prep"],
      icon: "🛡️"
    },
    {
      id: 4,
      title: "Navodaya Vidyalaya [JNV]",
      category: "Residential Schools",
      duration: "1 Year",
      description: "Preparation for Jawahar Navodaya Vidyalaya entrance exams with holistic development.",
      features: ["Concept Building", "Mock Tests", "Reasoning Skills", "Personalized Coaching"],
      icon: "📚"
    },
    {
      id: 5,
      title: "Sainik School [Manasbal J&K]",
      category: "Residential Schools",
      duration: "2 Years",
      description: "Specialized training for students aspiring to join Sainik School Manasbal, J&K.",
      features: ["Academic Guidance", "Physical Training", "Personality Development", "Exam Strategy"],
      icon: "🏹"
    },
    {
      id: 6,
      title: "Up Sainik School",
      category: "Residential Schools",
      duration: "1 Year",
      description: "Focused coaching for Sainik School Uttar Pradesh entrance exams.",
      features: ["Subject Mastery", "Mock Tests", "Fitness Training", "Interview Prep"],
      icon: "⚔️"
    },
    {
      id: 7,
      title: "Gurukul Kurukshetra",
      category: "Residential Schools",
      duration: "1 Year",
      description: "Preparation for Gurukul Kurukshetra admissions with academic and personality development.",
      features: ["Conceptual Clarity", "Physical Fitness", "Discipline Training", "Mock Exams"],
      icon: "🏛️"
    },
    {
      id: 8,
      title: "Army Public School, Dagshai [APS]",
      category: "Residential Schools",
      duration: "1 Year",
      description: "Preparation for Army Public School entrance and overall holistic development.",
      features: ["Academic Coaching", "Aptitude Tests", "Physical Fitness", "Personality Training"],
      icon: "🎓"
    },
    {
      id: 9,
      title: "Oak Grove School",
      category: "Residential Schools",
      duration: "1 Year",
      description: "Comprehensive guidance for Oak Grove School entrance preparation.",
      features: ["Mock Tests", "Concept Clarity", "Personality Development", "Exam Strategies"],
      icon: "🌳"
    },
    {
      id: 10,
      title: "Gurukul Katra J&K",
      category: "Residential Schools",
      duration: "1 Year",
      description: "Preparation for Gurukul Katra entrance with focus on academics and personality.",
      features: ["Academic Excellence", "Physical Training", "Discipline", "Mock Tests"],
      icon: "🏫"
    },
    {
      id: 11,
      title: "NDA, CDSE, AFCAT & Paramilitary Forces",
      category: "Defence",
      duration: "1 Year",
      description: "Preparation for NDA, CDSE, AFCAT, and paramilitary entrance exams.",
      features: ["Written Exam Coaching", "SSB & Interview Training", "Physical Fitness", "Leadership Skills"],
      icon: "🪖"
    }
  ];

  const categories = ['All', 'Residential Schools', 'Defence'];

  const filteredCourses =
    activeCategory === 'All'
      ? courses
      : courses.filter(course => course.category === activeCategory);

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: { duration: 0.8, staggerChildren: 0.1 }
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
      className="courses-container"
      variants={containerVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <motion.div className="courses-header" variants={itemVariants}>
        <h1>Our Courses</h1>
        <p>JD Sainik Institute: No. 1 Institute for Residential School Entrance Exams</p>
      </motion.div>

      <motion.div className="filter-section" variants={itemVariants}>
        <div className="filter-buttons">
          {categories.map(category => (
            <motion.button
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <motion.div className="courses-grid" variants={containerVariants}>
        {filteredCourses.map(course => (
          <motion.div
            key={course.id}
            className="course-card"
            variants={itemVariants}
            layout
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className="course-icon">{course.icon}</div>
            <div className="course-content">
              <h3>{course.title}</h3>
              <p className="course-description">{course.description}</p>

              <div className="course-details">
                <span className="duration">⏱️ {course.duration}</span>
              </div>

              <div className="course-features">
                {course.features.map((feature, idx) => (
                  <span key={idx} className="feature-tag">✓ {feature}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Courses;
