import { useState } from 'react'
import styles from './AddProjectForm.module.css'

function AddProjectForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    const trimmedTitle = title.trim()
    if (!trimmedTitle) return

    onAdd({
      title: trimmedTitle,
      description: description.trim(),
    })

    setTitle('')
    setDescription('')
  }

  return (
    <section className={styles.section}>
      <h2>Add Task</h2>

      <form onSubmit={handleSubmit} className={styles.form}>
        <label htmlFor="field-title">Title</label>
        <input
          id="field-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          data-element-id="field-title"
        />

        <label htmlFor="field-description">Description</label>
        <textarea
          id="field-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          data-element-id="field-description"
        />

        <button type="submit" data-element-id="btn-add" className={styles.btn}>
          Add
        </button>
      </form>
    </section>
  )
}

export default AddProjectForm