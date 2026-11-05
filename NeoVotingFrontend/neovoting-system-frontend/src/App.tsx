import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster, toast } from "react-hot-toast";
import { AuthProvider } from "./contexts/AuthContext";
import { useAuth } from "./hooks/useAuth";
import {
  testAdminEndpoint,
  testVoterEndpoint,
  testCandidateEndpoint,
} from "./services/auth.services";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false },
  },
});

function AuthDemo() {
  const {
    user,
    role,
    isAuthenticated,
    login,
    isLoggingIn,
    logout,
    isLoggingOut,
  } = useAuth();

  // Local form state
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [testResult, setTestResult] = useState<string>("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(
      { userName, password },
      {
        onSuccess: () => {
          setUserName("");
          setPassword("");
          setTestResult("");
        },
      },
    );
  };

  const handleTest = async (
    testFn: () => Promise<string>,
    endpointName: string,
  ) => {
    try {
      setTestResult("Calling " + endpointName + "...");
      const message = await testFn();
      setTestResult(`SUCCESS: ${message}`);
      toast.success(message);
    } catch (err: any) {
      setTestResult(`FAILED: ${err.message || "Forbidden"}`);
    }
  };

  // 1. UN趋AUTHENTICATED VIEW
  if (!isAuthenticated) {
    return (
      <div
        style={{
          maxWidth: 400,
          margin: "60px auto",
          padding: 24,
          border: "1px solid #ccc",
          borderRadius: 8,
          fontFamily: "sans-serif",
        }}
      >
        <h2>NeoVoting Login</h2>
        <form
          onSubmit={handleLogin}
          style={{ display: "flex", flexDirection: "column", gap: 12 }}
        >
          <div>
            <label style={{ display: "block", marginBottom: 4 }}>
              Username:
            </label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="e.g. admin"
              required
              style={{ width: "100%", padding: 8, boxSizing: "border-box" }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: 4 }}>
              Password:
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="password"
              required
              style={{ width: "100%", padding: 8, boxSizing: "border-box" }}
            />
          </div>

          <button
            type="submit"
            disabled={isLoggingIn}
            style={{
              padding: "10px 16px",
              cursor: isLoggingIn ? "not-allowed" : "pointer",
            }}
          >
            {isLoggingIn ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    );
  }

  // 2. AUTHENTICATED VIEW (Role Portal)
  return (
    <div
      style={{
        maxWidth: 500,
        margin: "60px auto",
        padding: 24,
        border: "1px solid #4CAF50",
        borderRadius: 8,
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>Session Active</h2>
        <button
          onClick={() => logout()}
          disabled={isLoggingOut}
          style={{
            padding: "6px 12px",
            background: "#f44336",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          {isLoggingOut ? "Logging out..." : "Logout"}
        </button>
      </div>

      {/* Decoded Claims from Context */}
      <div
        style={{
          background: "#f9f9f9",
          padding: 12,
          borderRadius: 6,
          margin: "16px 0",
        }}
      >
        <p>
          <strong>Username:</strong> {user?.username}
        </p>
        <p>
          <strong>Role:</strong>{" "}
          <span style={{ color: "blue", fontWeight: "bold" }}>{role}</span>
        </p>
        <p>
          <strong>User ID:</strong> {user?.appUserId}
        </p>
        {user?.accountId && (
          <p>
            <strong>Account ID:</strong> {user.accountId}
          </p>
        )}
      </div>

      {/* Role-Based Test Actions */}
      <h3>Test Authorization Endpoints</h3>
      <p style={{ fontSize: 13, color: "#666" }}>
        Click your matching role to see 200 OK. Click another role to verify 403
        Forbidden.
      </p>

      <div
        style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16 }}
      >
        <button
          onClick={() => handleTest(testAdminEndpoint, "/Auth/test-admin")}
          style={{ padding: "8px 12px", cursor: "pointer" }}
        >
          Test Admin
        </button>

        <button
          onClick={() => handleTest(testVoterEndpoint, "/Auth/test-voter")}
          style={{ padding: "8px 12px", cursor: "pointer" }}
        >
          Test Voter
        </button>

        <button
          onClick={() =>
            handleTest(testCandidateEndpoint, "/Auth/test-candidate")
          }
          style={{ padding: "8px 12px", cursor: "pointer" }}
        >
          Test Candidate
        </button>
      </div>

      {/* Server Response Display */}
      {testResult && (
        <div
          style={{
            padding: 12,
            borderRadius: 6,
            background: testResult.startsWith("SUCCESS")
              ? "#e8f5e9"
              : "#ffebee",
            color: testResult.startsWith("SUCCESS") ? "#2e7d32" : "#c62828",
            fontFamily: "monospace",
          }}
        >
          {testResult}
        </div>
      )}
    </div>
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <AuthDemo />
        <Toaster position="top-right" />
      </AuthProvider>
    </QueryClientProvider>
  );
}
//check logout behavior

export default App;
