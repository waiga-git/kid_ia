
import { Button } from "@/components/ui/button";
import { Bot } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-bold text-kid-blue mb-4">
            Découvre l'IA de façon amusante !
          </h1>
          <p className="text-xl text-gray-700 mb-6">
            Embarque pour une aventure passionnante où tu pourras comprendre comment fonctionnent les robots intelligents, jouer avec eux, et même créer tes propres projets d'IA !
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/lessons">
              <Button className="kid-button text-lg">
                Commencer l'aventure
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" className="text-lg border-2 border-kid-blue text-kid-blue rounded-full hover:bg-kid-yellow">
                En savoir plus
              </Button>
            </Link>
          </div>
        </div>
        
        <div className="md:w-1/2 flex justify-center">
          <div className="relative">
            <div className="w-64 h-64 md:w-80 md:h-80 bg-kid-purple rounded-full flex items-center justify-center animate-pulse">
              <Bot className="w-40 h-40 md:w-52 md:h-52 text-kid-blue animate-float" />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-kid-yellow rounded-full p-4 animate-bounce-light">
              <span className="text-4xl">🚀</span>
            </div>
            <div className="absolute -top-2 -left-2 bg-kid-pink rounded-full p-3 animate-wiggle">
              <span className="text-3xl">💡</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
