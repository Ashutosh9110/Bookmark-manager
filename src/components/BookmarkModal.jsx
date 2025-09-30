import { useEffect, useRef, useState } from 'react'

export default function BookmarkModal({ isOpen, onClose, onSubmit, initialData }) {
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')
  const dialogRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setTitle(initialData?.title || '')
      setUrl(initialData?.url || '')
      setError('')
      dialogRef.current?.showModal()
    } else {
      dialogRef.current?.close()
    }
  }, [isOpen, initialData])

  const validateUrl = (value) => {
    try {
      const parsed = new URL(value)
      return parsed.protocol === 'http:' || parsed.protocol === 'https:'
    } catch {
      return false
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) {
      setError('Please enter a title')
      return
    }
    if (!validateUrl(url)) {
      setError('Please enter a valid URL starting with http or https')
      return
    }
    onSubmit({ title: title.trim(), url: url.trim() })
    onClose()
  }

  return (
    <dialog ref={dialogRef} className="modal">
      <form method="dialog" className="modal-box" onSubmit={handleSubmit}>
        <h3 className="modal-title">{initialData ? 'Update Bookmark' : 'Add New Bookmark'}</h3>
        <div className="form-control">
          <label>Website Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. MDN Web Docs"
          />
        </div>
        <div className="form-control">
          <label>Website URL</label>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://developer.mozilla.org"
          />
        </div>
        {error && <p className="error-text">{error}</p>}
        <div className="modal-actions">
          <button type="button" className="btn ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn primary">{initialData ? 'Update' : 'Add'}</button>
        </div>
      </form>
    </dialog>
  )
}


