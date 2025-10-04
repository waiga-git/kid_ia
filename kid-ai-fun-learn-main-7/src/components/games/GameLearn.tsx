
import { Puzzle, Brain, BookOpen, GraduationCap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface GameLearnProps {
  gameId: number;
}

const GameLearn = ({ gameId }: GameLearnProps) => {
  return (
    <div className="game-learn animate-fade-in">
      <h2 className="text-2xl font-bold text-kid-blue mb-6">L'IA expliquée</h2>
      
      {gameId === 1 && (
        <>
          <div className="mb-8">
            <div className="relative">
              <div className="md:w-3/4">
                <h3 className="text-xl font-bold text-kid-orange mb-4">Qu'est-ce que la classification ?</h3>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <p className="mb-4 leading-relaxed">
                    La classification est l'une des tâches principales que les intelligences artificielles 
                    apprennent à faire. C'est la capacité de ranger des objets ou des informations dans 
                    différentes catégories selon leurs caractéristiques.
                  </p>
                  <p className="mb-6 leading-relaxed">
                    C'est un peu comme si tu rangeais tes jouets : les voitures ensemble, 
                    les poupées ensemble, et les livres ensemble. L'IA fait la même chose, 
                    mais elle doit apprendre à reconnaître ce qui fait qu'un objet appartient 
                    à une catégorie plutôt qu'à une autre.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <img 
                      src="https://images.unsplash.com/photo-1585909695284-32d2985ac1c0?auto=format&fit=crop&w=800&q=80" 
                      alt="Classification d'objets" 
                      className="rounded-lg h-60 w-full object-cover"
                    />
                    <div>
                      <h4 className="text-lg font-bold text-kid-blue mb-2">Comment une IA trie-t-elle ?</h4>
                      <p className="leading-relaxed">
                        Les IA apprennent à reconnaître des motifs en étudiant beaucoup d'exemples. 
                        Par exemple, pour reconnaître un chat, l'IA a d'abord vu des milliers de photos 
                        de chats et a appris quelles caractéristiques sont importantes : les oreilles 
                        pointues, les moustaches, la forme du corps, etc.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 -translate-x-10">
                <Brain className="h-32 w-32 text-kid-orange opacity-20" />
              </div>
            </div>
          </div>
          
          <div className="mb-8">
            <h3 className="text-xl font-bold text-kid-orange mb-4">Applications dans le monde réel</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="overflow-hidden">
                <div className="h-48 bg-kid-blue/20 relative">
                  <img 
                    src="https://images.unsplash.com/photo-1535378620166-273708d44e4c?auto=format&fit=crop&w=800&q=80" 
                    alt="Reconnaissance d'images" 
                    className="h-full w-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                    <h4 className="font-bold text-white text-lg">Reconnaissance d'images</h4>
                  </div>
                </div>
                <CardContent className="p-4">
                  <p className="text-sm">
                    Les IA peuvent identifier des objets, des animaux ou des personnes sur des photos grâce à la classification.
                    Par exemple, elles peuvent reconnaître un chien, un chat, ou même différentes races d'animaux.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="overflow-hidden">
                <div className="h-48 bg-kid-yellow/20 relative">
                  <img 
                    src="https://images.unsplash.com/photo-1599507593499-a3f7d7d97667?auto=format&fit=crop&w=800&q=80" 
                    alt="Filtrage des emails" 
                    className="h-full w-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                    <h4 className="font-bold text-white text-lg">Filtrage des emails</h4>
                  </div>
                </div>
                <CardContent className="p-4">
                  <p className="text-sm">
                    La classification aide à séparer les emails importants des spams.
                    L'IA analyse le contenu de l'email pour déterminer s'il s'agit d'un message légitime ou d'un spam.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="overflow-hidden">
                <div className="h-48 bg-kid-green/20 relative">
                  <img 
                    src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80" 
                    alt="Diagnostic médical" 
                    className="h-full w-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                    <h4 className="font-bold text-white text-lg">Diagnostic médical</h4>
                  </div>
                </div>
                <CardContent className="p-4">
                  <p className="text-sm">
                    Les IA aident les médecins en classifiant des images médicales pour repérer des maladies.
                    Elles peuvent analyser des radiographies et détecter des anomalies que même les médecins pourraient manquer.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
          
          <div className="bg-kid-orange/10 p-6 rounded-xl">
            <div className="flex items-start gap-4">
              <BookOpen className="text-kid-orange h-12 w-12 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-kid-orange mb-2">Pour aller plus loin</h3>
                <p className="mb-4">
                  La classification est une technique d'apprentissage supervisé, ce qui signifie que l'IA apprend 
                  à partir d'exemples étiquetés (on lui montre des images en lui disant "ceci est un chat", 
                  "ceci est un chien", etc.).
                </p>
                <div className="bg-white p-4 rounded-lg">
                  <h4 className="font-bold text-kid-blue mb-2">Activité bonus</h4>
                  <p>
                    Essaie de classer les objets autour de toi selon différentes caractéristiques : 
                    par couleur, par forme, par taille, par matériau... Comme une IA, tu peux trouver 
                    plusieurs façons de regrouper les mêmes objets !
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
      
      {gameId === 2 && (
        <>
          <div className="mb-8">
            <h3 className="text-xl font-bold text-kid-purple mb-4">La vision par ordinateur</h3>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <p className="mb-4 leading-relaxed">
                La vision par ordinateur est la capacité d'une IA à "voir" et comprendre les images, 
                comme reconnaître des objets, des personnes ou des actions dans des photos ou des vidéos.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <img 
                  src="https://images.unsplash.com/photo-1558442086-8ea19a79a8fa?auto=format&fit=crop&w=800&q=80" 
                  alt="Vision par ordinateur" 
                  className="rounded-lg h-60 w-full object-cover"
                />
                <div>
                  <h4 className="text-lg font-bold text-kid-blue mb-2">Comment l'IA voit-elle ?</h4>
                  <p className="leading-relaxed">
                    Pour une IA, une image est une grille de points colorés (pixels). L'IA analyse 
                    les motifs formés par ces pixels pour identifier des formes, des contours et 
                    des objets. C'est un peu comme un puzzle où l'IA doit reconstituer ce que 
                    l'image représente !
                  </p>
                  <div className="mt-4 bg-kid-purple/10 p-3 rounded-lg">
                    <p className="text-sm">
                      <strong>Le savais-tu ?</strong> Les IA peuvent maintenant reconnaître les émotions 
                      sur les visages des personnes en analysant la position des yeux, de la bouche et 
                      des sourcils !
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mb-8 bg-kid-purple/20 p-6 rounded-xl">
            <h3 className="text-xl font-bold text-kid-purple mb-3">L'IA et l'art</h3>
            <p className="mb-4 leading-relaxed">
              Aujourd'hui, les IA peuvent aussi créer des images ! Des outils comme DALL-E, 
              Midjourney ou Stable Diffusion peuvent générer des illustrations à partir de 
              descriptions textuelles. C'est comme si l'IA avait appris à dessiner en 
              étudiant des millions d'œuvres d'art !
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <img 
                src="https://images.unsplash.com/photo-1646617747630-7c1693aaaef6?auto=format&fit=crop&w=800&q=80" 
                alt="Art généré par IA" 
                className="rounded-lg h-60 w-full object-cover"
              />
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-bold text-kid-blue mb-2">Comment ça marche ?</h4>
                <p className="leading-relaxed">
                  Les IA génératives ont étudié des millions d'images et ont appris les relations 
                  entre les mots et les images. Quand tu écris "chat orange jouant avec une balle bleue", 
                  l'IA comprend comment combiner les éléments "chat", "orange", "jouer", "balle" et "bleu" 
                  pour créer une image cohérente.
                </p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white p-4">
              <div className="mb-3 flex items-center gap-2">
                <div className="bg-kid-purple h-8 w-8 rounded-full flex items-center justify-center text-white font-bold">1</div>
                <h4 className="font-bold text-kid-purple">Collecte de données</h4>
              </div>
              <p className="text-sm">
                L'IA est entraînée sur des millions d'images étiquetées pour apprendre à reconnaître des motifs visuels.
              </p>
            </Card>
            
            <Card className="bg-white p-4">
              <div className="mb-3 flex items-center gap-2">
                <div className="bg-kid-purple h-8 w-8 rounded-full flex items-center justify-center text-white font-bold">2</div>
                <h4 className="font-bold text-kid-purple">Apprentissage</h4>
              </div>
              <p className="text-sm">
                L'IA apprend à extraire des caractéristiques des images, comme les bords, les textures et les formes.
              </p>
            </Card>
            
            <Card className="bg-white p-4">
              <div className="mb-3 flex items-center gap-2">
                <div className="bg-kid-purple h-8 w-8 rounded-full flex items-center justify-center text-white font-bold">3</div>
                <h4 className="font-bold text-kid-purple">Reconnaissance</h4>
              </div>
              <p className="text-sm">
                Une fois entraînée, l'IA peut identifier des objets dans de nouvelles images qu'elle n'a jamais vues.
              </p>
            </Card>
          </div>
        </>
      )}
      
      {gameId === 3 && (
        <>
          <div className="mb-8">
            <h3 className="text-xl font-bold text-kid-green mb-4">Les bases de la robotique</h3>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <p className="mb-4 leading-relaxed">
                Les robots sont des machines programmées pour effectuer des tâches spécifiques. 
                Ils peuvent être physiques comme les robots industriels ou virtuels comme les assistants vocaux.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <img 
                  src="https://images.unsplash.com/photo-1535378620166-273708d44e4c?auto=format&fit=crop&w=800&q=80" 
                  alt="Robot" 
                  className="rounded-lg h-60 w-full object-cover"
                />
                <div>
                  <h4 className="text-lg font-bold text-kid-blue mb-2">Comment fonctionne un robot ?</h4>
                  <p className="leading-relaxed mb-4">
                    Un robot a besoin de trois éléments principaux pour fonctionner correctement :
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="bg-kid-green rounded-full h-6 w-6 flex items-center justify-center text-white font-bold flex-shrink-0">1</div>
                      <div>
                        <strong className="text-kid-blue">Des capteurs</strong> pour percevoir le monde (caméras, microphones, capteurs de distance...)
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-kid-green rounded-full h-6 w-6 flex items-center justify-center text-white font-bold flex-shrink-0">2</div>
                      <div>
                        <strong className="text-kid-blue">Un "cerveau"</strong> (ordinateur) qui traite les informations et prend des décisions
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-kid-green rounded-full h-6 w-6 flex items-center justify-center text-white font-bold flex-shrink-0">3</div>
                      <div>
                        <strong className="text-kid-blue">Des actionneurs</strong> pour agir (bras mécaniques, roues, haut-parleurs...)
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mb-8 bg-kid-green/20 p-6 rounded-xl">
            <h3 className="text-xl font-bold text-kid-green mb-3">La programmation</h3>
            <p className="mb-4 leading-relaxed">
              Programmer un robot, c'est lui donner des instructions précises pour qu'il sache 
              quoi faire. C'est comme écrire une recette de cuisine très détaillée !
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-bold text-kid-blue mb-2">Le langage de programmation</h4>
                <p className="leading-relaxed">
                  Les humains utilisent des langages spéciaux pour communiquer avec les ordinateurs 
                  et les robots. Il en existe plusieurs comme Python, Scratch (pour les enfants), 
                  JavaScript et bien d'autres. Ils permettent de traduire nos idées en instructions 
                  que la machine peut comprendre.
                </p>
                <div className="mt-4 bg-gray-100 p-3 rounded text-sm font-mono">
                  <p># Exemple de code Python pour un robot</p>
                  <p>if robot.detect_object():</p>
                  <p className="ml-4">robot.take_photo()</p>
                  <p className="ml-4">robot.say("J'ai trouvé quelque chose!")</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-bold text-kid-blue mb-2">Les robots autour de nous</h4>
                <p className="leading-relaxed mb-3">
                  Les robots sont partout : robots aspirateurs, assistants vocaux comme Alexa ou Siri, 
                  bras robotiques dans les usines, voitures autonomes, et même robots explorateurs 
                  sur Mars comme le rover Perseverance !
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-kid-blue/10 p-2 rounded text-center">
                    <p className="text-sm font-medium">Robot aspirateur</p>
                  </div>
                  <div className="bg-kid-blue/10 p-2 rounded text-center">
                    <p className="text-sm font-medium">Drones</p>
                  </div>
                  <div className="bg-kid-blue/10 p-2 rounded text-center">
                    <p className="text-sm font-medium">Assistant vocal</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-4 mb-4">
              <GraduationCap className="h-12 w-12 text-kid-green" />
              <h3 className="text-xl font-bold text-kid-green">IA et robotique</h3>
            </div>
            <p className="mb-4 leading-relaxed">
              Les robots modernes utilisent l'intelligence artificielle pour apprendre de leur 
              environnement et s'améliorer avec le temps. Par exemple, un robot aspirateur apprend 
              la disposition de ta maison pour nettoyer plus efficacement !
            </p>
            <div className="bg-kid-green/10 p-4 rounded-lg">
              <h4 className="font-bold text-kid-blue mb-2">Activité à faire à la maison</h4>
              <p>
                Imagine que tu es un robot et demande à un ami de te "programmer" pour accomplir 
                une tâche simple, comme préparer un sandwich. Il doit te donner des instructions 
                très précises, et tu dois les suivre exactement !
              </p>
            </div>
          </div>
        </>
      )}
      
      {gameId === 4 && (
        <div className="bg-kid-blue/10 p-6 rounded-xl mb-8">
          <h3 className="text-xl font-bold text-kid-blue mb-4">L'IA détective</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="mb-4 leading-relaxed">
                Les IA peuvent analyser de grandes quantités de données pour trouver des indices et résoudre des mystères, 
                tout comme un détective ! Elles recherchent des motifs, des anomalies ou des connexions qui pourraient 
                échapper à l'œil humain.
              </p>
              <p className="leading-relaxed">
                Dans ce jeu, tu apprendras comment les IA peuvent aider à résoudre des problèmes complexes en analysant 
                des informations et en faisant des déductions logiques.
              </p>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1569511166285-c217b2a72e44?auto=format&fit=crop&w=800&q=80" 
              alt="Détective" 
              className="rounded-lg h-full w-full object-cover"
            />
          </div>
          
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-white p-4">
              <h4 className="font-bold text-kid-blue mb-2">Analyse de données</h4>
              <p className="text-sm">
                Les IA peuvent examiner des millions de documents en quelques secondes pour trouver des informations pertinentes.
              </p>
            </Card>
            <Card className="bg-white p-4">
              <h4 className="font-bold text-kid-blue mb-2">Reconnaissance de motifs</h4>
              <p className="text-sm">
                Elles peuvent détecter des motifs récurrents ou des anomalies qui pourraient échapper aux humains.
              </p>
            </Card>
            <Card className="bg-white p-4">
              <h4 className="font-bold text-kid-blue mb-2">Prédiction</h4>
              <p className="text-sm">
                À partir des données analysées, les IA peuvent prédire des événements futurs ou des comportements probables.
              </p>
            </Card>
          </div>
        </div>
      )}
      
      {gameId === 5 && (
        <div className="bg-kid-red/10 p-6 rounded-xl mb-8">
          <h3 className="text-xl font-bold text-kid-red mb-4">L'apprentissage par renforcement</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="mb-4 leading-relaxed">
                L'apprentissage par renforcement est une technique où l'IA apprend par essais et erreurs, 
                comme un enfant qui apprend à faire du vélo. Quand elle fait quelque chose de bien, 
                elle reçoit une "récompense", et quand elle fait une erreur, elle reçoit une "pénalité".
              </p>
              <p className="leading-relaxed">
                Avec le temps, l'IA apprend à faire les choix qui maximisent ses récompenses. 
                C'est exactement comme ça que les IA ont appris à jouer et à battre les meilleurs 
                joueurs humains aux échecs, au go et aux jeux vidéo !
              </p>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1561731172-9d906d7b13af?auto=format&fit=crop&w=800&q=80" 
              alt="Course de robots" 
              className="rounded-lg h-full w-full object-cover"
            />
          </div>
          
          <div className="mt-6 bg-white p-4 rounded-lg">
            <h4 className="font-bold text-kid-blue mb-2">Comment ton robot apprend dans le jeu</h4>
            <ol className="list-decimal ml-6 space-y-2">
              <li>Au début, ton robot de course fait beaucoup d'erreurs et se cogne souvent aux obstacles.</li>
              <li>À chaque course, il se souvient de ses erreurs et essaie de s'améliorer.</li>
              <li>Plus tu joues, plus ton robot devient intelligent et rapide !</li>
              <li>Après plusieurs parties, il peut même découvrir des raccourcis et des stratégies que tu n'avais pas prévus !</li>
            </ol>
          </div>
        </div>
      )}
      
      {gameId === 6 && (
        <div className="bg-kid-pink/10 p-6 rounded-xl mb-8">
          <h3 className="text-xl font-bold text-kid-pink mb-4">L'IA et la musique</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="mb-4 leading-relaxed">
                Les intelligences artificielles peuvent aujourd'hui composer de la musique, 
                créer des accompagnements ou même imiter le style de grands compositeurs comme 
                Mozart ou des groupes modernes !
              </p>
              <p className="leading-relaxed">
                Pour cela, l'IA a étudié des milliers de morceaux de musique pour comprendre 
                comment les notes s'enchaînent, comment créer des mélodies agréables, et comment 
                combiner différents instruments.
              </p>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=800&q=80" 
              alt="Musique" 
              className="rounded-lg h-full w-full object-cover"
            />
          </div>
          
          <div className="mt-6 bg-white p-4 rounded-lg">
            <h4 className="font-bold text-kid-blue mb-2">Ce que tu vas découvrir dans ce jeu</h4>
            <ul className="list-disc ml-6 space-y-2">
              <li>Comment les IA peuvent analyser des mélodies et les transformer</li>
              <li>Comment créer tes propres compositions avec l'aide de l'IA</li>
              <li>Les différents styles musicaux que les IA peuvent apprendre</li>
              <li>Comment combiner ta créativité humaine avec les capacités de l'IA</li>
            </ul>
          </div>
        </div>
      )}
      
      {/* Pour les autres jeux */}
      {gameId > 6 && (
        <div className="bg-kid-blue/20 p-6 rounded-2xl mb-6 text-center">
          <Puzzle className="h-16 w-16 mx-auto mb-4 text-kid-blue" />
          <h3 className="text-xl font-bold text-kid-blue mb-3">Contenu en cours de création</h3>
          <p className="mb-4">
            Notre équipe d'experts en IA est en train de préparer du contenu éducatif passionnant 
            pour ce jeu. Reviens bientôt pour en apprendre plus sur les concepts d'IA liés à ce jeu !
          </p>
        </div>
      )}
    </div>
  );
};

export default GameLearn;
