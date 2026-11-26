import { Route, Routes } from "react-router-dom";
import Office from "./components/Office";
import OfficeList from "./components/OfficeList";
import LibraryLogin from "./components/LibraryLogin";
import LibraryMain from "./components/LibraryMain";
import LibraryDashboard from "./components/LibraryDashboard";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LibraryLogin />} />
        <Route
          path="/office"
          element={
            <>
              <Office />
              <OfficeList />
            </>
          }
        />
        <Route path="/main" element={<LibraryMain />} />
        <Route path="/dashboard" element={<LibraryDashboard />} />
      </Routes>
      <footer>
        <h1>About Us</h1>
        <p>&copy; 2026 Library Management System. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;

