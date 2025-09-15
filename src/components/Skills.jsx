import React from "react";
import { motion } from "framer-motion";
import "../css/style.css";

const Skills = () => {
  // Animation for list items
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="rout"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Soft Skills Section */}
      <motion.div>
        <motion.label
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <b>Skills</b>
        </motion.label>

        <motion.ul
          style={{ marginTop: "30px" }}
          className="detss-list"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.li variants={itemVariants} className="detss-list">
            Team Collaboration & Communication
          </motion.li>
          <motion.li variants={itemVariants} className="detss-list">
            Problem-Solving & Debugging
          </motion.li>
          <motion.li variants={itemVariants} className="detss-list">
            Time Management & Prioritization
          </motion.li>
          <motion.li variants={itemVariants} className="detss-list">
            Continuous Learning & Adaptability
          </motion.li>
        </motion.ul>
      </motion.div>

      {/* Technical Skills Section */}
      <motion.div style={{ marginTop: "40px" }}>
        <motion.label
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <b>Technical Skills</b>
        </motion.label>

        <motion.ul
          style={{ marginTop: "30px" }}
          className="detss-list"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.15, delayChildren: 0.2 }}
        >
          <motion.li variants={itemVariants} className="detss-list">React</motion.li>
          <motion.li variants={itemVariants} className="detss-list">Redux</motion.li>
          <motion.li variants={itemVariants} className="detss-list">Tailwind CSS</motion.li>
          <motion.li variants={itemVariants} className="detss-list">Node.js</motion.li>
          <motion.li variants={itemVariants} className="detss-list">Express.js</motion.li>
          <motion.li variants={itemVariants} className="detss-list">MongoDB</motion.li>
          <motion.li variants={itemVariants} className="detss-list">MySQL</motion.li>
        </motion.ul>
      </motion.div>
    </motion.div>
  );
};

export default Skills;
