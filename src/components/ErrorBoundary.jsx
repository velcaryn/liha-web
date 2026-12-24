import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info?.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="wrap section fault" role="alert">
          <h2>Something went wrong</h2>
          <p>Please refresh the page to try again.</p>
          <button type="button" onClick={() => window.location.reload()} className="btn btn--line">
            Refresh Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
