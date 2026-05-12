import styles from './SearchBar.module.css'

 function SearchBar({ value, onChange }) {
  return (
    <div className={styles.wrap}>
      <input
        className={styles.input}
        type="text"
        placeholder="Search Projects"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        data-element-id="search-input"
      />
    </div>
  )
}

export default SearchBar