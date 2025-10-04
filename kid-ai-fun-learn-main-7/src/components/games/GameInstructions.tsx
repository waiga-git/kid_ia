
import { Award, Trophy, Star, Gamepad, Music } from "lucide-react";

interface GameInstructionsProps {
  gameId: number;
}

const GameInstructions = ({ gameId }: GameInstructionsProps) => {
  return (
    <div className="game-instructions animate-fade-in">
      <h2 className="text-2xl font-bold text-kid-blue mb-4">Comment jouer</h2>
      
      {gameId === 1 && (
        <>
          <div className="bg-kid-yellow/40 p-6 rounded-2xl mb-6">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-xl font-bold text-kid-orange mb-3">Objectif du jeu</h3>
                <p className="mb-3">
                  Dans "Trie comme une IA", ton robot a besoin d'aide pour trier correctement des objets. 
                  Tu dois l'aider à placer chaque objet dans la bonne catégorie en tenant compte de leurs 
                  caractéristiques comme la couleur, la forme et la taille.
                </p>
                <p>
                  Plus tu avances dans le jeu, plus il devient difficile car les règles de tri 
                  deviennent plus complexes, exactement comme une IA qui apprend à reconnaître 
                  des motifs de plus en plus subtils !
                </p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1535378917042-10a22c95931a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="Robot triant des objets" 
                className="rounded-xl h-80 w-full object-cover"
              />
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="text-xl font-bold text-kid-orange mb-3">Étapes du jeu</h3>
            <ol className="list-decimal ml-6 space-y-3">
              <li>Observe attentivement les objets déjà triés dans chaque catégorie.</li>
              <li>Essaie de comprendre la règle qui a été utilisée pour les trier (par couleur, par forme, etc.).</li>
              <li>Un nouvel objet apparaît. À toi de le placer dans la bonne catégorie !</li>
              <li>Si tu as raison, le robot te félicite et tu gagnes des points.</li>
              <li>Si tu te trompes, le robot t'explique pourquoi et te donne un indice pour la prochaine fois.</li>
            </ol>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-bold text-kid-blue mb-3 flex items-center gap-2">
              <Trophy className="text-yellow-500" /> Deviens un expert !
            </h3>
            <p>
              Plus tu joues, plus tu développes ton sens de l'observation et ta logique.
              Tu comprends aussi comment les intelligences artificielles apprennent à
              reconnaître des motifs et à classer des informations. C'est exactement comme
              ça que fonctionnent les IA qui peuvent identifier des chats sur des photos !
            </p>
          </div>
        </>
      )}

      {gameId === 2 && (
        <>
          <div className="bg-kid-purple/40 p-6 rounded-2xl mb-6">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-xl font-bold text-kid-blue mb-3">Objectif du jeu</h3>
                <p className="mb-3">
                  Dans "Devine l'image", l'IA dessine une image petit à petit, et ton défi est de
                  deviner ce que cette image représente le plus rapidement possible !
                </p>
                <p>
                  Ce jeu te montre comment les intelligences artificielles reconnaissent des images
                  à partir de caractéristiques visuelles, et comment elles peuvent même créer des dessins.
                </p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1558244661-d248897f7bc4?auto=format&fit=crop&w=800&q=80" 
                alt="Dessin progressif" 
                className="rounded-xl h-80 w-full object-cover"
              />
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="text-xl font-bold text-kid-blue mb-3">Comment jouer</h3>
            <ol className="list-decimal ml-6 space-y-3">
              <li>Une image commence à être dessinée ligne par ligne.</li>
              <li>Tu as un temps limité pour deviner ce que l'image représente.</li>
              <li>Plus tu devines vite, plus tu gagnes de points !</li>
              <li>Tu peux utiliser des indices, mais cela réduit ton score final.</li>
              <li>À la fin de chaque manche, l'IA t'explique comment elle a créé l'image.</li>
            </ol>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-bold text-kid-purple mb-3 flex items-center gap-2">
              <Award className="text-yellow-500" /> Astuce de pro
            </h3>
            <p>
              Essaie de repérer les formes générales en premier ! Les IA qui créent des images
              commencent souvent par les contours principaux avant d'ajouter les détails.
              Plus tu joues, plus tu développeras ta capacité à reconnaître rapidement
              des motifs visuels, exactement comme une IA !
            </p>
          </div>
        </>
      )}

      {gameId === 3 && (
        <>
          <div className="bg-kid-green/40 p-6 rounded-2xl mb-6">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-xl font-bold text-kid-green mb-3">Objectif du jeu</h3>
                <p className="mb-3">
                  Dans "Crée ton robot", tu vas concevoir et programmer un robot virtuel qui
                  pourra accomplir des tâches spécifiques dans un environnement de jeu.
                </p>
                <p>
                  Tu apprendras les bases de la programmation et comment les robots apprennent
                  à réaliser des actions grâce à des instructions précises.
                </p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=800&q=80" 
                alt="Robot en construction" 
                className="rounded-xl h-80 w-full object-cover"
              />
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="text-xl font-bold text-kid-green mb-3">Étapes de création</h3>
            <ol className="list-decimal ml-6 space-y-3">
              <li>Choisis l'apparence de ton robot parmi différents modèles.</li>
              <li>Ajoute des capteurs (caméra, microphone, etc.) pour lui permettre de percevoir son environnement.</li>
              <li>Programme des actions en utilisant des blocs de commandes simples à assembler.</li>
              <li>Teste ton robot dans différents défis et améliore sa programmation.</li>
              <li>Partage ta création avec tes amis et découvre leurs robots !</li>
            </ol>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-bold text-kid-green mb-3 flex items-center gap-2">
              <Star className="text-yellow-500" /> Le savais-tu ?
            </h3>
            <p>
              Les robots et les IA utilisent ce qu'on appelle des "algorithmes" - des séries d'instructions
              précises qui leur permettent de résoudre des problèmes. En créant ton robot virtuel,
              tu découvres exactement comment les ingénieurs programment des robots réels et
              des assistants virtuels comme les chatbots !
            </p>
          </div>
        </>
      )}
      
      {gameId === 6 && (
        <>
          <div className="bg-kid-pink/40 p-6 rounded-2xl mb-6">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-xl font-bold text-kid-pink mb-3">Objectif du jeu</h3>
                <p className="mb-3">
                  Dans "Compositeur IA", tu vas créer de la musique avec l'aide de l'intelligence artificielle ! 
                  Tu pourras composer tes propres mélodies et découvrir comment les IA peuvent nous aider 
                  dans la création artistique.
                </p>
                <p>
                  L'IA t'aidera à générer des idées musicales, à comprendre les structures et même
                  à transformer ta composition selon différents styles musicaux !
                </p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=800&q=80" 
                alt="Compositeur musical" 
                className="rounded-xl h-80 w-full object-cover"
              />
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="text-xl font-bold text-kid-pink mb-3">Comment composer</h3>
            <ol className="list-decimal ml-6 space-y-3">
              <li>Commence par choisir ton instrument préféré parmi les options disponibles.</li>
              <li>Clique sur les cases de la grille musicale pour ajouter ou supprimer des notes.</li>
              <li>Chaque colonne représente une note différente (do, ré, mi, fa, sol, la, si, do).</li>
              <li>Chaque ligne représente un moment dans le temps où les notes seront jouées.</li>
              <li>Appuie sur "Jouer" pour écouter ta création !</li>
              <li>Si tu manques d'inspiration, demande à l'IA de générer une mélodie pour toi.</li>
              <li>Tu peux ensuite modifier la suggestion de l'IA ou l'utiliser comme point de départ.</li>
              <li>Ajuste le tempo (vitesse) et le volume selon tes préférences.</li>
            </ol>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-bold text-kid-pink mb-3 flex items-center gap-2">
              <Music className="text-kid-pink" /> Deviens un compositeur IA !
            </h3>
            <p className="mb-4">
              En jouant à ce jeu, tu découvriras comment les intelligences artificielles peuvent 
              nous aider à créer de la musique. Les IA musicales ont étudié des milliers de chansons 
              pour apprendre comment les notes s'assemblent harmonieusement.
            </p>
            <div className="bg-kid-pink/10 p-4 rounded-lg">
              <h4 className="font-bold text-kid-blue mb-2">Le savais-tu ?</h4>
              <p>
                Des artistes du monde entier utilisent déjà l'IA pour créer de nouvelles musiques !
                Certains compositeurs utilisent l'IA pour générer des mélodies qu'ils arrangent 
                ensuite, tandis que d'autres lui demandent de créer des accompagnements pour leurs chansons.
              </p>
            </div>
          </div>
        </>
      )}
      
      {/* For any other game ID, show a generic message */}
      {(gameId > 3 && gameId !== 6) && (
        <div className="bg-kid-blue/20 p-6 rounded-2xl mb-6 text-center">
          <Gamepad className="h-16 w-16 mx-auto mb-4 text-kid-blue" />
          <h3 className="text-xl font-bold text-kid-blue mb-3">Instructions en cours de préparation</h3>
          <p className="mb-4">
            Notre équipe est en train de finaliser les instructions détaillées pour ce jeu passionnant. 
            Reviens bientôt pour découvrir comment jouer !
          </p>
          <p>
            En attendant, tu peux essayer nos autres jeux disponibles.
          </p>
        </div>
      )}
    </div>
  );
};

export default GameInstructions;
