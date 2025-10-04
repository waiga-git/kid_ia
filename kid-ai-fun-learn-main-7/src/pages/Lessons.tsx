
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Layers, Puzzle, Bot, Video, CirclePlay, Star, Headphones, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const allLessons = [
  {
    id: 1,
    title: "Qu'est-ce que l'IA ?",
    description: "Découvre ce qu'est l'intelligence artificielle et comment elle fonctionne !",
    color: "bg-kid-yellow",
    icon: <Brain className="h-8 w-8 text-kid-blue" />,
    level: "Débutant",
    duration: "15 min"
  },
  {
    id: 2,
    title: "Comment les robots apprennent",
    description: "Comprends comment les robots peuvent apprendre comme toi !",
    color: "bg-kid-green",
    icon: <Bot className="h-8 w-8 text-kid-blue" />,
    level: "Débutant",
    duration: "20 min"
  },
  {
    id: 3,
    title: "Les réseaux de neurones",
    description: "Découvre comment l'IA s'inspire du cerveau humain !",
    color: "bg-kid-pink",
    icon: <Layers className="h-8 w-8 text-kid-blue" />,
    level: "Intermédiaire",
    duration: "25 min"
  },
  {
    id: 4,
    title: "Créer ton premier modèle",
    description: "Crée ton premier petit projet d'intelligence artificielle !",
    color: "bg-kid-purple",
    icon: <Puzzle className="h-8 w-8 text-kid-blue" />,
    level: "Intermédiaire",
    duration: "30 min"
  },
  {
    id: 5,
    title: "Éthique et IA Responsable",
    description: "Apprends à utiliser l'IA de façon responsable et à comprendre les enjeux éthiques !",
    color: "bg-kid-red",
    icon: <Shield className="h-8 w-8 text-kid-blue" />,
    level: "Débutant",
    duration: "20 min"
  },
  {
    id: 6,
    title: "La vision par ordinateur",
    description: "Découvre comment les ordinateurs peuvent voir et comprendre les images et vidéos !",
    color: "bg-kid-blue",
    icon: <Video className="h-8 w-8 text-white" />,
    level: "Avancé",
    duration: "30 min"
  },
  {
    id: 7,
    title: "L'IA et la créativité",
    description: "Explore comment l'IA peut générer de l'art, de la musique et des histoires originales !",
    color: "bg-kid-pink",
    icon: <Star className="h-8 w-8 text-kid-blue" />,
    level: "Intermédiaire",
    duration: "25 min"
  },
  {
    id: 8,
    title: "Construire un assistant vocal",
    description: "Apprends comment fonctionnent les assistants vocaux et comment ils comprennent le langage !",
    color: "bg-kid-green",
    icon: <Headphones className="h-8 w-8 text-kid-blue" />,
    level: "Avancé",
    duration: "35 min"
  },
];

const Lessons = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-kid-blue mb-4">Leçons sur l'IA</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Explore notre collection de leçons amusantes et interactives pour tout apprendre sur l'intelligence artificielle !
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allLessons.map((lesson) => (
              <Card key={lesson.id} className="lesson-card overflow-hidden">
                <div className={`${lesson.color} p-4 flex justify-center`}>
                  {lesson.icon}
                </div>
                <CardHeader>
                  <CardTitle className="text-kid-blue">{lesson.title}</CardTitle>
                  <CardDescription>
                    <div className="flex justify-between">
                      <span>{lesson.level}</span>
                      <span>{lesson.duration}</span>
                    </div>
                  </CardDescription>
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
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Lessons;
