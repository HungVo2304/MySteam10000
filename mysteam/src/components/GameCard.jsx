import { Link } from "react-router-dom";

export default function GameCard({ game }) {
  return (
    <div className="bg-gray-800 p-4 rounded-2xl shadow-lg hover:scale-[1.02] transition">
      <img src={game.img} className="rounded-xl mb-3" />
      <h2 className="text-xl text-white">{game.title}</h2>
      <p className="text-blue-400 mb-3">${game.price}</p>

      <Link
        to={`/game/${game.id}`}
        className="px-4 py-2 block text-center bg-blue-600 rounded-xl text-white hover:bg-blue-700"
      >
        View Details
      </Link>
    </div>
  );
}
