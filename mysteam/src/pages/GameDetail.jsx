import { useParams } from "react-router-dom";
import games from "../data/gamesData";

export default function GameDetail() {
  const { id } = useParams();
  const game = games.find((g) => g.id === parseInt(id));

  if (!game) return <div className="p-6 text-white">Game not found</div>;

  return (
    <div className="p-6 text-white">
      <img src={game.img} className="w-64 rounded-xl mb-4" />
      <h1 className="text-3xl font-bold mb-3">{game.title}</h1>
      <p className="text-blue-400 text-xl mb-4">${game.price}</p>

      <button className="px-5 py-2 bg-blue-500 rounded-xl hover:bg-blue-600">
        Add to cart
      </button>
    </div>
  );
}
