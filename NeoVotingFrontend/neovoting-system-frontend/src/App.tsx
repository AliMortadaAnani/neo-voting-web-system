import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

import { AuthProvider } from "./contexts/AuthContext";

// Route guards
import { ProtectedRoute } from "./components/general/ProtectedRoute";
import { PublicRoute } from "./components/general/PublicRoute";
import { SharedRoute } from "./components/general/SharedRoute";

// Pages
import { LoginPage } from "./pages/general/LoginPage";
import { AboutPage } from "./pages/general/AboutPage";
import { AdminPage } from "./pages/admin/AdminPage";
import { VoterPage } from "./pages/voters/VoterPage";
import { CandidatePage } from "./pages/candidates/CandidatePage";

import { queryClient } from "./api/queryClient";

export function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            {/* Shared Routes (both authenticated & unauthenticated; layout adapts) */}
            <Route element={<SharedRoute />}>
              <Route path="/about" element={<AboutPage />} />
            </Route>

            {/* Public Routes (unauthenticated only; logged-in users bounce to ROLE_HOME) */}
            <Route element={<PublicRoute />}>
              <Route path="/login" element={<LoginPage />} />
            </Route>

            {/* Protected Routes — Role-Based */}
            <Route element={<ProtectedRoute allowedRoles={["Admin"]} />}>
              <Route path="/admin" element={<AdminPage />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["Voter"]} />}>
              <Route path="/voter" element={<VoterPage />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["Candidate"]} />}>
              <Route path="/candidate" element={<CandidatePage />} />
            </Route>

            {/* Catch-all: /login bounces authenticated users to their ROLE_HOME */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </BrowserRouter>

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 1000,
          }}
        />
      </QueryClientProvider>
    </AuthProvider>
  );
}

export default App;
