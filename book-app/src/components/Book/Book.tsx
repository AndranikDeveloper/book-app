import styles from './Book.module.css'
import { Book as BookType } from '../../types/Book'

interface BookProps {
  book: BookType
}

const Book = ({ book }: BookProps) => {
  return (
    <div className={styles.card}>
      <img
        src={book.image}
        alt={book.title}
        className={styles.image}
      />
      <div className={styles.content}>
        <h3 className={styles.title}>{book.title}</h3>
        <p className={styles.description}>{book.description}</p>
      </div>
    </div>
  )
}

export default Book
