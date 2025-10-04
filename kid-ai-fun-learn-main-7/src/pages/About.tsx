
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Bot, Brain, Puzzle, School } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 kid-heading">À propos de Kër IA</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Apprendre l'IA de façon ludique, accessible et adaptée aux enfants.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="kid-card">
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 kid-heading">
                  <Bot className="h-6 w-6 text-kid-blue" />
                  Notre Mission
                </h2>
                <p className="mb-4">
                  Kër IA a pour mission de rendre l'intelligence artificielle accessible et compréhensible pour tous les enfants, peu importe leur niveau.
                </p>
                <p>
                  Nous croyons que comprendre l'IA dès le plus jeune âge est essentiel pour préparer les enfants au monde de demain, tout en s'amusant !
                </p>
              </CardContent>
            </Card>
            
            <Card className="kid-card">
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 kid-heading">
                  <Brain className="h-6 w-6 text-kid-green" />
                  Notre Approche
                </h2>
                <p className="mb-4">
                  Nous proposons des contenus pédagogiques ludiques qui expliquent des concepts complexes avec des mots simples et des exemples amusants.
                </p>
                <p>
                  Chaque leçon est conçue par des experts en IA et des spécialistes de l'éducation pour garantir un apprentissage de qualité.
                </p>
              </CardContent>
            </Card>
          </div>
          
          <h2 className="text-3xl font-bold mb-6 text-center kid-heading">Pourquoi apprendre l'IA ?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <FeatureCard 
              icon={<Puzzle className="h-10 w-10 text-kid-purple" />}
              title="Développer la pensée logique"
              description="L'IA aide les enfants à comprendre comment résoudre des problèmes de façon structurée."
            />
            <FeatureCard 
              icon={<School className="h-10 w-10 text-kid-orange" />}
              title="Préparer pour l'avenir"
              description="Les compétences en IA seront essentielles dans de nombreux métiers du futur."
            />
            <FeatureCard 
              icon={<Brain className="h-10 w-10 text-kid-pink" />}
              title="Stimuler la créativité"
              description="L'IA ouvre de nouvelles possibilités créatives pour résoudre des défis."
            />
          </div>
          
          <div className="sparkle-bg rounded-3xl p-8 text-center magic-glow">
            <h2 className="text-2xl font-bold mb-4 kid-heading">Parents et enseignants</h2>
            <p className="text-lg mb-6">
              Nous proposons également des ressources pour les adultes qui souhaitent accompagner les enfants dans leur découverte de l'IA.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="kid-card bg-white">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-bold mb-2 kid-heading">Pour les parents</h3>
                  <ul className="text-left space-y-2">
                    <li>✅ Guides pour suivre les progrès de votre enfant</li>
                    <li>✅ Explications simples des concepts d'IA</li>
                    <li>✅ Activités à faire en famille</li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="kid-card bg-white">
                <CardContent className="pt-6">
                  <h3 className="text-xl font-bold mb-2 kid-heading">Pour les enseignants</h3>
                  <ul className="text-left space-y-2">
                    <li>✅ Plans de leçons adaptables</li>
                    <li>✅ Ressources pédagogiques téléchargeables</li>
                    <li>✅ Projets de classe clé en main</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

type FeatureCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => (
  <Card className="kid-card">
    <CardContent className="pt-6">
      <div className="flex flex-col items-center text-center">
        <div className="mb-4">{icon}</div>
        <h3 className="text-xl font-bold mb-2 kid-heading">{title}</h3>
        <p>{description}</p>
      </div>
    </CardContent>
  </Card>
);

export default About;
