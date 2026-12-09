import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { queryClient } from "./api/queryClient";

import { AuthProvider } from "./contexts/AuthContext";

// Route guards
import { ProtectedRoute } from "./components/general/ProtectedRoute";
import { PublicRoute } from "./components/general/PublicRoute";
import { SharedRoute } from "./components/general/SharedRoute";

// Public (Unauthenticated) Pages
import { LoginPage } from "./pages/general/LoginPage";
import { RegisterCandidatePage } from "./pages/general/RegisterCandidatePage";
import { RegisterVoterPage } from "./pages/general/RegisterVoterPage";

// Shared Pages
import { AboutPage } from "./pages/general/AboutPage";
import { ActiveElectionPage } from "./pages/general/ActiveElectionPage";
import { ActivePollPage } from "./pages/general/ActivePollPage";
import { CandidateProfilePage } from "./pages/general/CandidateProfilePage";
import { ElectionCandidatesPage } from "./pages/general/ElectionCandidatesPage";
import { ElectionResultsPage } from "./pages/general/ElectionResultsPage";
import { ElectionsListPage } from "./pages/general/ElectionsListPage";
import { ElectionVoteLogsPage } from "./pages/general/ElectionVoteLogsPage";
import { PollResultsPage } from "./pages/general/PollResultsPage";
import { PollsListPage } from "./pages/general/PollsListPage";
import { PollVoteLogsPage } from "./pages/general/PollVoteLogsPage";

// Admin Pages
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { CreateElectionPage } from "./pages/admin/CreateElectionPage";
import { CreatePollPage } from "./pages/admin/CreatePollPage";
import { ManageElectionsPage } from "./pages/admin/ManageElectionsPage";
import { ManagePollsPage } from "./pages/admin/ManagePollsPage";
import { SystemAuditLogsPage } from "./pages/admin/SystemAuditLogsPage";

// Voter Pages
import { VoteInElectionPage } from "./pages/voters/VoteInElectionPage";
import { VoteInPollPage } from "./pages/voters/VoteInPollPage";
import { VoterDashboardPage } from "./pages/voters/VoterDashboardPage";

// Candidate Pages
import { CandidateDashboardPage } from "./pages/candidates/CandidateDashboardPage";
import { CreateCandidateProfilePage } from "./pages/candidates/CreateCandidateProfilePage";

export function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            {/* Shared Routes (both authenticated & unauthenticated; layout adapts) */}
            <Route element={<SharedRoute />}>
              <Route path="/about" element={<AboutPage />} />

              {/* Elections (Shared) */}
              <Route path="/elections" element={<ElectionsListPage />} />
              <Route
                path="/elections/active"
                element={<ActiveElectionPage />}
              />
              <Route
                path="/elections/candidates"
                element={<ElectionCandidatesPage />}
              />
              <Route
                path="/elections/:electionId/candidates"
                element={<ElectionCandidatesPage />}
              />
              <Route
                path="/elections/profiles"
                element={<CandidateProfilePage />}
              />
              <Route
                path="/elections/:electionId/profiles/:candidateId"
                element={<CandidateProfilePage />}
              />
              <Route
                path="/elections/vote-logs"
                element={<ElectionVoteLogsPage />}
              />
              <Route
                path="/elections/:electionId/vote-logs"
                element={<ElectionVoteLogsPage />}
              />
              <Route
                path="/elections/results"
                element={<ElectionResultsPage />}
              />
              <Route
                path="/elections/:electionId/results"
                element={<ElectionResultsPage />}
              />

              {/* Polls (Shared) */}
              <Route path="/polls" element={<PollsListPage />} />
              <Route path="/polls/active" element={<ActivePollPage />} />
              <Route path="/polls/vote-logs" element={<PollVoteLogsPage />} />
              <Route
                path="/polls/:pollId/vote-logs"
                element={<PollVoteLogsPage />}
              />
              <Route path="/polls/results" element={<PollResultsPage />} />
              <Route
                path="/polls/:pollId/results"
                element={<PollResultsPage />}
              />
            </Route>

            {/* Public Routes (unauthenticated only; logged-in users bounce to ROLE_HOME) */}
            <Route element={<PublicRoute />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register/voter" element={<RegisterVoterPage />} />
              <Route
                path="/register/candidate"
                element={<RegisterCandidatePage />}
              />
            </Route>

            {/* Protected Routes — Admin */}
            <Route element={<ProtectedRoute allowedRoles={["Admin"]} />}>
              <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
              <Route
                path="/admin/elections"
                element={<ManageElectionsPage />}
              />
              <Route
                path="/admin/elections/create"
                element={<CreateElectionPage />}
              />
              <Route path="/admin/polls" element={<ManagePollsPage />} />
              <Route path="/admin/polls/create" element={<CreatePollPage />} />
              <Route
                path="/admin/audit-logs"
                element={<SystemAuditLogsPage />}
              />
            </Route>

            {/* Protected Routes — Voter */}
            <Route element={<ProtectedRoute allowedRoles={["Voter"]} />}>
              <Route path="/voter/dashboard" element={<VoterDashboardPage />} />
              <Route
                path="/voter/elections/vote"
                element={<VoteInElectionPage />}
              />
              <Route
                path="/voter/elections/:electionId/vote"
                element={<VoteInElectionPage />}
              />
              <Route path="/voter/polls/vote" element={<VoteInPollPage />} />
              <Route
                path="/voter/polls/:pollId/vote"
                element={<VoteInPollPage />}
              />
            </Route>

            {/* Protected Routes — Candidate */}
            <Route element={<ProtectedRoute allowedRoles={["Candidate"]} />}>
              <Route
                path="/candidate/dashboard"
                element={<CandidateDashboardPage />}
              />
              <Route
                path="/candidate/elections/profile/create"
                element={<CreateCandidateProfilePage />}
              />
              <Route
                path="/candidate/elections/:electionId/profile/create"
                element={<CreateCandidateProfilePage />}
              />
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
