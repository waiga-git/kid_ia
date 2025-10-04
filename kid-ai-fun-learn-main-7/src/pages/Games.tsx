
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const allGames = [
  {
    id: 1,
    title: "Trie comme une IA",
    description: "Aide le robot à trier des objets en fonction de leur forme, couleur et taille, comme le ferait une intelligence artificielle. Apprends les bases de la classification !",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    color: "bg-kid-orange",
    age: "6-9 ans",
    difficulty: "Facile",
    skills: "Classification, observation"
  },
  {
    id: 2,
    title: "Devine l'image",
    description: "L'IA a dessiné une image, mais elle ne la montre que petit à petit. Pourras-tu deviner ce qu'elle représente avant la fin du temps imparti ? Un jeu parfait pour comprendre la reconnaissance d'images !",
    image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    color: "bg-kid-purple",
    age: "7-10 ans",
    difficulty: "Moyen",
    skills: "Reconnaissance visuelle, rapidité"
  },
  {
    id: 3,
    title: "Crée ton robot",
    description: "Construis et programme ton propre robot virtuel ! Définis ses actions, ses réponses et son apparence, puis mets-le à l'épreuve dans différents défis pour comprendre les bases de l'apprentissage machine.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    color: "bg-kid-green",
    age: "8-12 ans",
    difficulty: "Avancé",
    skills: "Programmation, créativité"
  },
  {
    id: 4,
    title: "L'IA détective",
    description: "Résous des enquêtes mystérieuses en analysant des indices comme le ferait une intelligence artificielle. Utilise la déduction et la logique pour trouver le coupable et devenir un super détective IA !",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    color: "bg-kid-blue",
    age: "9-12 ans",
    difficulty: "Moyen",
    skills: "Analyse, déduction"
  },
  {
    id: 5,
    title: "Course d'apprentissage",
    description: "Entraîne ton IA de course et fais-la progresser à chaque partie ! Plus tu joues, plus ton IA apprend à éviter les obstacles et à aller plus vite. Un jeu parfait pour comprendre l'apprentissage par renforcement.",
    image: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    color: "bg-kid-pink",
    age: "7-11 ans",
    difficulty: "Facile à Moyen",
    skills: "Stratégie, persévérance"
  },
  {
    id: 6,
    title: "L'IA compositeur",
    description: "Crée de la musique avec l'aide de l'intelligence artificielle ! Compose des mélodies, mixe des sons et découvre comment les IA peuvent nous aider dans la création artistique.",
    image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    color: "bg-kid-yellow",
    age: "8-12 ans",
    difficulty: "Moyen",
    skills: "Créativité, musique"
  }
];

const Games = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-kid-blue mb-4">Jeux IA</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Amuse-toi tout en découvrant l'intelligence artificielle avec nos jeux interactifs !
              Chaque jeu t'aide à comprendre un aspect différent de l'IA.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allGames.map((game) => (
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
                  <CardTitle className="text-kid-blue flex justify-between items-center">
                    <span>{game.title}</span>
                    <span className="text-sm bg-kid-yellow px-3 py-1 rounded-full">{game.age}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">{game.description}</p>
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold">Difficulté: <span className="font-normal">{game.difficulty}</span></span>
                    <span className="font-semibold">Compétences: <span className="font-normal">{game.skills}</span></span>
                  </div>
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
          
          <div className="mt-16 bg-kid-purple/20 p-8 rounded-3xl">
            <h2 className="text-2xl font-bold text-kid-blue mb-4 text-center">Pourquoi jouer à des jeux sur l'IA ?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-bold text-kid-orange mb-2">Apprendre en s'amusant</h3>
                <p>Les jeux rendent l'apprentissage de l'intelligence artificielle amusant et accessible, même pour les débutants !</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-bold text-kid-green mb-2">Développer des compétences</h3>
                <p>La logique, l'analyse, la créativité... Nos jeux t'aident à développer des compétences importantes pour l'avenir.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-bold text-kid-pink mb-2">Comprendre le monde</h3>
                <p>L'IA est partout autour de nous ! En jouant, tu comprends mieux comment fonctionne la technologie qui nous entoure.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Games;
