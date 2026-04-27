import { forwardRef } from 'react'

export const Input = forwardRef(function Input({ label, error, style = {}, ...props }, ref) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && (
        <div style={{ fontSize: 10, color: '#555', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 7 }}>
          {label}
        </div>
      )}
      <input
        ref={ref}
        style={{
          width: '100%',
          background: '#08080F',
          border: `1px solid ${error ? '#EF6B6B' : '#222230'}`,
          color: '#E8E4DC',
          padding: '9px 12px',
          fontSize: 13,
          fontFamily: 'inherit',
          boxSizing: 'border-box',
          outline: 'none',
          colorScheme: 'dark',
          ...style,
        }}
        {...props}
      />
      {error && <div style={{ fontSize: 11, color: '#EF6B6B', marginTop: 4 }}>{error}</div>}
    </div>
  )
})

export const Textarea = forwardRef(function Textarea({ label, error, style = {}, ...props }, ref) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && (
        <div style={{ fontSize: 10, color: '#555', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 7 }}>
          {label}
        </div>
      )}
      <textarea
        ref={ref}
        rows={2}
        style={{
          width: '100%',
          background: '#08080F',
          border: `1px solid ${error ? '#EF6B6B' : '#222230'}`,
          color: '#E8E4DC',
          padding: '9px 12px',
          fontSize: 13,
          fontFamily: 'inherit',
          resize: 'vertical',
          boxSizing: 'border-box',
          outline: 'none',
          ...style,
        }}
        {...props}
      />
      {error && <div style={{ fontSize: 11, color: '#EF6B6B', marginTop: 4 }}>{error}</div>}
    </div>
  )
})
