
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Layers, Puzzle, Bot } from "lucide-react";
import { Link } from "react-router-dom";

const lessons = [
  {
    id: 1,
    title: "Qu'est-ce que l'IA ?",
    description: "Découvre ce qu'est l'intelligence artificielle et comment elle fonctionne !",
    color: "bg-kid-yellow",
    icon: <Brain className="h-8 w-8 text-kid-blue" />,
    level: "Débutant",
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Comment les robots apprennent",
    description: "Comprends comment les robots peuvent apprendre comme toi !",
    color: "bg-kid-green",
    icon: <Bot className="h-8 w-8 text-kid-blue" />,
    level: "Débutant",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Les réseaux de neurones",
    description: "Découvre comment l'IA s'inspire du cerveau humain !",
    color: "bg-kid-pink",
    icon: <Layers className="h-8 w-8 text-kid-blue" />,
    level: "Intermédiaire",
    image: "https://images.unsplash.com/photo-1580894894513-541e068a3e2b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Créer ton premier modèle",
    description: "Crée ton premier petit projet d'intelligence artificielle !",
    color: "bg-kid-purple",
    icon: <Puzzle className="h-8 w-8 text-kid-blue" />,
    level: "Intermédiaire",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80"
  }
];

const FeaturedLessons = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-kid-blue mb-4">Nos leçons ludiques</h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Découvre l'IA à travers des leçons amusantes, interactives et adaptées aux enfants !
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {lessons.map((lesson) => (
          <Card key={lesson.id} className="lesson-card overflow-hidden">
            <div className={`${lesson.color} h-40 flex items-center justify-center relative overflow-hidden`}>
              <img 
                src={lesson.image} 
                alt={lesson.title} 
                className="h-full w-full object-cover absolute inset-0 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              <div className="relative z-10 bg-white p-2 rounded-full">
                {lesson.icon}
              </div>
            </div>
            <CardHeader>
              <CardTitle className="text-kid-blue">{lesson.title}</CardTitle>
              <CardDescription>{lesson.level}</CardDescription>
            </CardHeader>
            <CardContent>
              <p>{lesson.description}</p>
            </CardContent>
            <CardFooter>
              <Link to={`/lessons/${lesson.id}`} className="w-full">
                <Button className="w-full bg-kid-blue hover:bg-blue-500 rounded-full">
                  Commencer
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <Link to="/lessons">
          <Button variant="outline" className="border-2 border-kid-blue text-kid-blue rounded-full hover:bg-kid-yellow">
            Voir toutes les leçons
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default FeaturedLessons;
