const variants = {
  primary: {
    background: '#C9A84C',
    color: '#08080F',
    border: 'none',
  },
  ghost: {
    background: 'transparent',
    color: '#888',
    border: '1px solid #222230',
  },
  danger: {
    background: 'transparent',
    color: '#EF6B6B',
    border: '1px solid #EF6B6B33',
  },
}

export function Button({ children, variant = 'primary', onClick, disabled, style = {}, ...props }) {
  const base = variants[variant] || variants.primary
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...base,
        padding: '9px 18px',
        fontSize: 11,
        letterSpacing: 1.5,
        textTransform: 'uppercase',
        fontFamily: 'inherit',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'opacity 0.2s',
        fontWeight: variant === 'primary' ? 700 : 400,
        ...style,
      }}
      onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.opacity = '0.8' }}
      onMouseLeave={(e) => { if (!disabled) e.currentTarget.style.opacity = '1' }}
      {...props}
    >
      {children}
    </button>
  )
}
