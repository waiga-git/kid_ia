
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const games = [
  {
    id: 1,
    title: "Trie comme une IA",
    description: "Aide le robot à trier des objets comme le ferait une IA !",
    image: "https://images.unsplash.com/photo-1516110833967-0b5716ca1387?auto=format&fit=crop&w=800&q=80",
    color: "bg-kid-orange"
  },
  {
    id: 2,
    title: "Devine l'image",
    description: "Devine ce que l'IA a dessiné et défie-la !",
    image: "https://images.unsplash.com/photo-1558244661-d248897f7bc4?auto=format&fit=crop&w=800&q=80",
    color: "bg-kid-purple"
  },
  {
    id: 3,
    title: "Crée ton robot",
    description: "Construis et programme ton propre robot !",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=800&q=80",
    color: "bg-kid-green"
  }
];

const FeaturedGames = () => {
  return (
    <div className="container mx-auto px-4 py-12 bg-kid-yellow rounded-3xl my-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-kid-blue mb-4">Jeux éducatifs</h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Apprends tout en jouant avec nos jeux spécialement conçus pour comprendre l'IA !
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {games.map((game) => (
          <Card key={game.id} className="kid-card overflow-hidden">
            <div className={`${game.color} h-40 flex items-center justify-center relative overflow-hidden`}>
              <img 
                src={game.image} 
                alt={game.title} 
                className="h-full w-full object-cover absolute inset-0 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            <CardHeader>
              <CardTitle className="text-kid-blue">{game.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{game.description}</p>
            </CardContent>
            <CardFooter>
              <Link to={`/games/${game.id}`} className="w-full">
                <Button className="w-full bg-kid-blue hover:bg-blue-500 rounded-full">
                  Jouer maintenant
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <Link to="/games">
          <Button variant="outline" className="border-2 border-kid-blue text-kid-blue rounded-full hover:bg-kid-yellow bg-white">
            Découvrir tous les jeux
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default FeaturedGames;
