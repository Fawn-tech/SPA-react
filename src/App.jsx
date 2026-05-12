import { useState } from 'react'

import styles from './App.module.css'

import PageHeader from './components/PageHeader/PageHeader'
import AddProjectForm from './components/AddProjectForm/AddProjectForm'
import ProjectList from './components/ProjectList/ProjectList'

const makeId = () => {
  // Prefer browser crypto when available; avoid importing Node's `crypto`.
  if (
    typeof globalThis !== 'undefined' &&
    globalThis.crypto &&
    typeof globalThis.crypto.randomUUID === 'function'
  ) {
    return globalThis.crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

const seedProjects = [
  {
    id: makeId(),
    title: 'Sample Project',
    description: 'A short description of what this project does.',
    tech: ['React', 'CSS'],
    link: 'https://example.com',
    status: 'In Progress',
    createdAt: new Date().toISOString(),
  },
  {
    id: makeId(),
    title: 'Another Project',
    description: 'What problem it solves and why it matters.',
    tech: ['JavaScript'],
    link: 'https://example.com',
    status: 'Completed',
    createdAt: new Date().toISOString(),
  },
]

function App() {
  const [projects, setProjects] = useState(seedProjects)
  const [searchQuery, setSearchQuery] = useState('')

  const handleAdd = (project) => {
    setProjects((prev) => [{ id: makeId(), ...project }, ...prev])
  }

  return (
    <div className={styles.page}>
      <PageHeader />

      <div className={styles.grid}>
        <AddProjectForm onAdd={handleAdd} />
        <ProjectList
          projects={projects}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      </div>
    </div>
  )
}


export default App

