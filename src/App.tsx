import HomePage from "./pages/HomePage";
import { EmployeeProvider } from "./providers/EmployeeProvider";

function App() {
  return (
    <EmployeeProvider>
      <HomePage />
    </EmployeeProvider>
  );
}

export default App;
