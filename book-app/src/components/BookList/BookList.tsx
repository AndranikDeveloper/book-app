import styles from './BookList.module.css'
import { Book as BookType } from '../../types/Book'
import Book from '../Book/Book'

interface BookListProps {
  books: BookType[]
}

const BookList = ({ books }: BookListProps) => {
  if (books.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>📖</div>
        <p className={styles.emptyText}>No books yet. Add your first book!</p>
      </div>
    )
  }

  return (
    <div className={styles.grid}>
      {books.map((book) => (
        <Book key={book.id} book={book} />
      ))}
    </div>
  )
}

export default BookList
