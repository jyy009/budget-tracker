import { Home } from "./components/Home";
import { ExpenseProvider } from "./context/ExpenseContext";
import { Login } from "./components/Login";
import { SignUp } from "./components/Signup";
import { Routes, Route } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./context/AuthContext";



export const App = () => {
  const ProtectedRoute = ({ children }) => {
    const { token } = useAuth();
    return token ? children : <Navigate to="/login" />;
  };

  return (
    <AuthProvider>
      <ExpenseProvider>
        
        <Routes>
          <Route path="/" element={<Navigate to="/signup" />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
        </Routes>
      </ExpenseProvider>
    </AuthProvider>
  );
};
