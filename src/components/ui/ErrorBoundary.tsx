import { Component, type ErrorInfo, type ReactNode } from "react";
import ErrorMessage from "./ErrorMessage";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/** Catches rendering errors so a bug in one page cannot blank the whole app. */
export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Unhandled rendering error:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorMessage
          title="This page could not be displayed"
          message="An unexpected error occurred. Please try again or go back to the home page."
          onRetry={() => this.setState({ hasError: false })}
        />
      );
    }
    return this.props.children;
  }
}