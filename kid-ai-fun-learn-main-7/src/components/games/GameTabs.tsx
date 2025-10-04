
import { useState } from "react";
import GameInstructions from "./GameInstructions";
import GamePlay from "./GamePlay";
import GameLearn from "./GameLearn";
import QuizComponent from "./QuizComponent";
import { iaQuizQuestions } from "@/data/quizQuestions";

interface GameTabsProps {
  gameId: number;
  gameTitle: string;
}

const GameTabs = ({ gameId, gameTitle }: GameTabsProps) => {
  const [activeTab, setActiveTab] = useState<"instructions" | "play" | "learn" | "quiz">("instructions");
  
  return (
    <>
      {/* Tabs Navigation */}
      <div className="flex flex-wrap border-b-4 border-kid-purple mb-8">
        <button
          className={`px-6 py-3 text-lg font-bold ${
            activeTab === "instructions" 
              ? "text-kid-blue border-b-4 border-kid-blue -mb-1" 
              : "text-gray-600"
          }`}
          onClick={() => setActiveTab("instructions")}
        >
          Instructions
        </button>
        <button
          className={`px-6 py-3 text-lg font-bold ${
            activeTab === "play" 
              ? "text-kid-blue border-b-4 border-kid-blue -mb-1" 
              : "text-gray-600"
          }`}
          onClick={() => setActiveTab("play")}
        >
          Jouer
        </button>
        <button
          className={`px-6 py-3 text-lg font-bold ${
            activeTab === "learn" 
              ? "text-kid-blue border-b-4 border-kid-blue -mb-1" 
              : "text-gray-600"
          }`}
          onClick={() => setActiveTab("learn")}
        >
          Apprendre
        </button>
        <button
          className={`px-6 py-3 text-lg font-bold ${
            activeTab === "quiz" 
              ? "text-kid-blue border-b-4 border-kid-blue -mb-1" 
              : "text-gray-600"
          }`}
          onClick={() => setActiveTab("quiz")}
        >
          Quiz
        </button>
      </div>
      
      {/* Content based on active tab */}
      <div className="mb-12">
        {activeTab === "instructions" && <GameInstructions gameId={gameId} />}
        
        {activeTab === "play" && <GamePlay gameId={gameId} title={gameTitle} />}
        
        {activeTab === "learn" && <GameLearn gameId={gameId} />}
        
        {/* Quiz Tab */}
        {activeTab === "quiz" && (
          <div className="game-quiz animate-fade-in">
            <h2 className="text-2xl font-bold text-kid-blue mb-4">Teste tes connaissances</h2>
            <p className="mb-6">
              Réponds aux questions suivantes pour tester ce que tu as appris sur l'intelligence artificielle et ce jeu !
            </p>
            <QuizComponent questions={iaQuizQuestions} />
          </div>
        )}
      </div>
    </>
  );
};

export default GameTabs;
