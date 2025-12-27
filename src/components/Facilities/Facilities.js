import React from 'react';
import { motion } from 'framer-motion';
import './Facilities.css';

const facilities = [
  {
    title: "Courses Offered",
    description: "Online and offline courses for Sainik Schools, Military Schools, RIMC, and Navodaya Vidyalaya.",
    icon: "🎓",
    features: ["Sainik & Military School Prep", "RIMC Coaching", "Navodaya Vidyalaya Prep", "Online & Offline Classes"]
  },
  {
    title: "Smart Classrooms",
    description: "Air-conditioned classrooms equipped with smart board panels for interactive learning.",
    icon: "💡",
    features: ["Smart Boards", "Air Conditioned", "Interactive Sessions", "Modern Teaching Tools"]
  },
  {
    title: "Hostel & Transport",
    description: "Comfortable accommodation and transport facilities within and around Jammu city.",
    icon: "🏠",
    features: ["Hostel & PG", "Transport within Jammu", "Safe & Secure", "Mess Facilities"]
  },
  {
    title: "Teaching Techniques",
    description: "Creative and unique methods to enhance learning and understanding.",
    icon: "🖊️",
    features: ["Innovative Methods", "Individual Attention", "Friendly Atmosphere", "Teacher-Student Ratio 1:20"]
  },
  {
    title: "Assessments & Feedback",
    description: "Regular OMR test series and weekly progress reports to parents.",
    icon: "📝",
    features: ["Weekly OMR Tests", "Feedback to Parents", "Progress Tracking", "Personalized Follow-Up"]
  }
];

const containerVariants = {
  initial: { opacity: 0 },
  animate: { 
    opacity: 1,
    transition: { duration: 0.8, staggerChildren: 0.1 }
  },
  exit: { opacity: 0 }
};

const itemVariants = {
  initial: { y: 60, opacity: 0 },
  animate: { 
    y: 0, 
    opacity: 1, 
    transition: { duration: 0.6 }
  }
};

const cardVariants = {
  initial: { rotateY: -90, opacity: 0 },
  animate: { 
    rotateY: 0, 
    opacity: 1,
    transition: { duration: 0.8, type: "spring", stiffness: 100 }
  }
};

const Facilities = () => {
  return (
    <motion.div 
      className="facilities-container"
      variants={containerVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <motion.div className="facilities-header" variants={itemVariants}>
        <h1>Our Facilities</h1>
        <p>Comprehensive infrastructure and teaching support for aspirants</p>
      </motion.div>

      <motion.div 
        className="facilities-grid"
        variants={containerVariants}
      >
        {facilities.map((facility, index) => (
          <motion.div
            key={index}
            className="facility-card"
            variants={cardVariants}
            whileInView="animate"
            initial="initial"
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{ 
              scale: 1.03,
              transition: { duration: 0.3 }
            }}
          >
            <div className="facility-icon">{facility.icon}</div>
            <div className="facility-content">
              <h3>{facility.title}</h3>
              <p>{facility.description}</p>

              <div className="facility-features">
                {facility.features.map((feature, idx) => (
                  <motion.span 
                    key={idx} 
                    className="feature-item"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    ✓ {feature}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Facilities;
