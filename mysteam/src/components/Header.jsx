import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-gray-900 p-4 flex justify-between items-center shadow-xl">
      <h1 className="text-2xl font-bold text-blue-400">MySteam</h1>

      <nav className="text-white flex gap-6">
        <Link to="/">Store</Link>
        <Link to="/cart">Cart</Link>
      </nav>
    </header>
  );
}
