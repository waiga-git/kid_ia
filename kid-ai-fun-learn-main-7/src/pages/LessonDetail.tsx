
import { useParams, Link } from 'react-router-dom';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Brain, Bot, Layers, Puzzle, Video, CirclePlay, Star, Headphones, Code } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState } from "react";
import ScratchEditor from "@/components/ScratchEditor";

const lessonContents = [
  {
    id: 1,
    title: "Qu'est-ce que l'IA ?",
    icon: <Brain className="h-12 w-12 text-kid-blue" />,
    color: "bg-kid-yellow",
    sections: [
      {
        title: "Introduction",
        content: `
          <h1 class="text-3xl font-bold text-kid-blue mb-4">Qu'est-ce que l'Intelligence Artificielle ?</h1>
          
          <div class="mb-6 rounded-lg overflow-hidden shadow-md">
            <img src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80" alt="Circuit électronique représentant l'IA" class="w-full h-64 object-cover"/>
          </div>
          
          <p class="mb-4">L'Intelligence Artificielle, ou IA, c'est comme donner un cerveau à un ordinateur pour qu'il puisse résoudre des problèmes tout seul !</p>
          <p class="mb-4">Imagine que tu apprennes à ton robot jouet à reconnaître ton visage et à te dire bonjour. C'est un exemple simple d'IA !</p>
          <div class="bg-kid-yellow/20 p-4 rounded-lg mb-6">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Le savais-tu ?</h3>
            <p>L'idée de l'IA existe depuis très longtemps ! Les scientifiques y pensent depuis les années 1950, mais c'est seulement récemment que les ordinateurs sont devenus assez puissants pour la faire fonctionner vraiment bien.</p>
          </div>
        `
      },
      {
        title: "Comment fonctionne l'IA",
        content: `
          <h2 class="text-2xl font-bold text-kid-blue mb-4">Comment fonctionne l'IA ?</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <p class="mb-4">L'IA fonctionne principalement grâce à ce qu'on appelle l'apprentissage automatique (machine learning en anglais).</p>
              <p class="mb-4">C'est comme quand tu apprends à ton robot jouet à reconnaître ton visage et à te dire bonjour. C'est un exemple simple d'IA !</p>
              <ul class="list-disc pl-6 mb-4">
                <li class="mb-2">D'abord, tu vois beaucoup d'images de chats et de chiens</li>
                <li class="mb-2">Tu remarques que les chats ont des oreilles pointues et les chiens ont souvent un museau plus long</li>
                <li class-2="mb-2">Après avoir vu suffisamment d'exemples, tu peux facilement dire si un nouvel animal est un chat ou un chien</li>
              </ul>
            </div>
            <div class="rounded-lg overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?auto=format&fit=crop&w=800&q=80" alt="Ampoule représentant une idée d'IA" class="w-full h-64 object-cover"/>
            </div>
          </div>
          
          <p class="mb-4">L'IA fait la même chose, mais avec beaucoup, beaucoup plus d'exemples et de façon mathématique !</p>
          <div class="bg-kid-green/20 p-4 rounded-lg mb-6">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Activité</h3>
            <p>Essaie de penser à 3 façons dont tu utilises déjà l'IA dans ta vie quotidienne. Indice : pense aux assistants comme Siri ou Alexa, ou aux recommandations sur YouTube !</p>
          </div>
        `
      },
      {
        title: "Types d'IA",
        content: `
          <h2 class="text-2xl font-bold text-kid-blue mb-4">Les différents types d'IA</h2>
          
          <div class="mb-6 rounded-lg overflow-hidden shadow-md">
            <img src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80" alt="Programmation d'une IA" class="w-full h-64 object-cover"/>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div class="bg-white p-4 rounded-lg shadow-md">
              <h3 class="font-bold text-kid-blue text-xl mb-2">IA faible</h3>
              <p>Ce type d'IA est conçu pour une tâche spécifique, comme reconnaître des visages ou jouer aux échecs.</p>
              <p class="mt-2 italic">Exemple : Un robot aspirateur qui cartographie ta maison</p>
            </div>
            <div class="bg-white p-4 rounded-lg shadow-md">
              <h3 class="font-bold text-kid-blue text-xl mb-2">IA forte</h3>
              <p>Cette IA pourrait comprendre, apprendre et s'adapter à de nombreuses situations différentes, comme les humains.</p>
              <p class="mt-2 italic">Exemple : Les robots intelligents qu'on voit dans les films de science-fiction</p>
            </div>
          </div>
          <p class="mb-4">Pour le moment, nous n'avons créé que des IA faibles dans le monde réel. Les IA fortes n'existent que dans les films et les livres !</p>
          <div class="bg-kid-pink/20 p-4 rounded-lg">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Quiz rapide</h3>
            <p class="mb-2">Laquelle de ces IA est réelle aujourd'hui ?</p>
            <ol class="list-decimal pl-6">
              <li>Un robot qui peut faire tous les métiers du monde</li>
              <li>Un programme qui peut traduire des langues</li>
              <li>Une IA qui a des émotions comme les humains</li>
            </ol>
            <p class="mt-2 text-kid-blue font-bold">Réponse : 2. Un programme qui peut traduire des langues</p>
          </div>
        `
      }
    ],
    quiz: [
      {
        question: "Qu'est-ce que l'IA ?",
        options: [
          "Un type de robot physique",
          "Un programme informatique qui peut apprendre et résoudre des problèmes",
          "Un film de science-fiction",
          "Un jeu vidéo"
        ],
        answer: 1
      },
      {
        question: "Quelle est la différence entre l'IA faible et l'IA forte ?",
        options: [
          "L'IA faible est petite et l'IA forte est grande",
          "L'IA faible est lente et l'IA forte est rapide",
          "L'IA faible fait une tâche spécifique et l'IA forte peut faire plusieurs choses comme un humain",
          "L'IA faible coûte moins cher que l'IA forte"
        ],
        answer: 2
      },
      {
        question: "Comment l'IA apprend-elle à reconnaître des images ?",
        options: [
          "En lisant des livres",
          "En regardant beaucoup d'exemples et en trouvant des motifs",
          "En demandant à un humain à chaque fois",
          "Elle ne peut pas reconnaître des images"
        ],
        answer: 1
      }
    ]
  },
  {
    id: 2,
    title: "Comment les robots apprennent",
    icon: <Bot className="h-12 w-12 text-kid-blue" />,
    color: "bg-kid-green",
    sections: [
      {
        title: "L'apprentissage machine",
        content: `
          <h1 class="text-3xl font-bold text-kid-blue mb-4">Comment les robots apprennent</h1>
          
          <div class="mb-6 rounded-lg overflow-hidden shadow-md">
            <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80" alt="Robot apprenant" class="w-full h-64 object-cover"/>
          </div>
          
          <p class="mb-4">Te souviens-tu comment tu as appris à reconnaître les lettres de l'alphabet ? Tu as probablement vu beaucoup d'exemples et tu t'es exercé encore et encore.</p>
          <p class="mb-4">Les robots apprennent d'une façon similaire, c'est ce qu'on appelle l'apprentissage machine !</p>
          <div class="bg-kid-green/20 p-4 rounded-lg mb-6">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Définition simple</h3>
            <p>L'apprentissage machine est une méthode qui permet aux ordinateurs d'apprendre à partir d'exemples, sans être explicitement programmés pour chaque situation.</p>
          </div>
        `
      },
      {
        title: "Les données d'entraînement",
        content: `
          <h2 class="text-2xl font-bold text-kid-blue mb-4">Les données d'entraînement</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <p class="mb-4">Pour qu'un robot apprenne, il a besoin de beaucoup d'exemples qu'on appelle des "données d'entraînement".</p>
              <h3 class="font-bold text-kid-blue mb-2">Exemple : Apprendre à reconnaître des chats</h3>
              <ol class="list-decimal pl-6">
                <li class="mb-2">Montre au robot des milliers d'images de chats</li>
                <li class="mb-2">Dis-lui que ce sont des chats</li>
                <li class="mb-2">Montre-lui aussi des images d'autres animaux</li>
                <li class="mb-2">Dis-lui que ce ne sont pas des chats</li>
                <li class="mb-2">Le robot commence à repérer les caractéristiques qui font qu'un chat est un chat</li>
              </ol>
            </div>
            <div class="rounded-lg overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80" alt="Données d'analyse" class="w-full h-64 object-cover"/>
            </div>
          </div>
          
          <div class="bg-white p-4 rounded-lg shadow-md mb-6">
            <h3 class="font-bold text-kid-blue mb-2">Ce que le robot pourrait apprendre</h3>
            <ul class="list-disc pl-6">
              <li class="mb-1">Les chats ont des oreilles pointues</li>
              <li class="mb-1">Les chats ont des pupilles verticales</li>
              <li class="mb-1">Les chats ont des moustaches</li>
              <li class="mb-1">Les chats ont une queue qui peut se courber</li>
            </ul>
          </div>
          <p class="mb-4">Plus le robot voit d'exemples, meilleur il devient pour reconnaître les chats !</p>
        `
      },
      {
        title: "Apprentissage supervisé",
        content: `
          <h2 class="text-2xl font-bold text-kid-blue mb-4">L'apprentissage supervisé</h2>
          
          <div class="mb-6 rounded-lg overflow-hidden shadow-md">
            <img src="https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?auto=format&fit=crop&w=800&q=80" alt="Professeur et élève" class="w-full h-64 object-cover"/>
          </div>
          
          <p class="mb-4">Quand on dit à l'ordinateur ce que représente chaque exemple (comme dire "ceci est un chat, cela n'est pas un chat"), on appelle ça l'apprentissage supervisé.</p>
          <div class="bg-kid-yellow/20 p-4 rounded-lg mb-6">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Comme un professeur...</h3>
            <p>C'est comme quand ton professeur te montre comment résoudre un problème de maths, puis te fait faire des exercices. Il vérifie ensuite tes réponses et te corrige si besoin !</p>
          </div>
          <h3 class="font-bold text-kid-blue mb-2 mt-4">Étapes de l'apprentissage supervisé</h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div class="bg-white p-3 rounded-lg shadow-md text-center">
              <div class="text-4xl mb-2">1️⃣</div>
              <p>Collecter beaucoup d'exemples étiquetés</p>
            </div>
            <div class="bg-white p-3 rounded-lg shadow-md text-center">
              <div class="text-4xl mb-2">2️⃣</div>
              <p>Entraîner le modèle avec ces exemples</p>
            </div>
            <div class="bg-white p-3 rounded-lg shadow-md text-center">
              <div class="text-4xl mb-2">3️⃣</div>
              <p>Tester le modèle sur de nouveaux exemples</p>
            </div>
          </div>
          <div class="bg-kid-pink/20 p-4 rounded-lg">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Activité</h3>
            <p>Imagine que tu dois apprendre à un robot à distinguer les fruits. Quelles caractéristiques lui dirais-tu d'observer pour différencier une pomme d'une orange ?</p>
          </div>
        `
      }
    ],
    quiz: [
      {
        question: "Qu'est-ce que l'apprentissage machine ?",
        options: [
          "Enseigner aux robots dans une école",
          "Une méthode permettant aux ordinateurs d'apprendre à partir d'exemples",
          "Programmer un robot pour chaque situation possible",
          "Faire mémoriser des livres aux ordinateurs"
        ],
        answer: 1
      },
      {
        question: "Que sont les données d'entraînement ?",
        options: [
          "Des exercices physiques pour les robots",
          "Des exemples que l'on montre à l'IA pour qu'elle apprenne",
          "Des images de robots qui s'entraînent",
          "Des instructions de programmation"
        ],
        answer: 1
      },
      {
        question: "Qu'est-ce que l'apprentissage supervisé ?",
        options: [
          "Quand un humain surveille un robot pendant qu'il travaille",
          "Quand un robot surveille un autre robot",
          "Quand on donne à l'IA des exemples avec les bonnes réponses",
          "Quand un robot apprend sans aucune aide"
        ],
        answer: 2
      }
    ]
  },
  {
    id: 3,
    title: "Les réseaux de neurones",
    icon: <Layers className="h-12 w-12 text-kid-blue" />,
    color: "bg-kid-pink",
    sections: [
      {
        title: "Inspiration du cerveau",
        content: `
          <h1 class="text-3xl font-bold text-kid-blue mb-4">Les réseaux de neurones</h1>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <p class="mb-4">Sais-tu que l'IA s'inspire du fonctionnement de ton cerveau ? Ton cerveau contient des milliards de cellules spéciales appelées neurones qui communiquent entre elles. C'est grâce à ça que tu peux penser, apprendre et te souvenir des choses !</p>
              <div class="bg-kid-pink/20 p-4 rounded-lg mb-6">
                <h3 class="font-bold text-kid-blue text-xl mb-2">Le savais-tu ?</h3>
                <p>Un réseau de neurones est un type d'IA qui imite la façon dont les neurones de ton cerveau sont connectés et communiquent entre eux.</p>
              </div>
            </div>
            <div class="rounded-lg overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80" alt="Concept de réseau neuronal" class="w-full h-64 object-cover"/>
            </div>
          </div>
          
          <div class="bg-white p-4 rounded-lg shadow-md mb-6">
            <div class="flex justify-center">
              <img src="https://images.unsplash.com/photo-1580894894513-541e068a3e2b?auto=format&fit=crop&w=800&q=80" alt="Connexions neuronales" class="rounded-lg h-64 object-cover"/>
            </div>
          </div>
        `
      },
      {
        title: "Structure en couches",
        content: `
          <h2 class="text-2xl font-bold text-kid-blue mb-4">La structure en couches</h2>
          
          <div class="mb-6 rounded-lg overflow-hidden shadow-md">
            <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80" alt="Circuit électronique en couches" class="w-full h-64 object-cover"/>
          </div>
          
          <p class="mb-6">Les réseaux de neurones sont organisés en plusieurs couches, un peu comme un sandwich !</p>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div class="bg-white p-4 rounded-lg shadow-md text-center">
              <h3 class="font-bold text-kid-blue mb-2">Couche d'entrée</h3>
              <p>Reçoit les informations initiales (comme les pixels d'une image)</p>
            </div>
            <div class="bg-white p-4 rounded-lg shadow-md text-center">
              <h3 class="font-bold text-kid-blue mb-2">Couches cachées</h3>
              <p>Traitent l'information et détectent des motifs de plus en plus complexes</p>
            </div>
            <div class="bg-white p-4 rounded-lg shadow-md text-center">
              <h3 class="font-bold text-kid-blue mb-2">Couche de sortie</h3>
              <p>Donne le résultat final (comme "c'est un chat" ou "c'est un chien")</p>
            </div>
          </div>
          
          <p class="mb-4">Chaque neurone artificiel reçoit des informations, les traite, puis les transmet aux neurones de la couche suivante. Un peu comme quand tu passes un message à ton ami qui le passe à un autre ami !</p>
          
          <div class="bg-kid-yellow/20 p-4 rounded-lg mb-6">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Exemple simple</h3>
            <p>Imagine que tu veuilles reconnaître des chiffres écrits à la main :</p>
            <ul class="list-disc pl-6 mt-2">
              <li>La couche d'entrée voit les pixels de l'image</li>
              <li>Les couches cachées détectent des lignes, puis des formes</li>
              <li>La couche de sortie décide quel chiffre c'est (0 à 9)</li>
            </ul>
          </div>
        `
      },
      {
        title: "Apprentissage profond",
        content: `
          <h2 class="text-2xl font-bold text-kid-blue mb-4">L'apprentissage profond</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <p class="mb-4">Quand on utilise des réseaux de neurones avec beaucoup de couches cachées, on parle d'apprentissage profond (ou deep learning en anglais).</p>
              <p class="mb-4">C'est cette technique qui a permis les plus grandes avancées en IA ces dernières années !</p>
            </div>
            <div class="rounded-lg overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1501526029524-a8ea952b15be?auto=format&fit=crop&w=800&q=80" alt="Concept d'apprentissage profond" class="w-full h-64 object-cover"/>
            </div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div class="bg-white p-4 rounded-lg shadow-md">
              <h3 class="font-bold text-kid-blue mb-2">Applications cool</h3>
              <ul class="list-disc pl-6">
                <li class="mb-1">Reconnaissance vocale (comme Siri ou Alexa)</li>
                <li class="mb-1">Traduction automatique entre langues</li>
                <li class="mb-1">Voitures qui conduisent toutes seules</li>
                <li class="mb-1">Création d'œuvres d'art par l'IA</li>
              </ul>
            </div>
            <div class="bg-white p-4 rounded-lg shadow-md">
              <h3 class="font-bold text-kid-blue mb-2">Pourquoi ça marche si bien ?</h3>
              <ul class="list-disc pl-6">
                <li class="mb-1">Les ordinateurs sont devenus super rapides</li>
                <li class="mb-1">Nous avons énormément de données disponibles</li>
                <li class="mb-1">Les scientifiques ont trouvé de meilleures façons d'entraîner ces réseaux</li>
              </ul>
            </div>
          </div>
          
          <div class="bg-kid-green/20 p-4 rounded-lg">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Activité</h3>
            <p class="mb-2">Dessine ton propre réseau de neurones avec :</p>
            <ul class="list-disc pl-6">
              <li>3 neurones dans la couche d'entrée</li>
              <li>4 neurones dans une couche cachée</li>
              <li>2 neurones dans la couche de sortie</li>
            </ul>
            <p class="mt-2">N'oublie pas de connecter chaque neurone d'une couche à tous les neurones de la couche suivante !</p>
          </div>
        `
      }
    ],
    quiz: [
      {
        question: "Qu'est-ce qui a inspiré la création des réseaux de neurones artificiels ?",
        options: [
          "Les circuits électriques",
          "Le cerveau humain",
          "Les plantes",
          "Les ordinateurs plus anciens"
        ],
        answer: 1
      },
      {
        question: "Combien de couches principales y a-t-il dans un réseau de neurones ?",
        options: [
          "Une seule",
          "Deux : entrée et sortie",
          "Trois : entrée, cachée(s) et sortie",
          "Cinq couches exactement"
        ],
        answer: 2
      },
      {
        question: "Qu'est-ce que l'apprentissage profond (deep learning) ?",
        options: [
          "Apprendre pendant son sommeil profond",
          "Utiliser des réseaux de neurones avec de nombreuses couches cachées",
          "Plonger profondément dans un sujet d'étude",
          "Programmer un ordinateur en langage complexe"
        ],
        answer: 1
      }
    ]
  },
  {
    id: 4,
    title: "Créer ton premier modèle",
    icon: <Puzzle className="h-12 w-12 text-kid-blue" />,
    color: "bg-kid-purple",
    sections: [
      {
        title: "Qu'est-ce qu'un modèle d'IA",
        content: `
          <h1 class="text-3xl font-bold text-kid-blue mb-4">Créer ton premier modèle d'IA</h1>
          
          <div class="mb-6 rounded-lg overflow-hidden shadow-md">
            <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80" alt="Programmation d'un modèle d'IA" class="w-full h-64 object-cover"/>
          </div>
          
          <p class="mb-4">Un modèle d'IA, c'est comme une recette que l'ordinateur utilise pour résoudre un problème spécifique, comme reconnaître des images ou prévoir la météo.</p>
          
          <div class="bg-kid-purple/20 p-4 rounded-lg mb-6">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Définition simple</h3>
            <p>Un modèle d'IA est un programme informatique qui a été entraîné sur des données pour effectuer une tâche spécifique et qui peut s'améliorer avec l'expérience.</p>
          </div>
          
          <p class="mb-4">Aujourd'hui, nous allons créer un modèle très simple qui peut deviner si un nombre est petit (moins de 50) ou grand (50 ou plus).</p>
        `
      },
      {
        title: "Les étapes pour créer un modèle",
        content: `
          <h2 class="text-2xl font-bold text-kid-blue mb-4">Les étapes pour créer un modèle</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div class="bg-white p-4 rounded-lg shadow-md">
              <h3 class="font-bold text-kid-blue mb-2">1. Définir le problème</h3>
              <p>Nous voulons classer les nombres de 0 à 100 en deux catégories :</p>
              <ul class="list-disc pl-6 mt-2">
                <li>"Petit" : 0 à 49</li>
                <li>"Grand" : 50 à 100</li>
              </ul>
            </div>
            <div class="rounded-lg overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=800&q=80" alt="Définition d'un problème" class="w-full h-48 object-cover"/>
            </div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div class="bg-white p-4 rounded-lg shadow-md">
              <h3 class="font-bold text-kid-blue mb-2">2. Collecter des données</h3>
              <p>Pour notre exemple simple, nos données d'entraînement seront :</p>
              <table class="w-full mt-2">
                <tr class="border-b">
                  <th class="text-left pr-4 pb-1">Nombre</th>
                  <th class="text-left pb-1">Catégorie</th>
                </tr>
                <tr class="border-b"><td>10</td><td>Petit</td></tr>
                <tr class="border-b"><td>30</td><td>Petit</td></tr>
                <tr class="border-b"><td>45</td><td>Petit</td></tr>
                <tr class="border-b"><td>60</td><td>Grand</td></tr>
                <tr class="border-b"><td>75</td><td>Grand</td></tr>
                <tr><td>90</td><td>Grand</td></tr>
              </table>
            </div>
            <div class="bg-white p-4 rounded-lg shadow-md">
              <h3 class="font-bold text-kid-blue mb-2">3. Créer un modèle simple</h3>
              <p>Notre règle de décision sera très simple :</p>
              <div class="bg-gray-100 p-3 rounded-md mt-2 font-mono text-sm">
                Si nombre < 50:<br>
                &nbsp;&nbsp;catégorie = "Petit"<br>
                Sinon:<br>
                &nbsp;&nbsp;catégorie = "Grand"
              </div>
            </div>
          </div>
          
          <div class="mb-6 rounded-lg overflow-hidden shadow-md">
            <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80" alt="Test d'un modèle d'IA" class="w-full h-64 object-cover"/>
          </div>
          
          <div class="bg-white p-4 rounded-lg shadow-md mb-6">
            <h3 class="font-bold text-kid-blue mb-2">4. Tester le modèle</h3>
            <p>Testons notre modèle sur de nouvelles données :</p>
            <table class="w-full mt-2">
              <tr class="border-b">
                <th class="text-left pr-4 pb-1">Nombre</th>
                <th class="text-left pb-1">Prédiction</th>
              </tr>
              <tr class="border-b"><td>25</td><td>Petit ✓</td></tr>
              <tr class="border-b"><td>50</td><td>Grand ✓</td></tr>
              <tr><td>83</td><td>Grand ✓</td></tr>
            </table>
            <p class="mt-2 font-bold text-kid-green">Notre modèle fonctionne parfaitement !</p>
          </div>
          
          <div class="bg-kid-yellow/20 p-4 rounded-lg mb-6">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Réflexion</h3>
            <p>Ce modèle est très simple, mais les modèles d'IA réels suivent les mêmes étapes de base. Ils sont juste beaucoup plus complexes et peuvent résoudre des problèmes bien plus difficiles !</p>
          </div>
        `
      },
      {
        title: "Projet pratique",
        content: `
          <h2 class="text-2xl font-bold text-kid-blue mb-4">Projet pratique : Créer un modèle de prédiction météo</h2>
          
          <div class="mb-6 rounded-lg overflow-hidden shadow-md">
            <img src="https://images.unsplash.com/photo-1492011221367-f47e3ccd77a0?auto=format&fit=crop&w=800&q=80" alt="Prédiction météo" class="w-full h-64 object-cover"/>
          </div>
          
          <p class="mb-4">Imaginons que nous voulions créer un modèle simple qui prédit s'il va pleuvoir ou non.</p>
          
          <div class="bg-white p-4 rounded-lg shadow-md mb-6">
            <h3 class="font-bold text-kid-blue mb-2">Nos données d'entraînement</h3>
            <table class="w-full">
              <tr class="border-b">
                <th class="text-left pr-2 pb-1">Nuages</th>
                <th class="text-left pr-2 pb-1">Température (°C)</th>
                <th class="text-left pr-2 pb-1">Humidité (%)</th>
                <th class="text-left pb-1">Pluie ?</th>
              </tr>
              <tr class="border-b">
                <td>Oui</td><td>20</td><td>80</td><td>Oui</td>
              </tr>
              <tr class="border-b">
                <td>Oui</td><td>18</td><td>70</td><td>Oui</td>
              </tr>
              <tr class="border-b">
                <td>Non</td><td>30</td><td>40</td><td>Non</td>
              </tr>
              <tr class="border-b">
                <td>Oui</td><td>25</td><td>60</td><td>Non</td>
              </tr>
              <tr>
                <td>Non</td><td>28</td><td>50</td><td>Non</td>
              </tr>
            </table>
          </div>
          
          <div class="bg-white p-4 rounded-lg shadow-md mb-6">
            <h3 class="font-bold text-kid-blue mb-2">Notre modèle de décision</h3>
            <div class="bg-gray-100 p-3 rounded-md font-mono text-sm">
              Si (nuages = Oui) ET (humidité > 65):<br>
              &nbsp;&nbsp;prédiction = "Pluie"<br>
              Sinon:<br>
              &nbsp;&nbsp;prédiction = "Pas de pluie"
            </div>
          </div>
          
          <div class="bg-kid-green/20 p-4 rounded-lg">
            <h3 class="font-bold text-kid-blue text-xl mb-2">À ton tour !</h3>
            <p class="mb-2">En utilisant notre modèle, peux-tu prédire s'il va pleuvoir dans ces conditions ?</p>
            <ul class="list-disc pl-6">
              <li class="mb-1">Nuages : Oui, Température : 22°C, Humidité : 75%</li>
              <li class="mb-1">Nuages : Oui, Température : 28°C, Humidité : 55%</li>
            </ul>
            <p class="mt-2 text-kid-blue font-bold">Réponses : 1. Il va pleuvoir (humidité > 65), 2. Il ne va pas pleuvoir (humidité < 65)</p>
          </div>
        `
      }
    ],
    quiz: [
      {
        question: "Qu'est-ce qu'un modèle d'IA ?",
        options: [
          "Un robot physique qui peut parler",
          "Un programme entraîné pour effectuer une tâche spécifique",
          "Une personne qui travaille dans l'intelligence artificielle",
          "Un ordinateur très puissant"
        ],
        answer: 1
      },
      {
        question: "Quelle est la première étape pour créer un modèle d'IA ?",
        options: [
          "Collecter beaucoup de données",
          "Programmer un ordinateur",
          "Définir clairement le problème à résoudre",
          "Acheter un ordinateur très puissant"
        ],
        answer: 2
      },
      {
        question: "Comment teste-t-on un modèle d'IA après l'avoir créé ?",
        options: [
          "En le montrant à d'autres scientifiques",
          "En l'utilisant sur de nouvelles données qu'il n'a jamais vues",
          "En le vendant à une entreprise",
          "En écrivant un article scientifique à son sujet"
        ],
        answer: 1
      }
    ]
  },
  {
    id: 5,
    title: "Qu'est-ce que le machine learning ?",
    icon: <Video className="h-12 w-12 text-kid-blue" />,
    color: "bg-kid-blue",
    sections: [
      {
        title: "Introduction",
        content: `
          <h1 class="text-3xl font-bold text-kid-blue mb-4">Qu'est-ce que le machine learning ?</h1>
          
          <div class="mb-6 rounded-lg overflow-hidden shadow-md">
            <img src="https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?auto=format&fit=crop&w=800&q=80" alt="Ampoule représentant une idée d'IA" class="w-full h-64 object-cover"/>
          </div>
          
          <p class="mb-4">Le machine learning est une partie de l'intelligence artificielle qui permet aux ordinateurs d'apprendre et d'adapter à de nouvelles situations sans être explicitement programmés.</p>
          <div class="bg-kid-blue/20 p-4 rounded-lg mb-6">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Le savais-tu ?</h3>
            <p>Le machine learning a été inventé en 1959, mais il n'a pas vraiment commencé à être utilisé en grandes quantités qu'en 2012.</p>
          </div>
        `
      },
      {
        title: "Types de machine learning",
        content: `
          <h2 class="text-2xl font-bold text-kid-blue mb-4">Les différents types de machine learning</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <p class="mb-4">Il y a deux principaux types de machine learning :</p>
              <ul class="list-disc pl-6 mb-4">
                <li class="mb-2">Apprentissage supervisé</li>
                <li class="mb-2">Apprentissage non supervisé</li>
              </ul>
            </div>
            <div class="rounded-lg overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?auto=format&fit=crop&w=800&q=80" alt="Professeur et élève" class="w-full h-64 object-cover"/>
            </div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div class="bg-white p-4 rounded-lg shadow-md">
              <h3 class="font-bold text-kid-blue mb-2">Apprentissage supervisé</h3>
              <p>On donne à l'ordinateur des exemples avec des réponses correctes, et l'ordinateur apprend à reconnaître les patterns.</p>
              <p class="mt-2 italic">Exemple : Un robot qui apprend à reconnaître les chats et les chiens</p>
            </div>
            <div class="bg-white p-4 rounded-lg shadow-md">
              <h3 class="font-bold text-kid-blue mb-2">Apprentissage non supervisé</h3>
              <p>On donne à l'ordinateur des exemples sans réponses, et l'ordinateur cherche à trouver des patterns ou des groupes.</p>
              <p class="mt-2 italic">Exemple : Un robot qui trouve des groupes de chats et de chiens dans une image</p>
            </div>
          </div>
        `
      }
    ],
    quiz: [
      {
        question: "Qu'est-ce que le machine learning ?",
        options: [
          "Une méthode pour programmer des robots",
          "Une technique pour faire des calculs complexes",
          "Une façon d'apprendre à un ordinateur sans être explicitement programmé",
          "Un type de jeu vidéo"
        ],
        answer: 3
      },
      {
        question: "Quels sont les deux principaux types de machine learning ?",
        options: [
          "Apprentissage supervisé et apprentissage non supervisé",
          "Apprentissage automatique et apprentissage manuel",
          "Apprentissage par répétition et apprentissage par imitation",
          "Apprentissage par apprentissage et apprentissage par apprentissage"
        ],
        answer: 1
      },
      {
        question: "Qu'est-ce que l'apprentissage supervisé ?",
        options: [
          "Quand on donne à l'ordinateur des exemples avec des réponses correctes",
          "Quand on donne à l'ordinateur des exemples sans réponses",
          "Quand on programme l'ordinateur à chaque étape",
          "Quand on fait des calculs complexes"
        ],
        answer: 1
      }
    ]
  },
  {
    id: 6,
    title: "Qu'est-ce que l'intelligence artificielle ?",
    icon: <CirclePlay className="h-12 w-12 text-kid-blue" />,
    color: "bg-kid-red",
    sections: [
      {
        title: "Introduction",
        content: `
          <h1 class="text-3xl font-bold text-kid-blue mb-4">Qu'est-ce que l'intelligence artificielle ?</h1>
          
          <div class="mb-6 rounded-lg overflow-hidden shadow-md">
            <img src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80" alt="Circuit électronique représentant l'IA" class="w-full h-64 object-cover"/>
          </div>
          
          <p class="mb-4">L'intelligence artificielle, ou IA, c'est comme donner un cerveau à un ordinateur pour qu'il puisse résoudre des problèmes tout seul !</p>
          <p class="mb-4">Imagine que tu apprennes à ton robot jouet à reconnaître ton visage et à te dire bonjour. C'est un exemple simple d'IA !</p>
          <div class="bg-kid-red/20 p-4 rounded-lg mb-6">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Le savais-tu ?</h3>
            <p>L'idée de l'IA existe depuis très longtemps ! Les scientifiques y pensent depuis les années 1950, mais c'est seulement récemment que les ordinateurs sont devenus assez puissants pour la faire fonctionner vraiment bien.</p>
          </div>
        `
      },
      {
        title: "Comment fonctionne l'intelligence artificielle",
        content: `
          <h2 class="text-2xl font-bold text-kid-blue mb-4">Comment fonctionne l'intelligence artificielle ?</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <p class="mb-4">L'intelligence artificielle fonctionne principalement grâce à ce qu'on appelle l'apprentissage automatique (machine learning en anglais).</p>
              <p class="mb-4">C'est comme quand tu apprends à ton robot jouet à reconnaître ton visage et à te dire bonjour. C'est un exemple simple d'IA !</p>
              <ul class="list-disc pl-6 mb-4">
                <li class="mb-2">D'abord, tu vois beaucoup d'images de chats et de chiens</li>
                <li class="mb-2">Tu remarques que les chats ont des oreilles pointues et les chiens ont souvent un museau plus long</li>
                <li class="mb-2">Après avoir vu suffisamment d'exemples, tu peux facilement dire si un nouvel animal est un chat ou un chien</li>
              </ul>
            </div>
            <div class="rounded-lg overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?auto=format&fit=crop&w=800&q=80" alt="Ampoule représentant une idée d'IA" class="w-full h-64 object-cover"/>
            </div>
          </div>
          
          <p class="mb-4">L'intelligence artificielle fait la même chose, mais avec beaucoup, beaucoup plus d'exemples et de façon mathématique !</p>
          <div class="bg-kid-green/20 p-4 rounded-lg mb-6">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Activité</h3>
            <p>Essaie de penser à 3 façons dont tu utilises déjà l'intelligence artificielle dans ta vie quotidienne. Indice : pense aux assistants comme Siri ou Alexa, ou aux recommandations sur YouTube !</p>
          </div>
        `
      },
      {
        title: "Types d'intelligence artificielle",
        content: `
          <h2 class="text-2xl font-bold text-kid-blue mb-4">Les différents types d'intelligence artificielle</h2>
          
          <div class="mb-6 rounded-lg overflow-hidden shadow-md">
            <img src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80" alt="Programmation d'une IA" class="w-full h-64 object-cover"/>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div class="bg-white p-4 rounded-lg shadow-md">
              <h3 class="font-bold text-kid-blue text-xl mb-2">IA faible</h3>
              <p>Ce type d'intelligence artificielle est conçu pour une tâche spécifique, comme reconnaître des visages ou jouer aux échecs.</p>
              <p class="mt-2 italic">Exemple : Un robot aspirateur qui cartographie ta maison</p>
            </div>
            <div class="bg-white p-4 rounded-lg shadow-md">
              <h3 class="font-bold text-kid-blue text-xl mb-2">IA forte</h3>
              <p>Cette intelligence artificielle pourrait comprendre, apprendre et s'adapter à de nombreuses situations différentes, comme les humains.</p>
              <p class="mt-2 italic">Exemple : Les robots intelligents qu'on voit dans les films de science-fiction</p>
            </div>
          </div>
          <p class="mb-4">Pour le moment, nous n'avons créé que des IA faibles dans le monde réel. Les IA fortes n'existent que dans les films et les livres !</p>
          <div class="bg-kid-pink/20 p-4 rounded-lg">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Quiz rapide</h3>
            <p class="mb-2">Laquelle de ces IA est réelle aujourd'hui ?</p>
            <ol class="list-decimal pl-6">
              <li>Un robot qui peut faire tous les métiers du monde</li>
              <li>Un programme qui peut traduire des langues</li>
              <li>Une IA qui a des émotions comme les humains</li>
            </ol>
            <p class="mt-2 text-kid-blue font-bold">Réponse : 2. Un programme qui peut traduire des langues</p>
          </div>
        `
      }
    ],
    quiz: [
      {
        question: "Qu'est-ce que l'intelligence artificielle ?",
        options: [
          "Un type de robot physique",
          "Un programme informatique qui peut apprendre et résoudre des problèmes",
          "Un film de science-fiction",
          "Un jeu vidéo"
        ],
        answer: 1
      },
      {
        question: "Quelle est la différence entre l'IA faible et l'IA forte ?",
        options: [
          "L'IA faible est petite et l'IA forte est grande",
          "L'IA faible est lente et l'IA forte est rapide",
          "L'IA faible fait une tâche spécifique et l'IA forte peut faire plusieurs choses comme un humain",
          "L'IA faible coûte moins cher que l'IA forte"
        ],
        answer: 2
      },
      {
        question: "Comment l'intelligence artificielle apprend-elle à reconnaître des images ?",
        options: [
          "En lisant des livres",
          "En regardant beaucoup d'exemples et en trouvant des motifs",
          "En demandant à un humain à chaque fois",
          "Elle ne peut pas reconnaître des images"
        ],
        answer: 1
      }
    ]
  },
  {
    id: 7,
    title: "Qu'est-ce que l'IA pour les enfants ?",
    icon: <Star className="h-12 w-12 text-kid-blue" />,
    color: "bg-kid-green",
    sections: [
      {
        title: "Introduction",
        content: `
          <h1 class="text-3xl font-bold text-kid-blue mb-4">Qu'est-ce que l'IA pour les enfants ?</h1>
          
          <div class="mb-6 rounded-lg overflow-hidden shadow-md">
            <img src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80" alt="Circuit électronique représentant l'IA" class="w-full h-64 object-cover"/>
          </div>
          
          <p class="mb-4">L'IA pour les enfants est une façon de comprendre comment les ordinateurs peuvent apprendre et résoudre des problèmes complexes.</p>
          <div class="bg-kid-green/20 p-4 rounded-lg mb-6">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Le savais-tu ?</h3>
            <p>Les enfants ont déjà une compréhension de base de l'IA ! Ils peuvent déjà comprendre comment les robots peuvent apprendre à reconnaître des images et à jouer aux jeux.</p>
          </div>
        `
      },
      {
        title: "Comment fonctionne l'IA pour les enfants",
        content: `
          <h2 class="text-2xl font-bold text-kid-blue mb-4">Comment fonctionne l'IA pour les enfants ?</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <p class="mb-4">L'IA pour les enfants fonctionne principalement grâce à des jeux interactifs et des activités pratiques.</p>
              <p class="mb-4">C'est comme quand tu apprends à jouer aux échecs ou à la danse !</p>
              <ul class="list-disc pl-6 mb-4">
                <li class="mb-2">Tu vois des images et des exemples</li>
                <li class="mb-2">Tu fais des exercices pour apprendre</li>
                <li class="mb-2">Tu vois comment les ordinateurs peuvent résoudre des problèmes</li>
              </ul>
            </div>
            <div class="rounded-lg overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?auto=format&fit=crop&w=800&q=80" alt="Ampoule représentant une idée d'IA" class="w-full h-64 object-cover"/>
            </div>
          </div>
          
          <p class="mb-4">L'IA pour les enfants fait la même chose, mais avec des jeux interactifs et des activités pratiques !</p>
          <div class="bg-kid-green/20 p-4 rounded-lg mb-6">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Activité</h3>
            <p>Essaie de jouer à un jeu interactif qui utilise l'IA pour résoudre des problèmes. Par exemple, un jeu de reconnaître des images ou un jeu de jeu aux échecs !</p>
          </div>
        `
      },
      {
        title: "Types d'IA pour les enfants",
        content: `
          <h2 class="text-2xl font-bold text-kid-blue mb-4">Les différents types d'IA pour les enfants</h2>
          
          <div class="mb-6 rounded-lg overflow-hidden shadow-md">
            <img src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80" alt="Programmation d'une IA" class="w-full h-64 object-cover"/>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div class="bg-white p-4 rounded-lg shadow-md">
              <h3 class="font-bold text-kid-blue text-xl mb-2">IA faible pour les enfants</h3>
              <p>Ce type d'IA pour les enfants est conçu pour aider les enfants à comprendre comment les ordinateurs peuvent apprendre et résoudre des problèmes simples.</p>
              <p class="mt-2 italic">Exemple : Un jeu de reconnaître des images pour les enfants</p>
            </div>
            <div class="bg-white p-4 rounded-lg shadow-md">
              <h3 class="font-bold text-kid-blue text-xl mb-2">IA forte pour les enfants</h3>
              <p>Cette IA pour les enfants pourrait aider les enfants à comprendre comment les ordinateurs peuvent apprendre et résoudre des problèmes complexes, comme les humains.</p>
              <p class="mt-2 italic">Exemple : Un jeu de jeu aux échecs pour les enfants</p>
            </div>
          </div>
          <p class="mb-4">Pour le moment, nous n'avons créé que des IA faibles pour les enfants dans le monde réel. Les IA fortes pour les enfants n'existent que dans les films et les livres !</p>
          <div class="bg-kid-pink/20 p-4 rounded-lg">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Quiz rapide</h3>
            <p class="mb-2">Laquelle de ces IA pour les enfants est réelle aujourd'hui ?</p>
            <ol class="list-decimal pl-6">
              <li>Un robot qui peut faire tous les métiers du monde</li>
              <li>Un programme qui peut traduire des langues</li>
              <li>Une IA qui a des émotions comme les humains</li>
            </ol>
            <p class="mt-2 text-kid-blue font-bold">Réponse : 2. Un programme qui peut traduire des langues</p>
          </div>
        `
      }
    ],
    quiz: [
      {
        question: "Qu'est-ce que l'IA pour les enfants ?",
        options: [
          "Un type de robot physique",
          "Un programme informatique qui peut apprendre et résoudre des problèmes",
          "Un film de science-fiction",
          "Un jeu vidéo"
        ],
        answer: 1
      },
      {
        question: "Quelle est la différence entre l'IA faible pour les enfants et l'IA forte pour les enfants ?",
        options: [
          "L'IA faible pour les enfants est petite et l'IA forte pour les enfants est grande",
          "L'IA faible pour les enfants est lente et l'IA forte pour les enfants est rapide",
          "L'IA faible pour les enfants fait une tâche spécifique et l'IA forte pour les enfants peut faire plusieurs choses comme un humain",
          "L'IA faible pour les enfants coûte moins cher que l'IA forte pour les enfants"
        ],
        answer: 2
      },
      {
        question: "Comment l'IA pour les enfants apprend-elle à reconnaître des images ?",
        options: [
          "En lisant des livres",
          "En regardant beaucoup d'exemples et en trouvant des motifs",
          "En demandant à un humain à chaque fois",
          "Elle ne peut pas reconnaître des images"
        ],
        answer: 1
      }
    ]
  },
  {
    id: 8,
    title: "Qu'est-ce que l'IA pour les adultes ?",
    icon: <Headphones className="h-12 w-12 text-kid-blue" />,
    color: "bg-kid-blue",
    sections: [
      {
        title: "Introduction",
        content: `
          <h1 class="text-3xl font-bold text-kid-blue mb-4">Qu'est-ce que l'IA pour les adultes ?</h1>
          
          <div class="mb-6 rounded-lg overflow-hidden shadow-md">
            <img src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80" alt="Circuit électronique représentant l'IA" class="w-full h-64 object-cover"/>
          </div>
          
          <p class="mb-4">L'IA pour les adultes est une façon de comprendre comment les ordinateurs peuvent apprendre et résoudre des problèmes complexes.</p>
          <div class="bg-kid-blue/20 p-4 rounded-lg mb-6">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Le savais-tu ?</h3>
            <p>Les adultes ont déjà une compréhension de base de l'IA ! Ils peuvent déjà comprendre comment les robots peuvent apprendre à reconnaître des images et à jouer aux jeux.</p>
          </div>
        `
      },
      {
        title: "Comment fonctionne l'IA pour les adultes",
        content: `
          <h2 class="text-2xl font-bold text-kid-blue mb-4">Comment fonctionne l'IA pour les adultes ?</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <p class="mb-4">L'IA pour les adultes fonctionne principalement grâce à des jeux interactifs et des activités pratiques.</p>
              <p class="mb-4">C'est comme quand tu apprends à jouer aux échecs ou à la danse !</p>
              <ul class="list-disc pl-6 mb-4">
                <li class="mb-2">Tu vois des images et des exemples</li>
                <li class="mb-2">Tu fais des exercices pour apprendre</li>
                <li class="mb-2">Tu vois comment les ordinateurs peuvent résoudre des problèmes</li>
              </ul>
            </div>
            <div class="rounded-lg overflow-hidden shadow-md">
              <img src="https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?auto=format&fit=crop&w=800&q=80" alt="Ampoule représentant une idée d'IA" class="w-full h-64 object-cover"/>
            </div>
          </div>
          
          <p class="mb-4">L'IA pour les adultes fait la même chose, mais avec des jeux interactifs et des activités pratiques !</p>
          <div class="bg-kid-green/20 p-4 rounded-lg mb-6">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Activité</h3>
            <p>Essaie de jouer à un jeu interactif qui utilise l'IA pour résoudre des problèmes. Par exemple, un jeu de reconnaître des images ou un jeu de jeu aux échecs !</p>
          </div>
        `
      },
      {
        title: "Types d'IA pour les adultes",
        content: `
          <h2 class="text-2xl font-bold text-kid-blue mb-4">Les différents types d'IA pour les adultes</h2>
          
          <div class="mb-6 rounded-lg overflow-hidden shadow-md">
            <img src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80" alt="Programmation d'une IA" class="w-full h-64 object-cover"/>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div class="bg-white p-4 rounded-lg shadow-md">
              <h3 class="font-bold text-kid-blue text-xl mb-2">IA faible pour les adultes</h3>
              <p>Ce type d'IA pour les adultes est conçu pour aider les adultes à comprendre comment les ordinateurs peuvent apprendre et résoudre des problèmes simples.</p>
              <p class="mt-2 italic">Exemple : Un jeu de reconnaître des images pour les adultes</p>
            </div>
            <div class="bg-white p-4 rounded-lg shadow-md">
              <h3 class="font-bold text-kid-blue text-xl mb-2">IA forte pour les adultes</h3>
              <p>Cette IA pour les adultes pourrait aider les adultes à comprendre comment les ordinateurs peuvent apprendre et résoudre des problèmes complexes, comme les humains.</p>
              <p class="mt-2 italic">Exemple : Un jeu de jeu aux échecs pour les adultes</p>
            </div>
          </div>
          <p class="mb-4">Pour le moment, nous n'avons créé que des IA faibles pour les adultes dans le monde réel. Les IA fortes pour les adultes n'existent que dans les films et les livres !</p>
          <div class="bg-kid-pink/20 p-4 rounded-lg">
            <h3 class="font-bold text-kid-blue text-xl mb-2">Quiz rapide</h3>
            <p class="mb-2">Laquelle de ces IA pour les adultes est réelle aujourd'hui ?</p>
            <ol class="list-decimal pl-6">
              <li>Un robot qui peut faire tous les métiers du monde</li>
              <li>Un programme qui peut traduire des langues</li>
              <li>Une IA qui a des émotions comme les humains</li>
            </ol>
            <p class="mt-2 text-kid-blue font-bold">Réponse : 2. Un programme qui peut traduire des langues</p>
          </div>
        `
      }
    ],
    quiz: [
      {
        question: "Qu'est-ce que l'IA pour les adultes ?",
        options: [
          "Un type de robot physique",
          "Un programme informatique qui peut apprendre et résoudre des problèmes",
          "Un film de science-fiction",
          "Un jeu vidéo"
        ],
        answer: 1
      },
      {
        question: "Quelle est la différence entre l'IA faible pour les adultes et l'IA forte pour les adultes ?",
        options: [
          "L'IA faible pour les adultes est petite et l'IA forte pour les adultes est grande",
          "L'IA faible pour les adultes est lente et l'IA forte pour les adultes est rapide",
          "L'IA faible pour les adultes fait une tâche spécifique et l'IA forte pour les adultes peut faire plusieurs choses comme un humain",
          "L'IA faible pour les adultes coûte moins cher que l'IA forte pour les adultes"
        ],
        answer: 2
      },
      {
        question: "Comment l'IA pour les adultes apprend-elle à reconnaître des images ?",
        options: [
          "En lisant des livres",
          "En regardant beaucoup d'exemples et en trouvant des motifs",
          "En demandant à un humain à chaque fois",
          "Elle ne peut pas reconnaître des images"
        ],
        answer: 1
      }
    ]
  }
];

const LessonDetail = () => {
  const { id } = useParams();
  const lessonId = parseInt(id || "1");
  const lesson = lessonContents.find(l => l.id === lessonId) || lessonContents[0];
  
  const [activeSection, setActiveSection] = useState(0);
  const [openSections, setOpenSections] = useState<number[]>([]);
  
  const toggleSection = (index: number) => {
    if (openSections.includes(index)) {
      setOpenSections(openSections.filter(i => i !== index));
    } else {
      setOpenSections([...openSections, index]);
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center mb-6">
            <Link to="/lessons" className="text-kid-blue hover:text-blue-600 mr-4">
              ← Retour aux leçons
            </Link>
            <div className={`${lesson.color} h-12 w-12 rounded-full flex items-center justify-center mr-4`}>
              {lesson.icon}
            </div>
            <h1 className="text-3xl font-bold text-kid-blue">{lesson.title}</h1>
          </div>
          
          <Tabs defaultValue="content" className="w-full">
            <TabsList className="grid w-full md:w-[600px] grid-cols-3">
              <TabsTrigger value="content">Contenu</TabsTrigger>
              <TabsTrigger value="quiz">Quiz</TabsTrigger>
              <TabsTrigger value="code" variant="code">
                <Code className="mr-1 h-4 w-4" /> Coder
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="content" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                  <div className="bg-gray-50 p-4 rounded-lg sticky top-4">
                    <h3 className="font-bold text-kid-blue mb-4">Sections</h3>
                    <ul className="space-y-2">
                      {lesson.sections.map((section, index) => (
                        <li key={index}>
                          <button 
                            onClick={() => setActiveSection(index)}
                            className={`w-full text-left px-3 py-2 rounded-md ${activeSection === index ? `${lesson.color} text-kid-blue` : 'hover:bg-gray-200'}`}
                          >
                            {section.title}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="lg:col-span-2">
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <div dangerouslySetInnerHTML={{ __html: lesson.sections[activeSection].content }} />
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="quiz" className="mt-6">
              <div className="bg-white p-6 rounded-lg shadow-md max-w-3xl mx-auto">
                <h2 className="text-2xl font-bold text-kid-blue mb-6">Quiz: Teste tes connaissances !</h2>
                
                {lesson.quiz.map((q, index) => (
                  <Collapsible key={index} className="mb-6">
                    <CollapsibleTrigger asChild>
                      <div className={`${lesson.color} p-4 rounded-lg cursor-pointer flex items-center justify-between`}>
                        <h3 className="font-bold text-kid-blue text-lg">Question {index + 1}: {q.question}</h3>
                        <Button variant="ghost" size="sm">
                          {openSections.includes(index) ? '−' : '+'}
                        </Button>
                      </div>
                    </CollapsibleTrigger>
                    
                    <CollapsibleContent>
                      <div className="p-4 border border-gray-200 border-t-0 rounded-b-lg">
                        {q.options.map((option, optionIndex) => (
                          <div key={optionIndex} className="flex items-center mb-3">
                            <input 
                              type="radio" 
                              id={`q${index}-opt${optionIndex}`}
                              name={`question-${index}`}
                              className="mr-2"
                              onClick={() => toggleSection(index)}
                            />
                            <label 
                              htmlFor={`q${index}-opt${optionIndex}`}
                              className="cursor-pointer"
                            >
                              {option}
                            </label>
                          </div>
                        ))}
                        
                        {openSections.includes(index) && (
                          <div className="mt-4 pt-3 border-t">
                            <div className="font-bold">
                              {q.answer === 0 && "La réponse correcte est: " + q.options[0]}
                              {q.answer === 1 && "La réponse correcte est: " + q.options[1]}
                              {q.answer === 2 && "La réponse correcte est: " + q.options[2]}
                              {q.answer === 3 && "La réponse correcte est: " + q.options[3]}
                            </div>
                          </div>
                        )}
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                ))}
                
                <div className="mt-8 text-center">
                  <Button className={`${lesson.color} text-kid-blue hover:bg-opacity-80`}>
                    Vérifier toutes les réponses
                  </Button>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="code" className="mt-6">
              <ScratchEditor lessonId={lessonId} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default LessonDetail;
