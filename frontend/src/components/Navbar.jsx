import { Title } from "../atoms/Title";
import { Button } from "../atoms/Button";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  return (
    <header>
      <Title text="Budget Tracker" />

      <nav aria-label="Main navigation">
        <ul>
          <li>
            <Button onClick={handleLogout} text="Log out" />
          </li>
        </ul>
      </nav>
    </header>
  );
};
