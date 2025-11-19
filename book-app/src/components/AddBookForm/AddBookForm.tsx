import { useState } from 'react'
import styles from './AddBookForm.module.css'
import Button from '../Button/Button'
import { Book } from '../../types/Book'

interface AddBookFormProps {
  onAddBook: (book: Omit<Book, 'id'>) => void
}

const AddBookForm = ({ onAddBook }: AddBookFormProps) => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (title && description && image) {
      onAddBook({ title, description, image })
      setTitle('')
      setDescription('')
      setImage('')
    }
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className={styles.formContainer}>
      <h2 className={styles.title}>Add New Book</h2>
      <form onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={styles.input}
            placeholder="Enter book title"
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Description:</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={styles.textarea}
            placeholder="Enter book description"
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Book Cover:</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className={styles.fileInput}
            required
          />
          {image && (
            <img
              src={image}
              alt="Preview"
              className={styles.preview}
            />
          )}
        </div>
        <Button type="submit">✓ Add Book</Button>
      </form>
    </div>
  )
}

export default AddBookForm
