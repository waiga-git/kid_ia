
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GameHeader from "@/components/games/GameHeader";
import GameTabs from "@/components/games/GameTabs";
import GameNavigation from "@/components/games/GameNavigation";
import { toast } from "@/hooks/use-toast";
import { allGames } from "@/data/games";

type Game = {
  id: number;
  title: string;
  description: string;
  image: string;
  color: string;
  age: string;
  difficulty: string;
  skills: string;
};

const GameDetail = () => {
  const { id } = useParams();
  const gameId = parseInt(id || "1");
  const [game, setGame] = useState<Game | null>(null);

  useEffect(() => {
    // Find the game with the matching ID
    const foundGame = allGames.find((g) => g.id === gameId);
    setGame(foundGame);
    
    // Show welcome toast for Compositeur IA
    if (foundGame && gameId === 6) {
      toast({
        title: "Bienvenue au Compositeur IA",
        description: "Crée ta propre musique avec l'aide de l'intelligence artificielle!",
      });
    }
  }, [gameId]);

  if (!game) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-12 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-kid-blue mb-4">
              Chargement du jeu...
            </h1>
            <GameNavigation gameId={gameId} />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          {/* Game Header */}
          <GameHeader game={game} />
          
          {/* Game Content Tabs */}
          <GameTabs gameId={gameId} gameTitle={game.title} />
          
          {/* Navigation buttons */}
          <GameNavigation gameId={gameId} />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default GameDetail;
