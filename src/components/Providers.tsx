"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { useKalshiWS } from "@/hooks/useKalshiWS";

function WSConnector() {
  // This hook maintains the global WebSocket connection
  useKalshiWS();
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30 * 1000,
            retry: 2,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <WSConnector />
      {children}
    </QueryClientProvider>
  );
}
