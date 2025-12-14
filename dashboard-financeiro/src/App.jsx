import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./componentes/header/Header";
import Nav from "./componentes/nav/Nav";
import Footer from "./componentes/footer/footer";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Nav />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
