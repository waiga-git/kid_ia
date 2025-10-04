
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { allGames } from "@/data/games";

interface GameNavigationProps {
  gameId: number;
}

const GameNavigation = ({ gameId }: GameNavigationProps) => {
  return (
    <div className="flex flex-wrap justify-between gap-4">
      <Link to="/games">
        <Button variant="outline" className="border-2 border-kid-blue text-kid-blue rounded-full hover:bg-kid-yellow">
          Retour aux jeux
        </Button>
      </Link>
      
      <div className="flex gap-3">
        {gameId > 1 && (
          <Link to={`/games/${gameId - 1}`}>
            <Button className="bg-kid-blue hover:bg-blue-500 rounded-full">
              Jeu précédent
            </Button>
          </Link>
        )}
        
        {gameId < allGames.length && (
          <Link to={`/games/${gameId + 1}`}>
            <Button className="bg-kid-blue hover:bg-blue-500 rounded-full">
              Jeu suivant
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default GameNavigation;
