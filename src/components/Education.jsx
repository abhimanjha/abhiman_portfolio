import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBookOpen, FiAward } from 'react-icons/fi';
import './Education.css';

const education = [
  {
    degree: 'Bachelor of Engineering',
    field: 'Computer Science Engineering',
    institution: 'Sri Shanmugha College of Engineering & Technology',
    location: 'TamilNadu, India',
    period: 'Aug 2025 – Nov 2026',
    cgpa: '7.55',
    highlights: [
      'Strong foundation in algorithms & data structures',
      'Focus on web technologies and software development',
    ],
  },
];

const certifications = [
  { name: 'GenAI', desc: 'Generative Artificial Intelligence' },
  { name: 'Artificial Intelligence', desc: 'AI Fundamentals & Applications' },
  { name: 'Digital Marketing', desc: 'Online Marketing Strategies' },
];

const Education = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <section className="section-wrapper" id="education">
      <div className="section" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="section-tag">
            <FiBookOpen /> Education
          </motion.div>
          <motion.h2 variants={itemVariants} className="section-title">
            Academic Background
          </motion.h2>

          {/* Education items */}
          <div className="edu-list">
            {education.map((edu, i) => (
              <motion.div key={i} variants={itemVariants} className="edu-item">
                <div className="edu-meta-left">
                  <span className="edu-period">{edu.period}</span>
                </div>
                <div className="edu-content">
                  <h3 className="edu-degree">
                    {edu.degree} in {edu.field}
                  </h3>
                  <div className="edu-inst">
                    {edu.institution} <span className="edu-loc">— {edu.location}</span>
                  </div>
                  <div className="edu-cgpa">
                    CGPA: <span>{edu.cgpa}</span>
                  </div>
                  <ul className="edu-highlights">
                    {edu.highlights.map((h, hi) => (
                      <li key={hi}>{h}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants} className="cert-section">
            <div className="section-tag">
              <FiAward /> Certifications
            </div>
            <div className="cert-grid">
              {certifications.map((cert, ci) => (
                <div key={ci} className="cert-card glass-card">
                  <h4 className="cert-name">{cert.name}</h4>
                  <p className="cert-desc">{cert.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
