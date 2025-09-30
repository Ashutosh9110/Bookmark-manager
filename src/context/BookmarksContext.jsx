import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'bookmarks'

const BookmarksContext = createContext(null)

export function BookmarksProvider({ children }) {
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks))
    } catch {
      /* noop */
    }
  }, [bookmarks])

  const addBookmark = (bookmark) => {
    const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now())
    setBookmarks((prev) => [{ id, ...bookmark }, ...prev])
  }

  const updateBookmark = (id, updates) => {
    setBookmarks((prev) => prev.map((b) => (b.id === id ? { ...b, ...updates } : b)))
  }

  const deleteBookmark = (id) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id))
  }

  const value = useMemo(
    () => ({ bookmarks, addBookmark, updateBookmark, deleteBookmark }),
    [bookmarks]
  )

  return (
    <BookmarksContext.Provider value={value}>{children}</BookmarksContext.Provider>
  )
}

export function useBookmarks() {
  const ctx = useContext(BookmarksContext)
  if (!ctx) throw new Error('useBookmarks must be used within BookmarksProvider')
  return ctx
}


