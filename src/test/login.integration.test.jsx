import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { AuthProvider, useAuth } from "../context/AppContext";

/**
 * Integration Test for Login Flow
 * Tests the complete user authentication flow with UI interaction
 */

// Test component that uses auth
function TestLoginComponent() {
  const { user, isAuthenticated, login, logout, isLoading } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim()) {
      setError("All fields required");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Invalid email");
      return;
    }

    await login(email, name);
  };

  return (
    <div>
      {isAuthenticated ? (
        <div data-testid="auth-success">
          <p data-testid="user-name">{user?.name}</p>
          <p data-testid="user-email">{user?.email}</p>
          <button onClick={logout} data-testid="logout-btn">
            Logout
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} data-testid="login-form">
          {error && <p data-testid="error-msg">{error}</p>}

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            data-testid="name-input"
          />

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            data-testid="email-input"
          />

          <button
            type="submit"
            disabled={isLoading}
            data-testid="submit-btn"
          >
            {isLoading ? "Signing In..." : "Sign In"}
          </button>
        </form>
      )}
    </div>
  );
}

describe("Login Flow Integration Tests", () => {
  it("should display login form initially", () => {
    render(
      <AuthProvider>
        <TestLoginComponent />
      </AuthProvider>
    );

    expect(screen.getByTestId("login-form")).toBeInTheDocument();
    expect(screen.getByTestId("name-input")).toBeInTheDocument();
    expect(screen.getByTestId("email-input")).toBeInTheDocument();
    expect(screen.getByTestId("submit-btn")).toBeInTheDocument();
  });

  it("should show error when submitting empty form", async () => {
    render(
      <AuthProvider>
        <TestLoginComponent />
      </AuthProvider>
    );

    const submitBtn = screen.getByTestId("submit-btn");
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByTestId("error-msg")).toHaveTextContent(
        "All fields required"
      );
    });
  });

  it("should show error for invalid email", async () => {
    render(
      <AuthProvider>
        <TestLoginComponent />
      </AuthProvider>
    );

    const nameInput = screen.getByTestId("name-input");
    const emailInput = screen.getByTestId("email-input");
    const submitBtn = screen.getByTestId("submit-btn");

    fireEvent.change(nameInput, { target: { value: "John Doe" } });
    fireEvent.change(emailInput, { target: { value: "invalid-email" } });
    fireEvent.click(submitBtn);

    // Should remain on login form, not proceed to auth success
    await waitFor(() => {
      expect(screen.getByTestId("login-form")).toBeInTheDocument();
      expect(screen.queryByTestId("auth-success")).not.toBeInTheDocument();
    });
  });

  it("should successfully login with valid credentials", async () => {
    render(
      <AuthProvider>
        <TestLoginComponent />
      </AuthProvider>
    );

    const nameInput = screen.getByTestId("name-input");
    const emailInput = screen.getByTestId("email-input");
    const submitBtn = screen.getByTestId("submit-btn");

    fireEvent.change(nameInput, { target: { value: "John Doe" } });
    fireEvent.change(emailInput, { target: { value: "john@example.com" } });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByTestId("auth-success")).toBeInTheDocument();
      expect(screen.getByTestId("user-name")).toHaveTextContent("John Doe");
      expect(screen.getByTestId("user-email")).toHaveTextContent(
        "john@example.com"
      );
    });
  });

  it("should show logout button when logged in", async () => {
    render(
      <AuthProvider>
        <TestLoginComponent />
      </AuthProvider>
    );

    const nameInput = screen.getByTestId("name-input");
    const emailInput = screen.getByTestId("email-input");
    const submitBtn = screen.getByTestId("submit-btn");

    fireEvent.change(nameInput, { target: { value: "Jane Smith" } });
    fireEvent.change(emailInput, { target: { value: "jane@example.com" } });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByTestId("logout-btn")).toBeInTheDocument();
    });
  });

  it("should logout and show login form again", async () => {
    render(
      <AuthProvider>
        <TestLoginComponent />
      </AuthProvider>
    );

    // Login first
    const nameInput = screen.getByTestId("name-input");
    const emailInput = screen.getByTestId("email-input");
    const submitBtn = screen.getByTestId("submit-btn");

    fireEvent.change(nameInput, { target: { value: "John Doe" } });
    fireEvent.change(emailInput, { target: { value: "john@example.com" } });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByTestId("logout-btn")).toBeInTheDocument();
    });

    // Logout
    const logoutBtn = screen.getByTestId("logout-btn");
    fireEvent.click(logoutBtn);

    await waitFor(() => {
      expect(screen.getByTestId("login-form")).toBeInTheDocument();
    });
  });

  it("should validate name field is not empty", async () => {
    render(
      <AuthProvider>
        <TestLoginComponent />
      </AuthProvider>
    );

    const emailInput = screen.getByTestId("email-input");
    const submitBtn = screen.getByTestId("submit-btn");

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByTestId("error-msg")).toHaveTextContent(
        "All fields required"
      );
    });
  });

  it("should validate email field is not empty", async () => {
    render(
      <AuthProvider>
        <TestLoginComponent />
      </AuthProvider>
    );

    const nameInput = screen.getByTestId("name-input");
    const submitBtn = screen.getByTestId("submit-btn");

    fireEvent.change(nameInput, { target: { value: "John Doe" } });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByTestId("error-msg")).toHaveTextContent(
        "All fields required"
      );
    });
  });
});
