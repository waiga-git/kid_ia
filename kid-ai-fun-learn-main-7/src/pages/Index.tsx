
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import FeaturedLessons from "@/components/FeaturedLessons";
import FeaturedGames from "@/components/FeaturedGames";
import TestimonialSection from "@/components/TestimonialSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Bot, Code } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <HeroSection />
        <FeaturedLessons />
        <FeaturedGames />
        <TestimonialSection />
        
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl font-bold text-kid-blue mb-6">Prêt à commencer ton aventure ?</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Rejoins des milliers d'enfants qui découvrent déjà le monde fascinant de l'intelligence artificielle !
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/lessons">
              <Button className="kid-button text-xl px-8 py-4">
                Commencer maintenant
              </Button>
            </Link>
            <Link to="/coder">
              <Button variant="outline" className="text-xl px-8 py-4 flex items-center">
                <Code className="mr-2" />
                Essayer Scratch
              </Button>
            </Link>
          </div>
          
          <div className="mt-10 p-5 bg-blue-50 rounded-xl max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-kid-blue mb-3 flex items-center justify-center">
              <Bot className="mr-2" />
              Nouveau ! Programmation IA avec Scratch
            </h3>
            <p className="text-gray-700 mb-4">
              Découvre comment l'IA fonctionne en créant tes propres projets interactifs avec Scratch et les extensions d'intelligence artificielle de TurboWarp !
            </p>
            <Link to="/coder">
              <Button>Explorer maintenant</Button>
            </Link>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
