import { useContext } from "react";
import Login from "./components/Login";
import Upload from "./components/Upload";
import QueryBox from "./components/QueryBox";
import { AuthContext, AuthProvider } from "./context/AuthContext";
import "./App.css";

function AppContent() {
  const { user, logout } = useContext(AuthContext);

  if (!user) return <Login />;

  return (
    <div className="app-root">
      <div className="app-container">
        <button className="logout-btn" onClick={logout}>Logout</button>
        <h1>Document Search Bot</h1>
        <div className="upload-section">
          <Upload />
        </div>
        <div className="query-section">
          <QueryBox />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;