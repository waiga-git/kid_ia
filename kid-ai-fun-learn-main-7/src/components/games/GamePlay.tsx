
import { Puzzle, ArrowRight, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import InteractiveDemo from "./InteractiveDemo";
import ExternalApps from "./ExternalApps";
import MusicComposer from "./MusicComposer";

interface GamePlayProps {
  gameId: number;
  title: string;
}

const GamePlay = ({ gameId, title }: GamePlayProps) => {
  return (
    <div className="game-play-area animate-fade-in">
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-kid-blue mb-6">Démonstration interactive</h2>
        
        {gameId === 6 ? (
          <MusicComposer />
        ) : (
          <InteractiveDemo gameId={gameId} />
        )}
      </div>
      
      {/* Progression d'apprentissage */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-kid-blue mb-6">Progression d'apprentissage</h2>
        <div className="relative">
          <div className="absolute left-0 top-1/2 w-full h-2 bg-gray-200 -translate-y-1/2 rounded-full"></div>
          <div className="flex justify-between relative z-10">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mb-2 ${
                  step === 1 ? 'bg-kid-green' : (step === 2 ? 'bg-kid-blue' : 'bg-gray-300')
                }`}>
                  {step}
                </div>
                <div className="text-sm text-center max-w-[100px]">
                  {step === 1 ? 'Concepts de base' : (step === 2 ? 'Application pratique' : 'Création avancée')}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <Card className="bg-kid-green/10 border-kid-green">
            <CardContent className="pt-6">
              <h3 className="text-lg font-bold text-kid-green mb-2">Niveau 1: Découverte</h3>
              <p className="text-sm">Tu apprends les concepts fondamentaux et tu t'amuses avec des exemples simples.</p>
              <Button className="mt-4 bg-kid-green hover:bg-green-600 rounded-full w-full">
                Commencé
              </Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-bold text-kid-blue mb-2">Niveau 2: Exploration</h3>
              <p className="text-sm">Tu appliques tes connaissances à des situations plus complexes et variées.</p>
              <Button variant="outline" className="mt-4 border-2 border-kid-blue text-kid-blue rounded-full w-full">
                À venir
              </Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-bold text-gray-500 mb-2">Niveau 3: Création</h3>
              <p className="text-sm">Tu crées tes propres projets et défis en utilisant ce que tu as appris.</p>
              <Button disabled className="mt-4 bg-gray-300 rounded-full w-full">
                Verrouillé
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* Version complète à venir - Hide for game ID 6 since we have the music composer */}
      {gameId !== 6 && (
        <div className="h-96 md:h-[500px] bg-kid-yellow/30 rounded-3xl flex flex-col items-center justify-center p-8 mt-8">
          <Puzzle className="h-20 w-20 text-kid-blue mb-6 animate-pulse" />
          <h2 className="text-3xl font-bold text-center text-kid-blue mb-4">
            {title}
          </h2>
          <p className="text-center max-w-lg mb-8">
            Le jeu complet sera bientôt disponible ! Notre équipe de développeurs travaille 
            actuellement sur une expérience interactive passionnante avec plusieurs niveaux de difficulté.
          </p>
          <Button className="bg-kid-blue hover:bg-blue-500 rounded-full text-lg px-8 py-6 h-auto">
            Être notifié quand le jeu sera prêt
          </Button>
        </div>
      )}

      {/* Additional content specific to the music composer game (Game ID 6) */}
      {gameId === 6 && (
        <div className="mt-8 bg-gradient-to-r from-kid-pink/30 to-kid-blue/30 p-6 rounded-xl shadow-md">
          <h3 className="text-xl font-bold text-kid-pink mb-4 flex items-center gap-2">
            <Trophy className="text-yellow-500" /> Ta progression musicale
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-bold text-kid-blue mb-2">Compositions sauvegardées</h4>
              <div className="h-32 flex items-center justify-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                <p className="text-gray-500 text-center">
                  Aucune composition sauvegardée.<br />
                  Crée et sauvegarde ta première mélodie !
                </p>
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-bold text-kid-blue mb-2">Défis musicaux</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-2 rounded-lg bg-gray-50">
                  <div className="h-8 w-8 rounded-full bg-kid-pink/20 flex items-center justify-center text-kid-pink">1</div>
                  <div className="flex-grow">
                    <p className="font-medium text-sm">Créer une mélodie joyeuse</p>
                    <div className="h-1.5 w-full bg-gray-200 rounded-full mt-1">
                      <div className="h-1.5 bg-kid-pink rounded-full" style={{ width: '25%' }}></div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="rounded-full border-kid-pink text-kid-pink">
                    Essayer
                  </Button>
                </div>
                
                <div className="flex items-center gap-3 p-2 rounded-lg bg-gray-50">
                  <div className="h-8 w-8 rounded-full bg-kid-blue/20 flex items-center justify-center text-kid-blue">2</div>
                  <div className="flex-grow">
                    <p className="font-medium text-sm">Recréer une mélodie classique</p>
                    <div className="h-1.5 w-full bg-gray-200 rounded-full mt-1"></div>
                  </div>
                  <Button size="sm" variant="outline" disabled className="rounded-full border-gray-300 text-gray-400">
                    Verrouillé
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h4 className="font-bold text-kid-blue mb-2">Astuces pour composer</h4>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>Commence par une mélodie simple de 4 notes et développe-la petit à petit.</li>
              <li>Essaie différents instruments pour voir comment ils changent l'ambiance de ta composition.</li>
              <li>La répétition est importante en musique - répète certains motifs pour créer une mélodie mémorable.</li>
              <li>N'hésite pas à utiliser l'assistant IA pour t'inspirer si tu manques d'idées !</li>
            </ul>
          </div>
        </div>
      )}

      {/* Game-specific content for other games kept as is */}
      {gameId === 1 && (
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold text-kid-orange mb-3">Ce que tu vas apprendre</h3>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <div className="mt-1 bg-kid-orange rounded-full p-1 flex-shrink-0">
                  <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>Comment les IA classifient des objets selon leurs caractéristiques</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="mt-1 bg-kid-orange rounded-full p-1 flex-shrink-0">
                  <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>Développer ton sens de l'observation et ta logique</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="mt-1 bg-kid-orange rounded-full p-1 flex-shrink-0">
                  <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span>Reconnaître des motifs et des règles</span>
              </li>
            </ul>
          </div>
          <div className="bg-kid-yellow/30 p-6 rounded-xl">
            <h3 className="text-xl font-bold text-kid-blue mb-3">À venir dans la prochaine mise à jour</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <div className="bg-kid-blue rounded-full p-1">
                  <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <span>Nouveaux niveaux avec des règles plus complexes</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="bg-kid-blue rounded-full p-1">
                  <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <span>Mode multijoueur pour défier tes amis</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="bg-kid-blue rounded-full p-1">
                  <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <span>Création de tes propres défis de tri</span>
              </li>
            </ul>
          </div>
        </div>
      )}
      
      {gameId === 2 && (
        <div className="mt-8 bg-gradient-to-r from-kid-purple/30 to-kid-blue/30 p-6 rounded-xl shadow-md">
          <h3 className="text-xl font-bold text-kid-purple mb-4">Savais-tu que...</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/80 p-4 rounded-lg">
              <h4 className="font-bold text-kid-blue mb-2">Vision par ordinateur</h4>
              <p>Les IA qui reconnaissent les images utilisent des millions d'exemples pour apprendre à identifier des objets, des visages, des animaux et même des émotions!</p>
            </div>
            <div className="bg-white/80 p-4 rounded-lg">
              <h4 className="font-bold text-kid-blue mb-2">Apprentissage profond</h4>
              <p>Pour reconnaître des images, les IA utilisent des "réseaux de neurones profonds" qui fonctionnent un peu comme le cerveau humain!</p>
            </div>
          </div>
          <div className="mt-4 flex justify-center">
            <Button className="bg-kid-purple hover:bg-purple-600 rounded-full">
              En savoir plus sur la vision par IA
            </Button>
          </div>
        </div>
      )}
      
      {gameId === 3 && (
        <div className="mt-8 bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-xl font-bold text-kid-green mb-4 flex items-center gap-2">
            <Trophy className="text-yellow-500" /> Galerie des robots
          </h3>
          <p className="mb-4">
            Voici quelques exemples de robots créés par d'autres enfants. Sois inspiré et crée le tien !
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="border rounded-lg p-2 text-center">
                <div className="bg-gradient-to-b from-kid-green/20 to-kid-blue/20 h-24 rounded-lg mb-2 flex items-center justify-center">
                  <span className="text-4xl">🤖</span>
                </div>
                <p className="text-sm font-medium">Robot #{num}</p>
                <p className="text-xs text-gray-500">Par Julie, 10 ans</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-center">
            <Button className="bg-kid-green hover:bg-green-600 rounded-full">
              Créer mon robot
            </Button>
          </div>
        </div>
      )}
      
      {/* Applications externes recommandées pour tous les jeux */}
      <ExternalApps gameId={gameId} />
    </div>
  );
};

export default GamePlay;
