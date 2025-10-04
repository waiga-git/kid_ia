
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ExternalApp {
  name: string;
  description: string;
  url: string;
  image: string;
}

interface ExternalAppsProps {
  gameId: number;
}

const ExternalApps = ({ gameId }: ExternalAppsProps) => {
  // Liste des applications éducatives selon la catégorie du jeu
  const apps: Record<number, ExternalApp[]> = {
    1: [ // Applications sur la classification
      {
        name: "QuickDraw!",
        description: "Dessine des objets et vois si l'IA peut les reconnaître ! Un projet Google qui utilise l'apprentissage machine.",
        url: "https://quickdraw.withgoogle.com/",
        image: "https://images.unsplash.com/photo-1569098644584-210bcd375b59?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Teachable Machine",
        description: "Crée ton propre modèle de classification en entraînant l'ordinateur à reconnaître des images, des sons ou des poses.",
        url: "https://teachablemachine.withgoogle.com/",
        image: "https://images.unsplash.com/photo-1526378800651-c32d170fe6f8?auto=format&fit=crop&w=800&q=80"
      }
    ],
    2: [ // Applications sur la reconnaissance d'images
      {
        name: "Akinator",
        description: "Pense à un personnage et l'IA va essayer de deviner à qui tu penses en posant des questions.",
        url: "https://fr.akinator.com/",
        image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "AutoDraw",
        description: "Tu commences à dessiner et l'IA suggère ce qu'elle pense que tu essaies de dessiner !",
        url: "https://www.autodraw.com/",
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80"
      }
    ],
    3: [ // Applications sur la programmation et robotique
      {
        name: "Scratch",
        description: "Crée tes propres histoires, jeux et animations en utilisant la programmation par blocs.",
        url: "https://scratch.mit.edu/",
        image: "https://images.unsplash.com/photo-1581276879432-15e50529f34b?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Code.org",
        description: "Apprends à programmer avec des activités ludiques, inspirées de Star Wars, Minecraft, et plus encore.",
        url: "https://code.org/",
        image: "https://images.unsplash.com/photo-1603481546239-65e13c472d6e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    4: [ // Applications sur la déduction et analyse
      {
        name: "Mystery Science",
        description: "Explore des mystères scientifiques et résous des énigmes en utilisant la déduction.",
        url: "https://mysteryscience.com/",
        image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Detective Games for Kids",
        description: "Jeux de détective en ligne pour développer l'esprit critique et la résolution de problèmes.",
        url: "https://www.brainpop.com/",
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80"
      }
    ],
    5: [ // Applications sur l'apprentissage par renforcement
      {
        name: "LightBot",
        description: "Résous des puzzles en programmant un petit robot pour illuminer des cases bleues.",
        url: "https://lightbot.com/",
        image: "https://images.unsplash.com/photo-1563281498297-9fe5fa8252b5?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "CS First",
        description: "Projets de codage qui montrent comment utiliser le code pour résoudre des problèmes.",
        url: "https://csfirst.withgoogle.com/",
        image: "https://images.unsplash.com/photo-1596457943457-b464de064a5e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    6: [ // Applications sur la musique et créativité
      {
        name: "Chrome Music Lab",
        description: "Expérimente avec le son et découvre comment la musique fonctionne avec des expériences interactives.",
        url: "https://musiclab.chromeexperiments.com/",
        image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Incredibox",
        description: "Crée tes propres morceaux de musique en plaçant des beatboxers virtuels sur la scène.",
        url: "https://www.incredibox.com/",
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80"
      }
    ]
  };

  // Sélectionner les applications correspondant au jeu actuel
  const gameApps = apps[gameId] || [];
  
  if (gameApps.length === 0) {
    return null;
  }
  
  return (
    <div className="mt-8">
      <h3 className="text-2xl font-bold text-kid-blue mb-4">Applications recommandées</h3>
      <p className="mb-4">
        Découvre ces applications éducatives qui t'aideront à mieux comprendre les concepts d'IA présentés dans ce jeu :
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {gameApps.map((app, index) => (
          <a href={app.url} target="_blank" rel="noopener noreferrer" key={index} 
             className="block group hover:no-underline">
            <Card className="overflow-hidden transition-all hover:shadow-lg">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={app.image} 
                  alt={app.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <h4 className="absolute bottom-4 left-4 text-xl font-bold text-white drop-shadow-md">
                  {app.name}
                </h4>
              </div>
              <CardContent className="p-4">
                <p className="text-gray-700">{app.description}</p>
                <Button className="mt-3 bg-kid-green hover:bg-green-600 rounded-full">
                  Ouvrir l'application
                </Button>
              </CardContent>
            </Card>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ExternalApps;
