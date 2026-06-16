import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiFolder, FiGithub, FiExternalLink } from 'react-icons/fi';
import './Projects.css';

const projects = [
  {
    title: 'Clothing E-Commerce Website',
    description:
      'A responsive e-commerce platform for clothing sales. Features include product catalog, shopping cart, user authentication, and secure payment processing. Ensured scalable architecture with RESTful APIs, optimized database queries, and deployed on a cloud server.',
    tags: ['React.js', 'Node.js', 'MySQL', 'REST APIs'],
    github: '#',
    external: '#'
  },
  {
    title: 'Medi Care Plus',
    description:
      'A medicine reminder app built with Flutter and Firebase. Implemented features like medicine scheduling, notification alerts, dosage tracking, user authentication, and health record management. Designed a responsive UI with real-time data storage.',
    tags: ['Flutter', 'Firebase', 'Dart', 'Push Notifications'],
    github: '#',
    external: '#'
  },
  {
    title: 'YoungChanakya Website',
    description:
      'Contributed as a full-stack intern using Laravel backend and JavaScript frontend. Built dynamic features such as user dashboards, content management, and interactive modules. Optimized site performance and integrated third-party APIs.',
    tags: ['Laravel', 'PHP', 'JavaScript', 'MySQL'],
    github: '#',
    external: '#'
  },
];

const Projects = () => {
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
    <section className="section-wrapper" id="projects">
      <div className="section" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="section-tag">
            <FiFolder /> Projects
          </motion.div>
          <motion.h2 variants={itemVariants} className="section-title">
            Some Things I've Built
          </motion.h2>

          <div className="projects-grid">
            {projects.map((project, i) => (
              <motion.div key={i} variants={itemVariants} className="project-card glass-card">
                <div className="project-top">
                  <div className="project-icons">
                    <FiFolder className="folder-icon" />
                    <div className="project-links">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub Link">
                          <FiGithub />
                        </a>
                      )}
                      {project.external && (
                        <a href={project.external} target="_blank" rel="noreferrer" aria-label="External Link">
                          <FiExternalLink />
                        </a>
                      )}
                    </div>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <div className="project-desc">
                    <p>{project.description}</p>
                  </div>
                </div>
                <div className="project-bottom">
                  <ul className="project-tech-list">
                    {project.tags.map((tag, ti) => (
                      <li key={ti}>{tag}</li>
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

export default Projects;
