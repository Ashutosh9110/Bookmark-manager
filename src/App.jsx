import { useState } from 'react'
import './App.css'
import { BookmarksProvider, useBookmarks } from './context/BookmarksContext'
import BookmarkModal from './components/BookmarkModal'
import BookmarkCard from './components/BookmarkCard'

function BookmarksPage() {
  const { bookmarks, addBookmark, updateBookmark, deleteBookmark } = useBookmarks()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  const openAdd = () => {
    setEditing(null)
    setIsModalOpen(true)
  }

  const openEdit = (bookmark) => {
    setEditing(bookmark)
    setIsModalOpen(true)
  }

  const handleSubmit = (data) => {
    if (editing) {
      updateBookmark(editing.id, data)
    } else {
      addBookmark(data)
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Bookmark Manager</h1>
        <button className="btn primary" onClick={openAdd}>Add New</button>
      </header>
      {bookmarks.length === 0 ? (
        <div className="empty">
          <p>No bookmarks yet. Click "Add New" to create your first one.</p>
        </div>
      ) : (
        <div className="grid">
          {bookmarks.map((b) => (
            <BookmarkCard key={b.id} bookmark={b} onEdit={openEdit} onDelete={deleteBookmark} />
          ))}
        </div>
      )}
      <BookmarkModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editing}
      />
    </div>
  )
}

function App() {
  return (
    <BookmarksProvider>
      <BookmarksPage />
    </BookmarksProvider>
  )
}

export default App
