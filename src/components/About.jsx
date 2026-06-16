import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiUser, FiArrowRight } from 'react-icons/fi';
import profileImg from '../assets/me.jpeg';
import './About.css';

const About = () => {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  const skills = [
    'JavaScript (ES6+)', 'React.js', 'Node.js', 'Express',
    'Laravel', 'PHP', 'MySQL', 'TypeScript'
  ];

  return (
    <section className="section-wrapper" id="about">
      <div className="section" ref={ref}>
        <motion.div
          className="about-container"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="section-tag">
            <FiUser /> About Me
          </motion.div>
          
          <div className="about-grid">
            <motion.div variants={itemVariants} className="about-text-content">
              <h2 className="section-title">Background</h2>
              
              <div className="about-bio">
                <p>
                  Hello! My name is Abhiman and I enjoy creating things that live on the internet. 
                  My interest in web development started when I decided to try editing custom Tumblr 
                  themes — turns out hacking together HTML & CSS taught me a lot about HTML & CSS!
                </p>
                <p>
                  Fast-forward to today, and I've had the privilege of working at an internship 
                  with <span className="highlight">FintechGie</span>, where I contributed to building 
                  robust web applications using Laravel and React. My main focus these days is building 
                  accessible, inclusive products and digital experiences.
                </p>
                <p>
                  Here are a few technologies I've been working with recently:
                </p>
                
                <ul className="skills-list">
                  {skills.map((skill, i) => (
                    <li key={i}>{skill}</li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="about-image-content">
              <div className="image-wrapper">
                {/* User Profile Photo */}
                <img src={profileImg} alt="Abhiman Kumar Jha" className="profile-image" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
