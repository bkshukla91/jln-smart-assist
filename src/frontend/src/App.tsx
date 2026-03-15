import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppProvider, useApp } from "./context/AppContext";
import { AdminPage } from "./pages/AdminPage";
import { ChatbotPage } from "./pages/ChatbotPage";
import { DepartmentsPage } from "./pages/DepartmentsPage";
import { HomePage } from "./pages/HomePage";
import { MapPage } from "./pages/MapPage";
import { TokenConfirmPage } from "./pages/TokenConfirmPage";
import { TokenPage } from "./pages/TokenPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 30_000 },
  },
});

function AppContent() {
  const { view } = useApp();

  // Admin route
  if (window.location.pathname === "/admin") {
    return <AdminPage />;
  }

  switch (view) {
    case "chatbot":
      return <ChatbotPage />;
    case "departments":
      return <DepartmentsPage />;
    case "map":
      return <MapPage />;
    case "token":
      return <TokenPage />;
    case "token-confirm":
      return <TokenConfirmPage />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </QueryClientProvider>
  );
}
