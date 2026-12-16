import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <main
          className="page-shell"
          style={{
            minHeight: "60vh",
            display: "grid",
            alignContent: "center",
            gap: "16px",
          }}
        >
          <h1 style={{ fontSize: "clamp(2rem, 6vw, 4rem)" }}>
            Something went wrong
          </h1>
          <p style={{ color: "#80564e", maxWidth: "500px" }}>
            An unexpected error occurred while rendering this page. You can try
            again or go back to the home page.
          </p>
          {this.state.error && (
            <pre
              style={{
                padding: "12px",
                background: "#fff8f4",
                border: "1px solid #dfbcb4",
                borderRadius: "4px",
                fontSize: "13px",
                overflow: "auto",
                maxWidth: "100%",
                color: "#c53030",
              }}
            >
              {this.state.error.message}
            </pre>
          )}
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button
              type="button"
              className="button"
              onClick={this.handleReset}
            >
              Try again
            </button>
            <a href="/" className="button secondary">
              Go home
            </a>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
