import "./index.css";
import AuthRoutes from "./routes/AuthRoutes";
import PrivateRoutes from "./routes/PrivateRoutes";
import PublicRoutes from "./routes/PublicRoutes";
import DashboardRoutes from "./routes/DashboardRoutes";
import { BrowserRouter as Router } from "react-router-dom";

function App() {
  return (
    <>
      <Router>
        <PublicRoutes />
        <AuthRoutes />
        <PrivateRoutes />
        <DashboardRoutes />
      </Router>
    </>
  );
}

export default App;
