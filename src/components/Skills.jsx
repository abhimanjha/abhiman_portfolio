import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode } from 'react-icons/fi';
import './Skills.css';

const skillGroups = [
  {
    category: 'Frontend',
    skills: ['React.js', 'HTML5', 'CSS3', 'JavaScript (ES6+)', 'Bootstrap']
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express', 'Laravel (PHP)', 'RESTful APIs', 'MySQL']
  },
  {
    category: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'PHP', 'Java', 'C / C++']
  },
  {
    category: 'Tools & Cloud',
    skills: ['Git / GitHub', 'Firebase', 'Visual Studio Code', 'Flutter', 'Linux']
  }
];

const Skills = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section className="section-wrapper" id="skills">
      <div className="section" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="section-tag">
            <FiCode /> Skills
          </motion.div>
          <motion.h2 variants={itemVariants} className="section-title">
            Technical Proficiency
          </motion.h2>

          <div className="skills-grid">
            {skillGroups.map((group, gi) => (
              <motion.div key={gi} variants={itemVariants} className="skill-group glass-card">
                <h3 className="group-name">{group.category}</h3>
                <div className="skills-tags">
                  {group.skills.map((skill, si) => (
                    <span key={si} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
