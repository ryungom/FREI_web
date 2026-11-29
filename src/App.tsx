import "@/App.css";
import { Route, Routes } from "react-router";
import Home from "@/pages/home";
import AdminPage from "@/pages/adminPage";
import { PAGE_ROUTES } from "@/routes";

function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path="admin" element={<AdminPage />} />
      {PAGE_ROUTES.map(({ path, Component }) => (
        <Route key={path} path={path} element={<Component />} />
      ))}
    </Routes>
  );
}

export default App;
