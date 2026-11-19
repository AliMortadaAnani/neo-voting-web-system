import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useAuthContext } from "../contexts/AuthContext";
import { setAccessToken, clearAccessToken } from "../utils/token";
import { decodeUser } from "../utils/jwt";
import { login, logout } from "../services/auth.services";
import type { AuthResponseDTO, LoginRequestDTO } from "../types/auth.types";
import type { AppError } from "../api/api";

export const useAuth = () => {
  const { user, setUser } = useAuthContext();
  const queryClient = useQueryClient();

  // Login Mutation: Couples storage persistence + Context update
  const loginMutation = useMutation<AuthResponseDTO, AppError, LoginRequestDTO>(
    {
      mutationFn: login,
      onSuccess: (data) => {
        // 1. Update localStorage
        setAccessToken(data.accessToken);
        console.log("[useAuth] Access token saved to localStorage");

        // 2. Decode claims
        const claims = decodeUser(data.accessToken);
        console.log("[useAuth] Decoded JWT claims:", claims);

        if (!claims?.role) {
          clearAccessToken();
          setUser(null);
          throw new Error("Invalid token claims received from server.");
        }

        // 3. Update React Context
        setUser(claims);
        toast.success(`Welcome, ${claims.username}!`);
      },
      onError: (error) => {
        toast.error(error.message || "Invalid credentials");
        console.error("[useAuth] Login failed:", error);
        clearAccessToken();
        setUser(null);
      },
    },
  );

  // Logout Mutation: Couples storage clearance + Context reset + Cache wipe
  const logoutMutation = useMutation<boolean, AppError, void>({
    mutationFn: logout,
    onSuccess: () => {
      // 1. Clear localStorage
      clearAccessToken();

      // 2. Clear React Context
      setUser(null);

      // 3. Wipe all TanStack Query caches to prevent data leakage between sessions
      queryClient.clear();

      toast.success("Logged out successfully");
      console.log("[useAuth] Storage, context, and query cache cleared");
    },
    onError: (error) => {
      console.error(
        "[useAuth] Server-side logout error (local session still cleared):",
        error,
      );
      clearAccessToken();
      setUser(null);
      queryClient.clear();
    },
  });

  return {
    // Identity & Claims
    user,
    role: user?.role ?? null,
    isAuthenticated: Boolean(user?.role),

    // Login Mutation
    login: loginMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    isLoginError: loginMutation.isError,
    loginError: loginMutation.error,
    loginResponse: loginMutation.data,

    // Logout Mutation
    logout: logoutMutation.mutate,
    isLoggingOut: logoutMutation.isPending,
    isLogoutError: logoutMutation.isError,
    logoutError: logoutMutation.error,
  };
};
