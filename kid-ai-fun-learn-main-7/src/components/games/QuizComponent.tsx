
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Clock, Star, Trophy } from "lucide-react";
import { Question } from "@/data/quizQuestions";

interface QuizComponentProps {
  questions: Question[];
}

const QuizComponent = ({ questions }: QuizComponentProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [quizCompleted, setQuizCompleted] = useState(false);

  useEffect(() => {
    if (!isAnswerChecked && !quizCompleted) {
      const timer = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            clearInterval(timer);
            setIsAnswerChecked(true);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
      
      return () => clearInterval(timer);
    }
  }, [currentQuestion, isAnswerChecked, quizCompleted]);

  const handleAnswerSelect = (answerIndex: number) => {
    if (!isAnswerChecked) {
      setSelectedAnswer(answerIndex);
    }
  };

  const checkAnswer = () => {
    setIsAnswerChecked(true);
    if (selectedAnswer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const goToNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setIsAnswerChecked(false);
      setTimeLeft(30);
    } else {
      setQuizCompleted(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setIsAnswerChecked(false);
    setScore(0);
    setTimeLeft(30);
    setQuizCompleted(false);
  };

  if (quizCompleted) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-md">
        <h3 className="text-2xl font-bold text-kid-blue mb-4 text-center">Quiz terminé !</h3>
        <div className="flex justify-center mb-6">
          {score >= Math.floor(questions.length / 2) ? (
            <Trophy className="h-24 w-24 text-yellow-500" />
          ) : (
            <Star className="h-24 w-24 text-kid-orange" />
          )}
        </div>
        <p className="text-center text-lg mb-4">
          Tu as obtenu <span className="font-bold text-kid-blue">{score}</span> points sur {questions.length} possibles !
        </p>
        {score >= Math.floor(questions.length / 2) ? (
          <p className="text-center mb-6 bg-green-100 p-3 rounded-lg text-green-800">
            Bravo ! Tu as de bonnes connaissances sur l'intelligence artificielle !
          </p>
        ) : (
          <p className="text-center mb-6 bg-orange-100 p-3 rounded-lg text-orange-800">
            Continue d'apprendre ! Avec de la pratique, tu deviendras un expert en IA.
          </p>
        )}
        <div className="flex justify-center">
          <Button 
            className="bg-kid-blue hover:bg-blue-500 rounded-full" 
            onClick={restartQuiz}
          >
            Recommencer le quiz
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <div className="flex justify-between items-center mb-4">
        <span className="bg-kid-purple text-white px-3 py-1 rounded-full text-sm">
          Question {currentQuestion + 1}/{questions.length}
        </span>
        <span className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-kid-blue" />
          <span className={`${timeLeft < 10 ? 'text-red-500 font-bold' : ''}`}>{timeLeft}s</span>
        </span>
      </div>
      
      <h3 className="text-xl font-bold text-kid-blue mb-4">{questions[currentQuestion].question}</h3>
      
      {questions[currentQuestion].imageUrl && (
        <img 
          src={questions[currentQuestion].imageUrl} 
          alt="Question illustration" 
          className="w-full h-48 object-cover rounded-lg mb-4"
        />
      )}
      
      <div className="space-y-3 mb-6">
        {questions[currentQuestion].options.map((option, index) => (
          <button 
            key={index}
            className={`p-3 rounded-lg border-2 w-full text-left transition-all ${
              selectedAnswer === index 
                ? isAnswerChecked
                  ? index === questions[currentQuestion].correctAnswer
                    ? 'bg-green-100 border-green-500'
                    : 'bg-red-100 border-red-500'
                  : 'bg-kid-purple/20 border-kid-purple'
                : 'border-gray-300 hover:border-kid-purple'
            }`}
            onClick={() => handleAnswerSelect(index)}
            disabled={isAnswerChecked}
          >
            <div className="flex items-center justify-between">
              <span>{option}</span>
              {isAnswerChecked && index === questions[currentQuestion].correctAnswer && (
                <CheckCircle className="h-5 w-5 text-green-600" />
              )}
              {isAnswerChecked && selectedAnswer === index && index !== questions[currentQuestion].correctAnswer && (
                <XCircle className="h-5 w-5 text-red-600" />
              )}
            </div>
          </button>
        ))}
      </div>
      
      {isAnswerChecked ? (
        <div className="mb-4">
          <div className={`p-4 rounded-lg ${
            selectedAnswer === questions[currentQuestion].correctAnswer 
              ? 'bg-green-100' 
              : 'bg-red-100'
          }`}>
            {selectedAnswer === questions[currentQuestion].correctAnswer ? (
              <p className="flex items-center gap-2 font-bold text-green-800">
                <CheckCircle className="h-5 w-5" /> Bonne réponse !
              </p>
            ) : (
              <p className="flex items-center gap-2 font-bold text-red-800">
                <XCircle className="h-5 w-5" /> Pas tout à fait...
              </p>
            )}
            <p className="mt-2">{questions[currentQuestion].explanation}</p>
          </div>
        </div>
      ) : null}
      
      <div className="flex justify-between">
        {!isAnswerChecked ? (
          <Button 
            className="bg-kid-blue hover:bg-blue-500 rounded-full" 
            onClick={checkAnswer}
            disabled={selectedAnswer === null}
          >
            Vérifier ma réponse
          </Button>
        ) : (
          <Button 
            className="bg-kid-green hover:bg-green-600 rounded-full" 
            onClick={goToNextQuestion}
          >
            {currentQuestion < questions.length - 1 ? 'Question suivante' : 'Voir mon score'}
          </Button>
        )}
        
        <span className="bg-kid-yellow px-4 py-2 rounded-full font-bold flex items-center gap-2">
          <Star className="h-4 w-4 text-yellow-600" />
          Score: {score}
        </span>
      </div>
    </div>
  );
};

export default QuizComponent;
