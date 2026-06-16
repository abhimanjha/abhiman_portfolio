import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBriefcase } from 'react-icons/fi';
import './Experience.css';

const experiences = [
  {
    company: 'FintechGie',
    role: 'Fullstack Developer Intern',
    period: 'Feb 2025 – Feb 2026',
    project: 'YoungChanakya Website',
    bullets: [
      'Contributed to the development of YoungChanakya.com using Laravel (PHP) for backend and JavaScript for frontend.',
      'Built dynamic features including user dashboards, content management, and interactive modules.',
      'Integrated APIs and optimized performance for efficient data handling and faster load times.',
      'Implemented responsive design to ensure smooth user experience across devices.',
      'Collaborated with the team to develop, test, and deploy features effectively.'
    ],
  },
];

const Experience = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section className="section-wrapper" id="experience">
      <div className="section" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="section-tag">
            <FiBriefcase /> Experience
          </motion.div>
          <motion.h2 variants={itemVariants} className="section-title">
            Where I've Worked
          </motion.h2>

          <div className="exp-timeline">
            {experiences.map((exp, i) => (
              <motion.div key={i} variants={itemVariants} className="exp-item">
                <div className="exp-meta">
                  <span className="exp-period">{exp.period}</span>
                </div>
                <div className="exp-content">
                  <h3 className="exp-role">
                    {exp.role} <span className="exp-company">@ {exp.company}</span>
                  </h3>
                  <div className="exp-project">Project: {exp.project}</div>
                  <ul className="exp-bullets">
                    {exp.bullets.map((bullet, bi) => (
                      <li key={bi}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
