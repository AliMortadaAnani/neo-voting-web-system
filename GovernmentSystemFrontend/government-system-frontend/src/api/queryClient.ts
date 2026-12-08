import { QueryClient, QueryCache, MutationCache } from "@tanstack/react-query";
import type { AppError } from "./api";

//garantees that if the cookie is expired, we will clear the query cache and set the user to null
const handleCookieExpired = (error: AppError) => {
  if (error?.status !== 401) return;
  queryClient.setQueryData(["auth", "me"], null); //make all subscribers to this query (protected routes) re-render and redirect to login page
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
      refetchOnWindowFocus: false,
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
