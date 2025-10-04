
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Bot } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-kid-purple/20 px-4">
      <div className="text-center max-w-lg">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <Bot className="w-40 h-40 text-kid-blue animate-bounce-light" />
            <div className="absolute -top-4 -right-4 bg-kid-yellow rounded-full p-3">
              <span className="text-2xl">❓</span>
            </div>
          </div>
        </div>
        <h1 className="text-6xl font-bold mb-4 text-kid-blue">Oups !</h1>
        <p className="text-2xl text-gray-700 mb-6">
          Cette page s'est perdue dans l'univers de l'IA !
        </p>
        <p className="text-lg text-gray-600 mb-8">
          On dirait que le robot n'a pas trouvé la page {location.pathname}
        </p>
        <Link to="/">
          <Button className="kid-button text-lg">
            Retour à l'accueil
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
