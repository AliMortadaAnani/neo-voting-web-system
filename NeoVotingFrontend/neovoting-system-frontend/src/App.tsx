import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

// Route guards
import { ProtectedRoute } from "./components/general/ProtectedRoute";
import { PublicRoute } from "./components/general/PublicRoute";

// page imports
import { LoginPage } from "./pages/general/LoginPage";
import { AdminPage } from "./pages/admin/AdminPage";
import { CandidatePage } from "./pages/candidates/CandidatePage";
import { VoterPage } from "./pages/voters/VoterPage";
import { AboutPage } from "./pages/general/AboutPage";
import { AuthProvider } from "./contexts/AuthContext";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

export function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/about" replace />} />
            <Route path="/about" element={<AboutPage />} />

            {/* Public Routes */}
            <Route element={<PublicRoute />}>
              <Route path="/login" element={<LoginPage />} />
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route path="/candidates" element={<CandidatePage />} />
              <Route path="/voters" element={<VoterPage />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["Admin"]} />}>
              <Route path="/admin" element={<AdminPage />} />
            </Route>

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/about" replace />} />
          </Routes>
        </BrowserRouter>

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 1000, // default to 1 second for all
          }}
        />
      </QueryClientProvider>
    </AuthProvider>
  );
}

export default App;
