export default function BookmarkCard({ bookmark, onEdit, onDelete }) {
  const openInNewTab = () => {
    window.open(bookmark.url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="bookmark-card">
      <div className="bookmark-main" onClick={openInNewTab} role="button" tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' ? openInNewTab() : null)}>
        <div className="favicon">
          <img src={`https://www.google.com/s2/favicons?sz=64&domain_url=${encodeURIComponent(bookmark.url)}`} alt="favicon" />
        </div>
        <div className="info">
          <h4 title={bookmark.title}>{bookmark.title}</h4>
          <p title={bookmark.url}>{bookmark.url}</p>
        </div>
      </div>
      <div className="actions">
        <button className="btn ghost" onClick={() => onEdit(bookmark)}>Edit</button>
        <button className="btn danger" onClick={() => onDelete(bookmark.id)}>Delete</button>
      </div>
    </div>
  )
}


