import { createContext, useContext, useState, type ReactNode } from "react";
import { type UserClaims } from "../types/common.types";
import { decodeUser } from "../utils/jwt";
import { clearAccessToken, getAccessToken } from "../utils/token";

export type AuthContextType = {
  user: UserClaims | null;
  setUser: (user: UserClaims | null) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // Load directly and synchronously from localStorage on mount (no render flicker or delays)
  const [user, setUser] = useState<UserClaims | null>(() => {
    const token = getAccessToken();
    if (!token) return null;

    const claims = decodeUser(token);
    // If token is invalid or missing a role, wipe and start as null
    if (!claims?.role) {
      clearAccessToken();
      return null;
    }

    return claims;
  });

  // State is ready immediately on mount

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

// Internal consumer hook
export const useAuthContext = () => {
  const context = useContext(AuthContext); // undefined means the hook is being used outside of the provider(so not all components were wrapped in the provider - we dont want that).
  if (!context) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
};
