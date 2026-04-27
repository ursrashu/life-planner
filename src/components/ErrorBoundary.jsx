import { Component } from 'react'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: '100vh', background: '#08080F', color: '#E8E4DC', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Georgia, serif' }}>
          <div style={{ textAlign: 'center', maxWidth: 400 }}>
            <div style={{ fontSize: 32, marginBottom: 16 }}>⚠</div>
            <h2 style={{ fontWeight: 400, color: '#EF6B6B', marginBottom: 8 }}>Something went wrong</h2>
            <p style={{ color: '#555', fontSize: 13, marginBottom: 24 }}>
              {this.state.error?.message || 'An unexpected error occurred.'}
            </p>
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              style={{ background: '#C9A84C', border: 'none', color: '#08080F', padding: '10px 24px', fontSize: 12, letterSpacing: 2, cursor: 'pointer', fontFamily: 'inherit' }}
            >
              TRY AGAIN
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
