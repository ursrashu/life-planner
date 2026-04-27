import { useEffect } from 'react'

export function Modal({ isOpen, onClose, children, maxWidth = 500 }) {
  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: '#000000DD',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 18,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#0C0C16',
          border: '1px solid #222230',
          maxWidth,
          width: '100%',
          padding: 28,
          maxHeight: '90vh',
          overflowY: 'auto',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  )
}

export function ModalHeader({ title, onClose }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
      <h2 style={{ margin: 0, fontSize: 18, fontWeight: 400, color: '#F0EBE0' }}>{title}</h2>
      <button
        onClick={onClose}
        aria-label="Close"
        style={{ background: 'none', border: 'none', color: '#555', fontSize: 18, cursor: 'pointer' }}
      >
        ✕
      </button>
    </div>
  )
}
