import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiArrowRight, FiDownload } from 'react-icons/fi';
import { Link } from 'react-scroll';
import './Hero.css';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section className="hero-section" id="home">
      <div className="section hero-container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="hero-badge">
            <span className="badge-dot" />
            <span className="badge-text">Available for new opportunities</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="hero-name">
            Abhiman Kumar Jha .G
          </motion.h1>

          <motion.h2 variants={itemVariants} className="hero-role">
            Full Stack Developer.
          </motion.h2>

          <motion.p variants={itemVariants} className="hero-bio">
            Detail-oriented software engineer specializing in building high-quality,
            scalable web applications using React, Node.js, and Laravel. Focused on
            performance, usability, and writing clean, maintainable code.
          </motion.p>

          <motion.div variants={itemVariants} className="hero-actions">
            <Link to="contact" smooth duration={700} offset={-80}>
              <button className="btn-primary">
                Contact Me <FiArrowRight />
              </button>
            </Link>
            <a href="/resume.pdf" download className="btn-outline">
              <FiDownload /> View Resume
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-socials">
            <a href="https://github.com/abhimanjha" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub">
              <FiGithub />
            </a>
            <a href="https://linkedin.com/in/abhimankumarjha" target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn">
              <FiLinkedin />
            </a>
            <a href="mailto:abhimankumar@gmail.com" className="social-link" aria-label="Email">
              <FiMail />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
