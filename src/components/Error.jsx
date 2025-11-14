import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error) {
    // Update state so next render shows fallback UI
    return { hasError: true, errorMessage: error.message };
  }

  componentDidCatch(error, errorInfo) {
    // You can also log error to a service here
    console.error("Error caught by ErrorBoundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={styles.container}>
          <h2>⚠ Something went wrong.</h2>
          <p>{this.state.errorMessage}</p>
          <button onClick={() => window.location.reload()}>Reload</button>
        </div>
      );
    }

    // Normal rendering
    return this.props.children;
  }
}

const styles = {
  container: {
    padding: "20px",
    color: "#fff",
    backgroundColor: "#2a2a3b",
    borderRadius: "10px",
    textAlign: "center",
  },
};

export default ErrorBoundary;
