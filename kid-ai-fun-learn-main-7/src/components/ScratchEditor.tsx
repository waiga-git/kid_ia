
import { useEffect, useRef, useState } from 'react';
import { toast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Bot, Brain, Code, RefreshCcw } from "lucide-react";

interface ScratchEditorProps {
  lessonId: number;
  className?: string;
}

interface ProjectExample {
  id: string;
  name: string;
  description: string;
  difficulty: 'facile' | 'moyen' | 'avancé';
  url: string;
}

const ScratchEditor = ({ lessonId, className }: ScratchEditorProps) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isConnected, setIsConnected] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [activeEditor, setActiveEditor] = useState<'scratch' | 'turbowarp'>('turbowarp');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  
  // Exemples de projets pré-construits pour chaque leçon
  const getProjectExamples = (lessonId: number): ProjectExample[] => {
    switch (lessonId) {
      case 1: // IA Basics
        return [
          {
            id: '1a',
            name: 'Chatbot Simple',
            description: 'Un chatbot qui répond à des questions simples',
            difficulty: 'facile',
            url: 'https://turbowarp.org/editor?project_url=https://assets.scratch.mit.edu/internalapi/asset/cd062618d94c6e621f8c3a9d9b2511f3.sb3/get/'
          },
          {
            id: '1b',
            name: 'Reconnaissance de couleurs',
            description: 'Détecte et réagit aux couleurs',
            difficulty: 'moyen',
            url: 'https://turbowarp.org/editor?project_url=https://assets.scratch.mit.edu/internalapi/asset/3af55033a11818121f2d0a3c20d312c4.sb3/get/'
          }
        ];
      case 3: // Réseaux de neurones
        return [
          {
            id: '3a',
            name: 'Simulation de neurone',
            description: 'Visualise un neurone artificiel simple',
            difficulty: 'moyen',
            url: 'https://turbowarp.org/editor?project_url=https://assets.scratch.mit.edu/internalapi/asset/56f98c3b7555db344e8f13edc54fffb8.sb3/get/'
          }
        ];
      case 6: // Intelligence artificielle
        return [
          {
            id: '6a',
            name: 'Assistant IA',
            description: 'Un assistant virtuel avec réponses programmées',
            difficulty: 'moyen',
            url: 'https://turbowarp.org/editor?project_url=https://assets.scratch.mit.edu/internalapi/asset/33ac703baa4dc869f5232d97185427da.sb3/get/'
          },
          {
            id: '6b',
            name: 'Classification d\'images avec Teachable Machine',
            description: 'Utilise Teachable Machine pour classifier des images',
            difficulty: 'avancé',
            url: 'https://turbowarp.org/editor?extension=https://extensions.turbowarp.org/tms.js'
          }
        ];
      default:
        return [
          {
            id: 'default',
            name: 'Projet de base',
            description: 'Un projet vierge pour commencer',
            difficulty: 'facile',
            url: 'https://turbowarp.org/editor'
          }
        ];
    }
  };
  
  const projectExamples = getProjectExamples(lessonId);
  
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    // Réinitialiser l'état lors du changement de leçon
    setIsLoading(true);
    setIsConnected(false);
    setLoadError(false);
    setSelectedProjectId(null);
    
    // Chargement de l'éditeur par défaut
    const loadEditor = () => {
      if (iframeRef.current) {
        iframeRef.current.onload = () => {
          setIsLoading(false);
          setIsConnected(true);
          setLoadError(false);
          
          toast({
            title: "Éditeur chargé",
            description: "Tu peux maintenant commencer à programmer!"
          });
          
          console.log("Editor iframe loaded successfully");
        };
        
        iframeRef.current.onerror = () => {
          setIsLoading(false);
          setLoadError(true);
          
          toast({
            title: "Erreur de chargement",
            description: "L'éditeur n'a pas pu être chargé. Essayez de rafraîchir.",
            variant: "destructive"
          });
          
          console.error("Failed to load editor iframe");
        };
      }
    };
    
    loadEditor();
    console.log("Attempting to load editor with URL:", getEditorUrl());
    
    // Gérer les messages de l'iframe
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'scratch-ready') {
        setIsConnected(true);
        console.log('Editor is ready');
      } else if (event.data && event.data.type === 'project-loaded') {
        toast({
          title: "Projet chargé",
          description: "Le projet a été chargé avec succès."
        });
      }
    };
    
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [lessonId, activeEditor, selectedProjectId, projectExamples]);
  
  // Charger un projet spécifique
  const loadProject = (project: ProjectExample) => {
    setIsLoading(true);
    setLoadError(false);
    setSelectedProjectId(project.id);
    
    if (iframeRef.current) {
      iframeRef.current.src = project.url;
      
      toast({
        title: "Chargement du projet",
        description: `Chargement de "${project.name}" en cours...`
      });
    }
  };
  
  // Retry loading when there was an error
  const retryLoading = () => {
    setIsLoading(true);
    setLoadError(false);
    
    if (iframeRef.current) {
      const currentSrc = iframeRef.current.src;
      iframeRef.current.src = '';
      
      // Force reload by briefly clearing src and then restoring it
      setTimeout(() => {
        if (iframeRef.current) {
          iframeRef.current.src = currentSrc;
        }
      }, 100);
    }
  };
  
  // Déterminer l'URL de l'éditeur en fonction du mode actif
  const getEditorUrl = () => {
    if (selectedProjectId) {
      const selectedProject = projectExamples.find(p => p.id === selectedProjectId);
      return selectedProject?.url || 'https://scratch.mit.edu/projects/editor/?tutorial=getStarted';
    }
    
    return activeEditor === 'scratch' 
      ? 'https://scratch.mit.edu/projects/editor/?tutorial=getStarted'
      : 'https://turbowarp.org/editor?extension=https://extensions.turbowarp.org/tms.js';
  };
  
  return (
    <div className={`w-full ${className}`}>
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h2 className="text-xl font-bold text-kid-blue mb-4">Expérimenter avec Scratch et l'IA</h2>
        
        <Tabs defaultValue="editor" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="editor" className="flex items-center justify-center">
              <Code className="w-4 h-4 mr-2" />
              Éditeur
            </TabsTrigger>
            <TabsTrigger value="examples" className="flex items-center justify-center">
              <BookOpen className="w-4 h-4 mr-2" />
              Exemples
            </TabsTrigger>
            <TabsTrigger value="ia-tools" className="flex items-center justify-center">
              <Brain className="w-4 h-4 mr-2" />
              Outils IA
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="editor">
            <div className="mb-4">
              <div className="flex space-x-2 mb-4">
                <Button 
                  variant={activeEditor === 'scratch' ? 'default' : 'outline'}
                  onClick={() => {
                    setActiveEditor('scratch');
                    setSelectedProjectId(null);
                    setIsLoading(true);
                    setLoadError(false);
                  }}
                >
                  <img src="https://scratch.mit.edu/favicon.ico" alt="Scratch" className="w-4 h-4 mr-2" />
                  Éditeur Scratch
                </Button>
                <Button 
                  variant={activeEditor === 'turbowarp' ? 'default' : 'outline'}
                  onClick={() => {
                    setActiveEditor('turbowarp');
                    setSelectedProjectId(null);
                    setIsLoading(true);
                    setLoadError(false);
                  }}
                >
                  <Bot className="w-4 h-4 mr-2" />
                  TurboWarp avec IA
                </Button>
              </div>
              
              <p className="mb-4">
                {activeEditor === 'turbowarp' 
                  ? "TurboWarp est une version améliorée de Scratch avec des extensions IA comme Teachable Machine."
                  : "Utilise les blocs Scratch pour créer ton propre programme en lien avec cette leçon sur l'IA."}
              </p>
            </div>
            
            <div className="relative w-full" style={{ height: '500px', overflow: 'hidden', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100 bg-opacity-70 z-10">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-kid-blue mx-auto mb-2"></div>
                    <p className="text-kid-blue font-medium">Chargement de l'éditeur...</p>
                  </div>
                </div>
              )}
              
              {loadError && (
                <div className="absolute inset-0 flex items-center justify-center bg-red-50 z-10">
                  <div className="text-center p-6">
                    <div className="text-red-500 text-5xl mb-4">⚠️</div>
                    <h3 className="text-xl font-bold text-red-700 mb-2">Erreur de chargement</h3>
                    <p className="text-red-600 mb-4">
                      L'éditeur Scratch n'a pas pu être chargé. Cela peut être dû à une connexion Internet instable 
                      ou à des restrictions de navigation.
                    </p>
                    <Button onClick={retryLoading} className="flex items-center">
                      <RefreshCcw className="w-4 h-4 mr-2" />
                      Réessayer
                    </Button>
                  </div>
                </div>
              )}
              
              <iframe
                ref={iframeRef}
                src={getEditorUrl()}
                width="100%"
                height="100%"
                className="absolute top-0 left-0 w-full h-full border-0"
                title="Éditeur Scratch"
                allow="camera; microphone; fullscreen"
                sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-downloads"
              ></iframe>
            </div>
            
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-bold text-kid-blue mb-2">Défi de codage:</h3>
              <p>
                {lessonId === 1 && "Crée un programme qui pose une question à l'utilisateur et répond différemment selon sa réponse, comme le ferait une IA simple."}
                {lessonId === 3 && "Simule un neurone artificiel simple qui prend une entrée, la multiplie par un poids, et produit une sortie."}
                {lessonId === 6 && "Utilise l'extension Teachable Machine pour créer un projet qui reconnaît différentes images ou objets."}
                {lessonId === 9 && "Programme un robot qui prend des décisions éthiques basées sur différents scénarios."}
                {!lessonId || ![1, 3, 6, 9].includes(lessonId) && "Expérimente avec les blocs pour créer un programme en lien avec cette leçon sur l'IA."}
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="examples">
            <h3 className="font-medium text-gray-800 mb-3">Projets exemples pour cette leçon:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {projectExamples.map((project) => (
                <div key={project.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <h4 className="font-bold text-kid-blue">{project.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{project.description}</p>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      project.difficulty === 'facile' ? 'bg-green-100 text-green-800' : 
                      project.difficulty === 'moyen' ? 'bg-yellow-100 text-yellow-800' : 
                      'bg-red-100 text-red-800'
                    }`}>
                      {project.difficulty}
                    </span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => loadProject(project)}
                    >
                      Ouvrir et modifier
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-blue-50 rounded-lg text-blue-800 text-sm">
              <p className="flex items-center">
                <Bot className="w-4 h-4 mr-2" />
                Ces projets exemples sont conçus pour montrer comment l'IA peut être simulée ou intégrée dans Scratch.
                Ouvre-les, explore comment ils fonctionnent, puis modifie-les pour créer ton propre projet !
              </p>
            </div>
          </TabsContent>
          
          <TabsContent value="ia-tools">
            <div className="space-y-4">
              <div className="border rounded-lg p-4">
                <h3 className="font-bold text-kid-blue mb-2 flex items-center">
                  <Brain className="w-5 h-5 mr-2" />
                  Teachable Machine
                </h3>
                <p className="text-gray-700 mb-3">
                  Teachable Machine te permet d'entraîner un modèle d'IA directement dans ton navigateur pour reconnaître des images,
                  des sons ou des poses. Tu peux ensuite l'utiliser dans tes projets Scratch via TurboWarp.
                </p>
                <div className="flex justify-between items-center">
                  <Button 
                    variant="outline"
                    onClick={() => window.open('https://teachablemachine.withgoogle.com/', '_blank')}
                  >
                    Créer un modèle
                  </Button>
                  <Button
                    onClick={() => {
                      setActiveEditor('turbowarp');
                      setSelectedProjectId(null);
                      setIsLoading(true);
                      if (iframeRef.current) {
                        iframeRef.current.src = 'https://turbowarp.org/editor?extension=https://extensions.turbowarp.org/tms.js';
                      }
                    }}
                  >
                    Ouvrir TurboWarp avec extension
                  </Button>
                </div>
              </div>
              
              <div className="border rounded-lg p-4">
                <h3 className="font-bold text-kid-blue mb-2">Guide d'intégration rapide</h3>
                <ol className="list-decimal list-inside space-y-2 text-sm">
                  <li>Va sur <a href="https://teachablemachine.withgoogle.com/" className="text-kid-blue hover:underline" target="_blank" rel="noopener noreferrer">Teachable Machine</a> et entraîne ton modèle</li>
                  <li>Exporte ton modèle et copie le lien</li>
                  <li>Dans TurboWarp, ajoute l'extension Teachable Machine</li>
                  <li>Utilise le bloc "charger le modèle [URL]" avec ton lien</li>
                  <li>Utilise les blocs "prédire depuis la vidéo" pour classifier</li>
                </ol>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium text-gray-800 mb-2">Autres extensions IA disponibles:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Button 
                    variant="outline" 
                    className="justify-start"
                    onClick={() => {
                      if (iframeRef.current) {
                        iframeRef.current.src = 'https://turbowarp.org/editor?extension=https://extensions.turbowarp.org/text-to-speech.js';
                        setIsLoading(true);
                      }
                    }}
                  >
                    Synthèse vocale
                  </Button>
                  <Button 
                    variant="outline" 
                    className="justify-start"
                    onClick={() => {
                      if (iframeRef.current) {
                        iframeRef.current.src = 'https://turbowarp.org/editor?extension=https://extensions.turbowarp.org/cloudlink.js';
                        setIsLoading(true);
                      }
                    }}
                  >
                    Communication cloud
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ScratchEditor;
