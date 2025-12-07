import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import StorePage from "./pages/StorePage";
import GameDetail from "./pages/GameDetail";
import CartPage from "./pages/CartPage";

export default function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<StorePage />} />
        <Route path="/game/:id" element={<GameDetail />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </Router>
  );
}
