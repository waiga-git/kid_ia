import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import ScratchEditor from '@/components/ScratchEditor';
import { Bot, Brain, Code, Lightbulb, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Coder = () => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('scratch');
  const [selectedLesson, setSelectedLesson] = useState<number>(1);
  
  // Set the initial tab based on URL params
  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab) {
      setActiveTab(tab);
    }
    
    const lessonId = searchParams.get('lessonId');
    if (lessonId && !isNaN(Number(lessonId))) {
      setSelectedLesson(Number(lessonId));
    }
  }, [searchParams]);
  
  const lessons = [
    { id: 1, name: "Bases de l'IA", difficulty: "Débutant" },
    { id: 3, name: "Réseaux de neurones", difficulty: "Intermédiaire" },
    { id: 6, name: "Intelligence artificielle", difficulty: "Intermédiaire" },
    { id: 9, name: "Éthique et IA responsable", difficulty: "Avancé" }
  ];

  const openScratchEditor = () => {
    window.open('https://scratch.mit.edu/projects/editor/?tutorial=getStarted', '_blank');
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">
          <h1 className="text-3xl font-bold text-kid-blue mb-2 flex items-center">
            <Code className="mr-2" /> Espace de Codage
          </h1>
          <p className="text-gray-600 mb-6">
            Apprends à coder avec Scratch et explore les concepts de l'intelligence artificielle de façon interactive.
          </p>
          
          <div className="mb-6">
            <Button 
              onClick={openScratchEditor}
              className="bg-orange-500 hover:bg-orange-600 text-white flex items-center"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Ouvrir l'Éditeur Scratch Officiel
            </Button>
          </div>
          
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="scratch" variant="code" className="flex items-center justify-center">
                <Bot className="w-4 h-4 mr-2" />
                Scratch
              </TabsTrigger>
              <TabsTrigger value="projects" variant="code" className="flex items-center justify-center">
                <Brain className="w-4 h-4 mr-2" />
                Projets
              </TabsTrigger>
              <TabsTrigger value="help" variant="code" className="flex items-center justify-center">
                <Lightbulb className="w-4 h-4 mr-2" />
                Aide
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="scratch" className="space-y-6">
              <div className="border-b pb-4 mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Choisis un kit de programmation:
                </label>
                <select 
                  className="w-full md:w-64 bg-white border border-gray-300 rounded-md py-2 px-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-kid-blue focus:border-transparent"
                  value={selectedLesson}
                  onChange={(e) => setSelectedLesson(Number(e.target.value))}
                >
                  {lessons.map((lesson) => (
                    <option key={lesson.id} value={lesson.id}>
                      {lesson.name} ({lesson.difficulty})
                    </option>
                  ))}
                </select>
              </div>
              
              <ScratchEditor 
                lessonId={selectedLesson} 
                className="mt-4"
              />
            </TabsContent>
            
            <TabsContent value="projects" className="space-y-6">
              <div className="text-center py-12 bg-gray-50 rounded-lg">
                <h2 className="text-xl font-medium text-gray-700 mb-2">Mes projets</h2>
                <p className="text-gray-500 mb-4">Ici, tu pourras bientôt retrouver tous tes projets de code enregistrés.</p>
                <p className="text-kid-blue">Cette fonctionnalité sera disponible prochainement!</p>
              </div>
            </TabsContent>
            
            <TabsContent value="help" className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h2 className="text-xl font-bold text-kid-blue mb-4">Aide au codage Scratch</h2>
                
                <div className="space-y-6">
                  <div className="bg-white p-4 rounded shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-2">Comment utiliser l'éditeur Scratch?</h3>
                    <p className="text-gray-700">
                      Glisse et dépose les blocs de code à partir du panneau de gauche vers l'espace de travail central.
                      Combine les blocs pour créer des séquences d'instructions.
                    </p>
                  </div>
                  
                  <div className="bg-white p-4 rounded shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-2">Blocs d'IA disponibles</h3>
                    <p className="text-gray-700">
                      Selon le kit sélectionné, tu auras accès à différents blocs spécifiques à l'intelligence artificielle.
                      Par exemple, des blocs pour créer une reconnaissance simple ou simuler un réseau de neurones.
                    </p>
                  </div>
                  
                  <div className="bg-white p-4 rounded shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-2">Astuces</h3>
                    <ul className="list-disc pl-5 text-gray-700">
                      <li>Commence par un bloc "Quand drapeau vert cliqué" pour démarrer ton programme</li>
                      <li>Utilise des blocs de répétition pour automatiser les tâches</li>
                      <li>N'hésite pas à expérimenter - c'est comme ça qu'on apprend!</li>
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Coder;
