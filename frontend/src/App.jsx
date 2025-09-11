import { Toaster } from "react-hot-toast";
import AppRoutes from "./routes";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Toaster globally available for toast notifications */}
      <Toaster position="top-right" reverseOrder={false} />

      <AppRoutes />
    </div>
  );
}

export default App;
