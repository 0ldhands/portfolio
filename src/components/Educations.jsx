import '../css/style.css'
import { motion } from "framer-motion";

const Educations = () => {
  // Animation variants for list items
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      className="rout"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.label
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <b>Educations</b>
      </motion.label>

      <motion.ul
        style={{ marginTop: "30px" }}
        className="detss-list"
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.2 }} // 👈 animates each li one by one
      >
        <motion.li variants={itemVariants} className="detss-list"><b>SSLC 2017-2018</b></motion.li>
        <motion.li variants={itemVariants} className="detss-list">Raja National Matric Hr. Sec. School</motion.li>
        <motion.li variants={itemVariants} className="detss-list">79%</motion.li>

        <motion.li variants={itemVariants} className="detss-list"><b>HSC 2017-2018</b></motion.li>
        <motion.li variants={itemVariants} className="detss-list">Raja National Matric Hr. Sec. School</motion.li>
        <motion.li variants={itemVariants} className="detss-list">69%</motion.li>

        <motion.li variants={itemVariants} className="detss-list"><b>Under Graduate 2020-2023</b></motion.li>
        <motion.li variants={itemVariants} className="detss-list">Bachelor of Science in Computer Science</motion.li>
        <motion.li variants={itemVariants} className="detss-list">St. Joseph's College, Trichy</motion.li>
        <motion.li variants={itemVariants} className="detss-list">70% CGPA</motion.li>

        <motion.li variants={itemVariants} className="detss-list"><b>Post Graduate 2023-2025</b></motion.li>
        <motion.li variants={itemVariants} className="detss-list">Master's of Science in Information Technology</motion.li>
        <motion.li variants={itemVariants} className="detss-list">Govt. Arts and Science College, Coimbatore</motion.li>
        <motion.li variants={itemVariants} className="detss-list">72% CGPA</motion.li>
      </motion.ul>
    </motion.div>
  );
};

export default Educations;
