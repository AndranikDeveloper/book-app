import styles from './Header.module.css'

interface HeaderProps {
  onAddBook: () => void
  isFormOpen: boolean
}

const Header = ({ onAddBook, isFormOpen }: HeaderProps) => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <h1 className={styles.title}>📚 Book Collection</h1>
        <button
          onClick={onAddBook}
          className={`${styles.button} ${isFormOpen ? styles.cancel : styles.add}`}
        >
          {isFormOpen ? '✕ Cancel' : '+ Add Book'}
        </button>
      </div>
    </header>
  )
}

export default Header
