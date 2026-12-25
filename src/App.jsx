import { Container } from "react-bootstrap";
import { Routes, Route } from "react-router-dom";
import CustomNavbar from "./components/CustomNavbar.jsx";
import Home from "./pages/Home.jsx";
import Register from "./pages/Register.jsx";
import MonsterDetail from "./pages/MonsterDetail.jsx";
import DmDashboard from "./pages/DmDashboard.jsx";
import Footer from "./components/Footer.jsx";
import Compendium from "./pages/Compendium.jsx";
import Character from "./pages/Character.jsx";
import ProtectedRoutes from "./components/ProtectedRoutes.jsx";
import CharacterForm from "./pages/CharacterForm.jsx";
import Login from "./pages/Login.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
  return (
    <Container>
      <CustomNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route path="/compendium" element={<Compendium />} />
        <Route
          path="/compendium/:category/:index"
          element={<MonsterDetail />}
        />
        <Route
          path="/characters"
          element={
            <ProtectedRoutes>
              <Character />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/characters/new"
          element={
            <ProtectedRoutes>
              <CharacterForm />
            </ProtectedRoutes>
          }
        />
        <Route
          path="/dm-dashboard"
          element={
            <ProtectedRoutes role="DM">
              <DmDashboard />
            </ProtectedRoutes>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </Container>
  );
}

export default App;
