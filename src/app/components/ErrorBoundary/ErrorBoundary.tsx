'use client';

import { Component } from 'react';
import { ErrorBoundaryProps, ErrorBoundaryState } from './ErrorBoundary.types';

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown, info: unknown) {
    console.error('ErrorBoundary caught an error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      // Allow a custom fallback via props, otherwise use our themed UI
      return (
        this.props.fallback ?? (
          <div className="bg-bg flex min-h-screen flex-col items-center justify-center p-6 text-center">
            <div className="bg-surface shadow-card w-full max-w-md rounded-2xl p-8">
              <h2 className="text-main mb-3 text-2xl font-bold">
                Something went wrong
              </h2>
              <p className="text-muted text-base">
                Please try again or refresh the page.
              </p>
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
