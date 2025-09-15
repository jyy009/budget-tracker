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
    <section className="flex flex-col mx-auto font-[urbanist] px-6 max-w-sm mt-8 gap-6">
      <header className="flex justify-between items-end max-w-md py-4 border-b border-gray-300">
        <Title text="Budget Tracker" className="m-0 w-50" />
        <nav aria-label="Main navigation">
          <a
            onClick={handleLogout}
            text="Log out"
            section="text-amber-700 font-medium underline cursor-pointer hover:text-amber-900 transition-colors whitespace-nowrap"
          >
            Log out
          </a>
        </nav>
      </header>
    </section>
  );
};
