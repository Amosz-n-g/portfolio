import { PROJECTS } from '../data/portfolio'
import styles from './Projects.module.css'

function ProjectCard({ project, index }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.card}
    >
      <div className={styles.cardHeader}>
        <div className={styles.cardMeta}>
          <span className={styles.cardIndex}>{String(index + 1).padStart(2, '0')}</span>
          <span className={styles.cardStat}>{project.stat}</span>
        </div>
        <span className={styles.cardArrow}>↗</span>
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.cardName}>{project.name}</h3>
        <p className={styles.cardTagline}>{project.tagline}</p>
        <p className={styles.cardDesc}>{project.description}</p>
      </div>

      <div className={styles.cardFooter}>
        {project.stack.map(tech => (
          <span key={tech} className={styles.techTag}>{tech}</span>
        ))}
      </div>
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className="container">
        <div className="section-header">
          <span className={`label`}>PROJECTS</span>
          <div className="section-header-line" />
          <span className="section-index">[ {PROJECTS.length} REPOS ]</span>
        </div>

        <div className={styles.grid}>
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
