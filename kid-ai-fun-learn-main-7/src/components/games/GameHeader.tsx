
interface GameHeaderProps {
  game: {
    title: string;
    description: string;
    image: string;
    color: string;
    age: string;
    difficulty: string;
    skills: string;
  };
}

const GameHeader = ({ game }: GameHeaderProps) => {
  return (
    <div className={`${game.color} rounded-3xl p-8 mb-8 relative overflow-hidden`}>
      <img 
        src={game.image} 
        alt={game.title} 
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div className="relative z-10">
        <h1 className="text-4xl font-bold text-white mb-4 drop-shadow-md">{game.title}</h1>
        <div className="flex flex-wrap gap-4 items-center mb-6">
          <span className="bg-white/80 text-kid-blue px-4 py-1 rounded-full font-medium">
            {game.age}
          </span>
          <span className="bg-white/80 text-kid-blue px-4 py-1 rounded-full font-medium">
            Difficulté: {game.difficulty}
          </span>
          <span className="bg-white/80 text-kid-blue px-4 py-1 rounded-full font-medium">
            Compétences: {game.skills}
          </span>
        </div>
        <p className="text-lg text-white mb-4 max-w-3xl drop-shadow-md">{game.description}</p>
      </div>
    </div>
  );
};

export default GameHeader;
