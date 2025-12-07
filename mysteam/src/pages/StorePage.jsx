import GameCard from "../components/GameCard";
import games from "../data/gamesData";

export default function StorePage() {
  return (
    <section className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {games.map((g) => (
        <GameCard key={g.id} game={g} />
      ))}
    </section>
  );
}
