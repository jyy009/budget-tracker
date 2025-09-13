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
    <section className="flex flex-col font-[urbanist] px-6 max-w-sm mx-auto mt-8 gap-6">
      <header className="flex items-center justify-between py-4 border-b border-gray-300">
        <Title text="Budget Tracker" className="m-0" />
        <nav aria-label="Main navigation">
          <ul className="flex items-center">
            <li>
              <Button
                onClick={handleLogout}
                text="Log out"
                section="w-20 py-3 bg-amber-600 text-white font-semibold rounded-md hover:bg-amber-700 transition-colors "
              />
            </li>
          </ul>
        </nav>
      </header>
    </section>
  );
};
