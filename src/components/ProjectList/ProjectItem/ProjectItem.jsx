import styles from './ProjectItem.module.css'

function XPlaceholder() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <line x1="4" y1="4" x2="20" y2="20" />
      <line x1="20" y1="4" x2="4" y2="20" />
      <rect x="2" y="2" width="20" height="20" rx="2" />
    </svg>
  )
}

function ProjectItem({ project }) {
  return (
    <div className={styles.item}>
      <div className={styles.thumb}>
        {project.imageUrl ? (
          <img src={project.imageUrl} alt="" className={styles.img} />
        ) : (
          <span aria-hidden="true">🖼️</span>
        )}
      </div>

      <div className={styles.info}>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </div>
  )
}

export default ProjectItem


