import { useState } from 'react'
import styles from './App.module.css'
import { Book } from './types/Book'
import Header from './components/Header/Header'
import BookList from './components/BookList/BookList'
import AddBookForm from './components/AddBookForm/AddBookForm'

function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [showForm, setShowForm] = useState(false)

  const handleAddBook = (newBook: Omit<Book, 'id'>) => {
    const book: Book = {
      ...newBook,
      id: Date.now().toString()
    }
    setBooks([...books, book])
    setShowForm(false)
  }

  const toggleForm = () => {
    setShowForm(!showForm)
  }

  return (
    <div className={styles.app}>
      <Header onAddBook={toggleForm} isFormOpen={showForm} />
      <div className={styles.container}>
        {showForm && <AddBookForm onAddBook={handleAddBook} />}
        <BookList books={books} />
      </div>
    </div>
  )
}

export default App
