import { Header } from "./components/Header";
import { ExpenseProvider } from "./context/ExpenseContext";

// Modal.setAppElement("#root");

export const App = () => {
  return (
    <ExpenseProvider>
      <Header />
    </ExpenseProvider>
  );
};
