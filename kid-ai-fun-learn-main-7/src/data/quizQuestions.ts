
export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  imageUrl?: string;
}

// Questions pour le quiz sur l'IA
export const iaQuizQuestions: Question[] = [
  {
    id: 1,
    question: "Qu'est-ce que la classification en intelligence artificielle ?",
    options: [
      "Une méthode pour ranger son bureau",
      "Le tri d'objets ou d'informations en différentes catégories",
      "Un système de notes scolaires",
      "Une façon de classer les films par genre"
    ],
    correctAnswer: 1,
    explanation: "La classification en IA consiste à trier des objets ou des informations en différentes catégories en fonction de leurs caractéristiques communes.",
    imageUrl: "https://images.unsplash.com/photo-1584843266683-e8db5d4cf2d2?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    question: "Comment une IA apprend-elle à reconnaître un chat sur une photo ?",
    options: [
      "En lisant des livres sur les chats",
      "En analysant des millions d'images étiquetées comme 'chat' ou 'pas chat'",
      "En demandant à un humain à chaque fois",
      "En se promenant dans des animaleries"
    ],
    correctAnswer: 1,
    explanation: "Les IA de reconnaissance d'images sont entraînées sur de grandes bases de données d'images étiquetées, où elles apprennent progressivement à identifier les caractéristiques qui définissent un chat.",
  },
  {
    id: 3,
    question: "Qu'est-ce qu'un algorithme ?",
    options: [
      "Un type de robot",
      "Une suite d'instructions précises pour résoudre un problème",
      "Un langage de programmation",
      "Une marque d'ordinateur"
    ],
    correctAnswer: 1,
    explanation: "Un algorithme est simplement une série d'étapes ou d'instructions précises qu'on suit pour résoudre un problème ou effectuer une tâche.",
  },
  {
    id: 4,
    question: "Laquelle de ces applications utilise l'intelligence artificielle ?",
    options: [
      "Une calculatrice simple",
      "Un livre papier",
      "Les filtres qui détectent ton visage sur Snapchat",
      "Une règle pour mesurer"
    ],
    correctAnswer: 2,
    explanation: "Les filtres qui détectent ton visage utilisent la reconnaissance faciale, une application de l'intelligence artificielle qui identifie et analyse les traits du visage.",
  },
  {
    id: 5,
    question: "Quel est l'avantage principal des jeux pour apprendre l'IA ?",
    options: [
      "Ils sont toujours gratuits",
      "Ils rendent l'apprentissage plus amusant et accessible",
      "Ils donnent des bonbons en récompense",
      "Ils sont très difficiles"
    ],
    correctAnswer: 1,
    explanation: "Les jeux éducatifs sur l'IA rendent l'apprentissage plus amusant et accessible, ce qui permet de mieux comprendre des concepts parfois complexes.",
  },
];
