import React from "react";
import { motion } from "framer-motion";
import "../css/style.css";

const Detail = () => {
  // Animation variants for list items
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
      {/* Title animation */}
      <motion.label
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <b>Personal Details</b>
      </motion.label>

      {/* Main list */}
      <motion.ul
        style={{ marginTop: "30px" }}
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.2 }}
      >
        <motion.li variants={itemVariants} className="detss-list">
          I'm <b>Kevin</b>, 23 years old
        </motion.li>
        <motion.li variants={itemVariants} className="detss-list">
          Web Developer
        </motion.li>

        {/* Contact details */}
        <motion.ul
          className="detss-list"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.2, delayChildren: 0.3 }}
        >
          <motion.li variants={itemVariants} className="detss-list">
            <b>Contact details</b>
          </motion.li>
          <motion.li variants={itemVariants} className="detss-list">
            <b>Mail</b>: iamkevinp11@gmail.com
          </motion.li>
          <motion.li variants={itemVariants} className="detss-list">
            <b>Phone</b>: +91-9176427795
          </motion.li>
          <motion.li variants={itemVariants} className="detss-list">
            <b>LinkedIn</b>: kevin
          </motion.li>
          <motion.li variants={itemVariants} className="detss-list">
            <b>Github</b>:{" "}
            <a href="https://github.com/0ldhands/finance-app.git" target="_blank" rel="noreferrer">
              https://github.com/0ldhands/finance-app.git
            </a>
          </motion.li>
        </motion.ul>

        {/* Address */}
        <motion.ul
          className="detss-list"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.2, delayChildren: 0.5 }}
        >
          <motion.li variants={itemVariants} className="detss-list">
            <b>Address</b>
          </motion.li>
          <motion.li variants={itemVariants} className="detss-list">
            Arulpuram, Palladam, Tiruppur
          </motion.li>
        </motion.ul>
      </motion.ul>
    </motion.div>
  );
};

export default Detail;
