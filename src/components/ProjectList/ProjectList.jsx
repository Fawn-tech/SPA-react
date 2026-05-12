import { useMemo } from 'react'
import styles from './ProjectList.module.css'
import SearchBar from './SearchBar/SearchBar'
import ProjectItem from './ProjectItem/ProjectItem'

function ProjectList({ projects, searchQuery, onSearchChange }) {
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return projects

    return projects.filter((p) => {
      const title = p.title.toLowerCase()
      const description = p.description.toLowerCase()
      return title.includes(q) || description.includes(q)
    })
  }, [projects, searchQuery])

  return (
    <section className={styles.listSection}>
      <SearchBar value={searchQuery} onChange={onSearchChange} />

      {filtered.length === 0 ? (
        <div className={styles.empty}>No projects match your search.</div>
      ) : (
        filtered.map((project) => (
          <ProjectItem key={project.id} project={project} />
        ))
      )}
    </section>
  )
}

export default ProjectList