import { QueryClient, QueryCache, MutationCache } from "@tanstack/react-query";
import type { AppError } from "./api";

const handleCookieExpired = (error: AppError) => {
  const appError = error;
  if (appError?.status !== 401) return;

  queryClient.setQueryData(["auth", "me"], null);
  queryClient.clear();
};

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      // Ignore the initial /auth/me check when unauthenticated
      if (query.queryKey[0] === "auth") return;
      handleCookieExpired(error);
    },
  }),
  mutationCache: new MutationCache({
    onError: (error) => {
      handleCookieExpired(error);
    },
  }),
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
      refetchOnMount: true,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});

// TypeScript only: declare the global type
declare global {
  interface Window {
    __TANSTACK_QUERY_CLIENT__: import("@tanstack/query-core").QueryClient;
  }
}

// Expose the client on window (for devtools / debugging)
window.__TANSTACK_QUERY_CLIENT__ = queryClient;
