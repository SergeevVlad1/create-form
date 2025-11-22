import "./App.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Test } from "./components/test/test";

function App() {
  const queryClient = new QueryClient();
  return <QueryClientProvider client={queryClient}>
    <Test />
  </QueryClientProvider>;
}

export default App;
