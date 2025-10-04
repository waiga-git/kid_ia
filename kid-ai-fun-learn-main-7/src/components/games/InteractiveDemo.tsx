import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Check, X, Save, Download, RefreshCcw } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface InteractiveDemoProps {
  gameId: number;
}

const InteractiveDemo = ({ gameId }: InteractiveDemoProps) => {
  const [items, setItems] = useState<string[]>([]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string>("");
  const [step, setStep] = useState(1);
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [currentImage, setCurrentImage] = useState<string>("");
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [guesses, setGuesses] = useState<string[]>([]);
  
  // Robot creation state
  const [robotAppearance, setRobotAppearance] = useState<number>(1);
  const [robotName, setRobotName] = useState<string>("");
  const [robotSensors, setRobotSensors] = useState<string[]>(["camera"]);
  const [robotColor, setRobotColor] = useState<string>("blue");
  const [robotAbilities, setRobotAbilities] = useState<string[]>([]);
  const [robotProgramBlocks, setRobotProgramBlocks] = useState<string[]>(["detect", "take_photo", "analyze"]);
  const [robotBuilt, setRobotBuilt] = useState<boolean>(false);
  const [robotTesting, setRobotTesting] = useState<boolean>(false);
  const [testScenario, setTestScenario] = useState<number>(0);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    resetGame();
  }, [gameId, level]);
  
  const resetGame = () => {
    setSelectedItems([]);
    setFeedback("");
    setStep(1);
    setShowExplanation(false);
    setGuesses([]);
    setRobotBuilt(false);
    setRobotTesting(false);
    setTestScenario(0);
    
    // Configuration spécifique à chaque jeu
    if (gameId === 1) { // Trie comme une IA
      if (level === 1) {
        setItems(["🔴 Cercle rouge", "🟢 Cercle vert", "🟡 Cercle jaune", "🔶 Triangle orange", "🟦 Carré bleu", "🟪 Carré violet"]);
      } else if (level === 2) {
        setItems(["🍎 Pomme", "🍊 Orange", "🍋 Citron", "🥦 Brocoli", "🥕 Carotte", "🍇 Raisin"]);
      }
    } else if (gameId === 2) { // Devine l'image
      const images = [
        "https://images.unsplash.com/photo-1579273168832-1c6639363dad?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1598755257130-c2aaca1f061c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=800&q=80"
      ];
      setCurrentImage(images[level - 1]);
      setTimeLeft(30);
    } else if (gameId === 3) { // Crée ton robot
      // Configuration par défaut pour le robot
      setRobotAppearance(1);
      setRobotName("");
      setRobotSensors(["camera"]);
      setRobotColor("blue");
      setRobotAbilities([]);
      setRobotProgramBlocks(["detect", "take_photo", "analyze"]);
    }
  };
  
  const handleItemClick = (item: string) => {
    if (gameId === 1) {
      if (selectedItems.includes(item)) {
        setSelectedItems(selectedItems.filter(i => i !== item));
      } else {
        setSelectedItems([...selectedItems, item]);
      }
    }
  };
  
  const checkAnswer = () => {
    if (gameId === 1) {
      let correctSet: Set<string>;
      
      if (level === 1) {
        correctSet = new Set(["🔴 Cercle rouge", "🟢 Cercle vert", "🟡 Cercle jaune"]);
      } else if (level === 2) {
        correctSet = new Set(["🍎 Pomme", "🍊 Orange", "🍋 Citron"]);
      } else {
        correctSet = new Set([]);
      }
      
      const allCorrect = selectedItems.length === correctSet.size && 
                          selectedItems.every(item => correctSet.has(item));
      
      if (allCorrect) {
        const newScore = score + (level * 10);
        setScore(newScore);
        setFeedback(`Bravo ! Tu as correctement identifié le groupe. Tu gagnes ${level * 10} points!`);
        setStep(2);
      } else {
        setFeedback("Pas tout à fait ! Réfléchis à ce que ces objets ont en commun.");
      }
    }
  };
  
  const nextLevel = () => {
    if (level < 3) {
      setLevel(level + 1);
    } else {
      setFeedback("Félicitations ! Tu as terminé tous les niveaux de ce jeu !");
    }
  };
  
  const handleGuess = (isCorrect: boolean) => {
    if (gameId === 2) {
      if (isCorrect) {
        const pointsGained = Math.ceil(timeLeft / 3);
        const newScore = score + pointsGained;
        setScore(newScore);
        setFeedback(`Bravo ! Tu as deviné correctement ! +${pointsGained} points`);
        setShowExplanation(true);
      } else {
        setGuesses([...guesses, isCorrect ? "correct" : "incorrect"]);
        setFeedback("Pas tout à fait, essaie encore !");
      }
    }
  };

  // Robot creation functions
  const toggleSensor = (sensor: string) => {
    if (robotSensors.includes(sensor)) {
      setRobotSensors(robotSensors.filter(s => s !== sensor));
    } else {
      setRobotSensors([...robotSensors, sensor]);
    }
  };

  const toggleAbility = (ability: string) => {
    if (robotAbilities.includes(ability)) {
      setRobotAbilities(robotAbilities.filter(a => a !== ability));
    } else {
      setRobotAbilities([...robotAbilities, ability]);
    }
  };

  const addProgramBlock = (block: string) => {
    setRobotProgramBlocks([...robotProgramBlocks, block]);
  };

  const removeProgramBlock = (index: number) => {
    const newBlocks = [...robotProgramBlocks];
    newBlocks.splice(index, 1);
    setRobotProgramBlocks(newBlocks);
  };

  const buildRobot = () => {
    if (!robotName) {
      toast({
        title: "Nom requis",
        description: "Ton robot a besoin d'un nom !",
        variant: "destructive"
      });
      return;
    }

    if (robotSensors.length === 0) {
      toast({
        title: "Capteurs requis",
        description: "Ton robot a besoin d'au moins un capteur pour percevoir son environnement.",
        variant: "destructive"
      });
      return;
    }

    if (robotProgramBlocks.length < 2) {
      toast({
        title: "Programme incomplet",
        description: "Ajoute au moins deux blocs de programme pour que ton robot puisse fonctionner.",
        variant: "destructive"
      });
      return;
    }

    setRobotBuilt(true);
    setStep(2);
    setScore(score + 50);
    
    toast({
      title: "Robot construit !",
      description: `${robotName} est prêt à être testé ! +50 points`,
      variant: "default"
    });
  };

  const testRobot = () => {
    setRobotTesting(true);
    setTestScenario(1);
    toast({
      title: "Test en cours",
      description: "Ton robot est en train d'analyser son environnement...",
      variant: "default"
    });

    // Simule un délai pour l'analyse
    setTimeout(() => {
      setTestScenario(2);
      setScore(score + 25);
      toast({
        title: "Objet détecté !",
        description: "Ton robot a identifié un objet ! +25 points",
        variant: "default"
      });
    }, 2000);
  };

  const saveRobot = () => {
    setScore(score + 100);
    toast({
      title: "Robot sauvegardé !",
      description: `${robotName} a été ajouté à ta collection de robots ! +100 points`,
      variant: "default"
    });
  };

  const getRobotEmoji = () => {
    const baseEmoji = "🤖";
    switch(robotAppearance) {
      case 1: return baseEmoji;
      case 2: return "🦾";
      case 3: return "👾";
      default: return baseEmoji;
    }
  };

  const getColorClass = () => {
    switch(robotColor) {
      case "blue": return "bg-kid-blue";
      case "green": return "bg-kid-green";
      case "orange": return "bg-kid-orange";
      case "purple": return "bg-kid-purple";
      default: return "bg-kid-blue";
    }
  };
  
  // Rendu pour le jeu 1 : Trie comme une IA
  if (gameId === 1) {
    return (
      <div className="bg-kid-orange/20 p-6 rounded-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-kid-orange">Trie comme une IA - Niveau {level}</h3>
          <div className="bg-white px-3 py-1 rounded-full font-bold">Score: {score}</div>
        </div>
        
        {step === 1 ? (
          <>
            <div className="bg-white p-4 rounded-lg mb-6">
              <p className="mb-2 font-medium">
                {level === 1 ? (
                  "Sélectionne tous les objets qui ont la même forme :"
                ) : (
                  "Sélectionne tous les objets qui appartiennent à la même catégorie d'aliments :"
                )}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                {items.map((item, index) => (
                  <button
                    key={index}
                    className={`p-4 text-xl rounded-lg transition-all ${
                      selectedItems.includes(item)
                        ? 'bg-kid-orange/40 border-2 border-kid-orange'
                        : 'bg-white border-2 border-transparent hover:border-kid-orange/50'
                    }`}
                    onClick={() => handleItemClick(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            
            {feedback && (
              <div className={`p-4 rounded-lg mb-4 ${
                feedback.startsWith("Bravo") ? "bg-green-100" : "bg-orange-100"
              }`}>
                {feedback}
              </div>
            )}
            
            <div className="flex justify-between">
              <Button 
                className="bg-kid-blue hover:bg-blue-500 rounded-full" 
                onClick={checkAnswer}
                disabled={selectedItems.length === 0}
              >
                Vérifier ma sélection
              </Button>
              
              <Button 
                variant="outline"
                className="border-2 border-kid-blue text-kid-blue rounded-full" 
                onClick={resetGame}
              >
                Recommencer
              </Button>
            </div>
          </>
        ) : (
          <>
            <div className="bg-white p-4 rounded-lg mb-6">
              <h4 className="font-bold text-kid-blue mb-2">Comment une IA trie-t-elle ?</h4>
              <p className="mb-3">
                {level === 1 ? (
                  "Une intelligence artificielle apprend à reconnaître des objets en fonction de leurs caractéristiques, comme la forme, la couleur ou la taille."
                ) : (
                  "Les IA peuvent regrouper des objets en différentes catégories en analysant leurs propriétés communes, comme ici où tous les éléments font partie des fruits."
                )}
              </p>
              <p>
                {level === 1 ? (
                  "Dans cet exemple, l'IA a utilisé la caractéristique \"forme = cercle\" pour regrouper tous les cercles, quelle que soit leur couleur."
                ) : (
                  "L'IA a utilisé la catégorie \"fruits\" pour regrouper ces aliments ensemble, les séparant des légumes."
                )}
              </p>
            </div>
            
            <div className="bg-green-100 p-4 rounded-lg mb-6">
              <h4 className="font-bold text-green-800 mb-2">Classification réussie ✓</h4>
              <div className="flex flex-wrap gap-2">
                {selectedItems.map((item, index) => (
                  <span key={index} className="bg-white px-3 py-1 rounded-full text-lg">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="flex justify-between">
              <Button 
                className="bg-kid-green hover:bg-green-600 rounded-full" 
                onClick={nextLevel}
              >
                {level < 3 ? "Niveau suivant" : "Terminer le jeu"}
              </Button>
              
              <Button 
                variant="outline"
                className="border-2 border-kid-blue text-kid-blue rounded-full" 
                onClick={resetGame}
              >
                Rejouer ce niveau
              </Button>
            </div>
          </>
        )}
      </div>
    );
  }
  
  // Rendu pour le jeu 2 : Devine l'image
  if (gameId === 2) {
    return (
      <div className="bg-kid-purple/20 p-6 rounded-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-kid-purple">Devine l'image - Niveau {level}</h3>
          <div className="bg-white px-3 py-1 rounded-full font-bold">Score: {score}</div>
        </div>
        
        <div className="bg-white p-4 rounded-lg mb-6">
          <div className="relative overflow-hidden rounded-lg mb-4" style={{height: '250px'}}>
            {!showExplanation ? (
              <div className="absolute inset-0 bg-black flex items-center justify-center">
                <img 
                  src={currentImage}
                  alt="Image à deviner"
                  className={`h-full w-full object-cover transition-opacity duration-1000 opacity-${Math.min(70, timeLeft * 2)}`}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70 flex items-end justify-center p-4">
                  <div className="text-white text-center">
                    <p className="font-bold">Temps restant: {timeLeft} secondes</p>
                    <p>L'image devient plus claire avec le temps...</p>
                  </div>
                </div>
              </div>
            ) : (
              <img 
                src={currentImage}
                alt="Image révélée"
                className="h-full w-full object-cover"
              />
            )}
          </div>
          
          {!showExplanation ? (
            <div className="grid grid-cols-2 gap-3">
              <Button 
                className="bg-kid-green hover:bg-green-600 rounded-full flex items-center gap-2" 
                onClick={() => handleGuess(true)}
              >
                <Check size={18} /> C'est un animal
              </Button>
              <Button 
                className="bg-kid-red hover:bg-red-600 rounded-full flex items-center gap-2" 
                onClick={() => handleGuess(false)}
              >
                <X size={18} /> C'est un bâtiment
              </Button>
            </div>
          ) : (
            <div className="text-center">
              <h4 className="font-bold text-kid-purple mb-2">L'IA explique...</h4>
              <p>
                Cette image a été analysée par une IA de reconnaissance d'images. 
                Elle a identifié qu'il s'agit d'un animal, plus précisément un chat, 
                avec un niveau de confiance de 97%.
              </p>
              <Button 
                className="mt-4 bg-kid-blue hover:bg-blue-600 rounded-full" 
                onClick={nextLevel}
              >
                {level < 3 ? "Image suivante" : "Terminer le jeu"}
              </Button>
            </div>
          )}
        </div>
        
        {feedback && !showExplanation && (
          <div className={`p-4 rounded-lg mb-4 ${
            feedback.startsWith("Bravo") ? "bg-green-100" : "bg-orange-100"
          }`}>
            {feedback}
          </div>
        )}
      </div>
    );
  }
  
  // Rendu pour le jeu 3 : Crée ton robot
  if (gameId === 3) {
    return (
      <div className="bg-kid-green/20 p-6 rounded-xl">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-kid-green">Crée ton robot - {step === 1 ? "Construction" : "Test"}</h3>
          <div className="bg-white px-3 py-1 rounded-full font-bold">Score: {score}</div>
        </div>
        
        {!robotBuilt ? (
          // Phase de construction du robot
          <div className="grid md:grid-cols-2 gap-6">
            {/* Apparence et nom */}
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-bold text-kid-blue mb-3">Apparence et identité</h4>
              
              <div className="flex justify-center mb-4">
                <div className={`h-32 w-32 rounded-full flex items-center justify-center text-5xl ${getColorClass()}`}>
                  {getRobotEmoji()}
                </div>
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Nom de ton robot</label>
                <input 
                  type="text" 
                  value={robotName} 
                  onChange={(e) => setRobotName(e.target.value)}
                  placeholder="Ex: Robby, Astro, Tibo..."
                  className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-kid-green"
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Style de robot</label>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((num) => (
                    <Card 
                      key={num} 
                      className={`cursor-pointer hover:border-kid-green ${robotAppearance === num ? 'border-2 border-kid-green' : ''}`}
                      onClick={() => setRobotAppearance(num)}
                    >
                      <CardContent className="p-2 flex items-center justify-center">
                        <div className="h-16 w-16 rounded-full flex items-center justify-center text-2xl bg-gray-100">
                          {num === 1 && "🤖"}
                          {num === 2 && "🦾"}
                          {num === 3 && "👾"}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Couleur</label>
                <div className="flex gap-2 justify-between">
                  {["blue", "green", "orange", "purple"].map((color) => (
                    <button 
                      key={color}
                      onClick={() => setRobotColor(color)} 
                      className={`h-8 w-8 rounded-full ${
                        color === "blue" ? "bg-kid-blue" :
                        color === "green" ? "bg-kid-green" :
                        color === "orange" ? "bg-kid-orange" :
                        "bg-kid-purple"
                      } ${robotColor === color ? 'ring-2 ring-offset-2 ring-black' : ''}`}
                    />
                  ))}
                </div>
              </div>
            </div>
            
            {/* Capteurs et capacités */}
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-bold text-kid-blue mb-3">Capteurs et capacités</h4>
              
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Capteurs (choisis-en au moins un)</label>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id="camera" 
                      checked={robotSensors.includes("camera")}
                      onChange={() => toggleSensor("camera")}
                    />
                    <label htmlFor="camera">Caméra (vision)</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id="microphone" 
                      checked={robotSensors.includes("microphone")}
                      onChange={() => toggleSensor("microphone")}
                    />
                    <label htmlFor="microphone">Microphone (ouïe)</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id="touch" 
                      checked={robotSensors.includes("touch")}
                      onChange={() => toggleSensor("touch")}
                    />
                    <label htmlFor="touch">Capteurs tactiles</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id="distance" 
                      checked={robotSensors.includes("distance")}
                      onChange={() => toggleSensor("distance")}
                    />
                    <label htmlFor="distance">Capteur de distance</label>
                  </div>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Capacités spéciales</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    className={`p-2 rounded text-sm ${robotAbilities.includes("move") ? 'bg-kid-green text-white' : 'bg-gray-100'}`}
                    onClick={() => toggleAbility("move")}
                  >
                    Se déplacer
                  </button>
                  <button
                    className={`p-2 rounded text-sm ${robotAbilities.includes("lift") ? 'bg-kid-green text-white' : 'bg-gray-100'}`}
                    onClick={() => toggleAbility("lift")}
                  >
                    Soulever des objets
                  </button>
                  <button
                    className={`p-2 rounded text-sm ${robotAbilities.includes("speak") ? 'bg-kid-green text-white' : 'bg-gray-100'}`}
                    onClick={() => toggleAbility("speak")}
                  >
                    Parler
                  </button>
                  <button
                    className={`p-2 rounded text-sm ${robotAbilities.includes("learn") ? 'bg-kid-green text-white' : 'bg-gray-100'}`}
                    onClick={() => toggleAbility("learn")}
                  >
                    Apprendre
                  </button>
                </div>
              </div>
            </div>
            
            {/* Programmation */}
            <div className="col-span-1 md:col-span-2 bg-white p-4 rounded-lg">
              <h4 className="font-bold text-kid-blue mb-3">Programme ton robot</h4>
              <p className="text-sm text-gray-500 mb-3">
                Organise les blocs de code pour dire à ton robot ce qu'il doit faire quand il détecte quelque chose.
              </p>
              
              <div className="border border-dashed border-gray-300 p-3 rounded-lg mb-3 bg-gray-50 min-h-[150px]">
                {robotProgramBlocks.map((block, index) => (
                  <div 
                    key={index} 
                    className={`
                      ${block === "detect" ? "bg-kid-blue" : 
                       block === "take_photo" ? "bg-kid-green" : 
                       block === "analyze" ? "bg-kid-green" : 
                       block === "if_cat" ? "bg-kid-orange" : 
                       block === "if_human" ? "bg-kid-orange" : 
                       block === "say_cat" ? "bg-kid-red" : 
                       block === "say_human" ? "bg-kid-red" : 
                       "bg-gray-400"} 
                      text-white p-2 rounded mb-2 ml-${index > 0 ? (block.startsWith("if_") ? "4" : (block.startsWith("say_") ? "8" : "0")) : "0"} flex justify-between items-center
                    `}
                  >
                    <span>
                      {block === "detect" && "Quand le robot détecte un objet"}
                      {block === "take_photo" && "Prendre une photo"}
                      {block === "analyze" && "Analyser l'image"}
                      {block === "if_cat" && "Si c'est un chat"}
                      {block === "if_human" && "Si c'est un humain"}
                      {block === "say_cat" && "Dire \"J'ai trouvé un chat!\""}
                      {block === "say_human" && "Dire \"Bonjour humain!\""}
                    </span>
                    <button 
                      onClick={() => removeProgramBlock(index)}
                      className="ml-2 rounded-full bg-white/20 p-1 hover:bg-white/40"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <button 
                  onClick={() => addProgramBlock("if_cat")} 
                  className="p-2 text-xs bg-kid-orange text-white rounded hover:bg-orange-600"
                >
                  + Si c'est un chat
                </button>
                <button 
                  onClick={() => addProgramBlock("if_human")} 
                  className="p-2 text-xs bg-kid-orange text-white rounded hover:bg-orange-600"
                >
                  + Si c'est un humain
                </button>
                <button 
                  onClick={() => addProgramBlock("say_cat")} 
                  className="p-2 text-xs bg-kid-red text-white rounded hover:bg-red-600"
                >
                  + Dire "Chat trouvé!"
                </button>
                <button 
                  onClick={() => addProgramBlock("say_human")} 
                  className="p-2 text-xs bg-kid-red text-white rounded hover:bg-red-600"
                >
                  + Dire "Bonjour humain!"
                </button>
              </div>
            </div>
            
            {/* Bouton de construction */}
            <div className="col-span-1 md:col-span-2 flex justify-center">
              <Button 
                className="bg-kid-green hover:bg-green-600 rounded-full px-8 py-2 text-lg"
                onClick={buildRobot}
              >
                Construire mon robot !
              </Button>
            </div>
          </div>
        ) : (
          // Phase de test du robot
          <div>
            <div className="bg-white p-4 rounded-lg mb-6">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className={`h-20 w-20 rounded-full flex items-center justify-center text-4xl ${getColorClass()}`}>
                    {getRobotEmoji()}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{robotName}</h3>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {robotSensors.map(sensor => (
                        <span key={sensor} className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                          {sensor === "camera" && "📷 Vision"}
                          {sensor === "microphone" && "🎤 Ouïe"}
                          {sensor === "touch" && "👆 Toucher"}
                          {sensor === "distance" && "📏 Distance"}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex items-center gap-1 text-xs border-kid-blue text-kid-blue"
                    onClick={() => setRobotBuilt(false)}
                  >
                    <RefreshCcw size={14} /> Modifier
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex items-center gap-1 text-xs border-kid-green text-kid-green"
                    onClick={saveRobot}
                  >
                    <Save size={14} /> Sauvegarder
                  </Button>
                </div>
              </div>
              
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gray-800 text-white p-2 text-sm font-mono">
                  Terminal: {robotName} v1.0
                </div>
                <div className="p-3 bg-black text-green-500 font-mono text-sm h-[200px] overflow-y-auto">
                  <p>Initialisation du système... OK</p>
                  <p>Capteurs activés: {robotSensors.join(", ")}</p>
                  <p>Programme chargé: {robotProgramBlocks.length} blocs</p>
                  <p>Batterie: 100%</p>
                  <p>Système prêt !</p>
                  
                  {robotTesting && (
                    <>
                      {testScenario >= 1 && (
                        <>
                          <p className="text-yellow-400">Analyse en cours...</p>
                          <p>Balayage de l'environnement...</p>
                          <p>Détection d'objets...</p>
                        </>
                      )}
                      
                      {testScenario >= 2 && (
                        <>
                          <p className="text-blue-400">Objet détecté!</p>
                          <p>Prise de photo...</p>
                          <p>Analyse de l'image...</p>
                          <p className="text-yellow-400">Résultat de l'analyse:</p>
                          <p className="text-white">Chat (probabilité: 92%)</p>
                          <p className="text-green-300">Action: "{robotProgramBlocks.includes("say_cat") ? "J'ai trouvé un chat!" : "Aucune action programmée pour cette situation"}"</p>
                        </>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-kid-green/10 p-4 rounded-lg">
                <h4 className="font-bold text-kid-blue mb-2">Environnement de test</h4>
                <p className="text-sm mb-4">
                  Place ton robot dans différentes situations pour voir comment il réagit !
                </p>
                <div className={`aspect-video ${robotTesting ? 'bg-gray-100' : 'bg-gray-200'} rounded-lg mb-4 flex items-center justify-center relative`}>
                  {robotTesting ? (
                    <div className="relative w-full h-full">
                      <img 
                        src="https://images.unsplash.com/photo-1543852786-1c6639363dad?auto=format&fit=crop&w=800&q=80" 
                        alt="Test avec un chat"
                        className="w-full h-full object-cover rounded-lg"
                      />
                      <div className="absolute bottom-3 right-3 flex gap-2">
                        <div className={`h-12 w-12 rounded-full flex items-center justify-center text-xl ${getColorClass()} border-2 border-white`}>
                          {getRobotEmoji()}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="text-gray-500">Appuie sur "Tester" pour commencer</p>
                    </>
                  )}
                </div>
                <Button 
                  className="w-full bg-kid-blue hover:bg-blue-600 rounded-full"
                  onClick={testRobot}
                  disabled={robotTesting}
                >
                  {robotTesting ? "Test en cours..." : "Tester le robot"}
                </Button>
              </div>
              
              <div className="bg-white p-4 rounded-lg">
                <h4 className="font-bold text-kid-blue mb-2">Performances</h4>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Reconnaissance visuelle</span>
                      <span>{robotSensors.includes("camera") ? "92%" : "0%"}</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-kid-green rounded-full" 
                        style={{ width: robotSensors.includes("camera") ? "92%" : "0%" }}
                      ></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Traitement logique</span>
                      <span>{robotProgramBlocks.length > 3 ? "75%" : "50%"}</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-kid-blue rounded-full" 
                        style={{ width: robotProgramBlocks.length > 3 ? "75%" : "50%" }}
                      ></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Capacités avancées</span>
                      <span>{robotAbilities.length * 25}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-kid-orange rounded-full" 
                        style={{ width: `${robotAbilities.length * 25}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t">
                  <h5 className="font-medium text-sm mb-2">Badge obtenu :</h5>
                  <div className="flex items-center gap-2">
                    <div className="h-12 w-12 bg-gradient-to-br from-kid-blue to-kid-green rounded-full flex items-center justify-center">
                      <Download className="text-white h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-medium">Créateur de robot - Niveau 1</p>
                      <p className="text-xs text-gray-500">Tu as créé ton premier robot !</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-kid-green/10 p-4 rounded-lg text-center">
              <h4 className="font-bold text-kid-green mb-2">Tu as réussi !</h4>
              <p className="mb-4">
                Bravo ! Tu as construit et programmé ton premier robot IA ! 
                Dans le jeu complet, tu pourras créer plusieurs robots avec différentes 
                capacités et les envoyer accomplir des missions.
              </p>
              <Button 
                className="bg-kid-green hover:bg-green-600 rounded-full"
                onClick={resetGame}
              >
                Créer un nouveau robot
              </Button>
            </div>
          </div>
        )}
      </div>
    );
  }
  
  // Rendu par défaut pour les autres jeux
  return (
    <div className="bg-kid-blue/20 p-6 rounded-xl text-center">
      <h3 className="text-xl font-bold text-kid-blue mb-3">Démonstration en cours de développement</h3>
      <p>
        La démonstration interactive pour ce jeu sera bientôt disponible ! 
        Notre équipe travaille actuellement à créer une expérience captivante.
      </p>
    </div>
  );
};

export default InteractiveDemo;
