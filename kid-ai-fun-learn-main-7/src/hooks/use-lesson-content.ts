import { Shield, Video, Star, Headphones } from "lucide-react";
import React from "react";

export interface LessonSection {
  title: string;
  content: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
}

export interface Lesson {
  id: number;
  title: string;
  icon: React.ComponentType<{ className?: string }>;  // Icon component type
  color: string;
  sections: LessonSection[];
  quiz: QuizQuestion[];
}

export const useLessonContent = () => {
  const lessonContents: Lesson[] = [
    {
      id: 1,
      title: "Qu'est-ce que l'IA ?",
      icon: Shield,  // Using the component reference directly instead of JSX
      color: "bg-kid-yellow",
      sections: [
        {
          title: "Introduction à l'IA",
          content: "L'intelligence artificielle (IA) est la capacité d'une machine à imiter des comportements intelligents, comme le raisonnement, l'apprentissage et la résolution de problèmes."
        },
        {
          title: "Comment ça marche ?",
          content: "L'IA utilise des algorithmes et des modèles mathématiques pour analyser des données, identifier des tendances et prendre des décisions."
        },
        {
          title: "Où trouve-t-on l'IA ?",
          content: "L'IA est présente dans de nombreux domaines, tels que les assistants vocaux, les voitures autonomes, les recommandations de produits en ligne, et bien plus encore."
        }
      ],
      quiz: [
        {
          question: "Qu'est-ce que l'IA ?",
          options: ["Une marque de voiture", "La capacité d'une machine à imiter l'intelligence", "Un type de robot"],
          answer: 1
        },
        {
          question: "Quel est un exemple d'utilisation de l'IA ?",
          options: ["Préparer le café", "Conduire une voiture", "Recommander des produits en ligne"],
          answer: 2
        },
        {
          question: "L'IA peut-elle apprendre ?",
          options: ["Oui", "Non", "Seulement si on lui demande gentiment"],
          answer: 0
        }
      ]
    },
    {
      id: 2,
      title: "Comment les robots apprennent",
      icon: Shield,  // Using the component reference directly instead of JSX
      color: "bg-kid-green",
      sections: [
        {
          title: "L'apprentissage automatique",
          content: "Les robots apprennent grâce à l'apprentissage automatique, une technique qui leur permet d'améliorer leurs performances sans être explicitement programmés."
        },
        {
          title: "Types d'apprentissage",
          content: "Il existe différents types d'apprentissage automatique, tels que l'apprentissage supervisé, l'apprentissage non supervisé et l'apprentissage par renforcement."
        },
        {
          title: "Exemples d'apprentissage",
          content: "Les robots peuvent apprendre à reconnaître des objets, à naviguer dans un environnement, ou à jouer à des jeux."
        }
      ],
      quiz: [
        {
          question: "Comment les robots apprennent-ils ?",
          options: ["En lisant des livres", "Grâce à l'apprentissage automatique", "En regardant la télévision"],
          answer: 1
        },
        {
          question: "Quel est un type d'apprentissage automatique ?",
          options: ["L'apprentissage par cœur", "L'apprentissage supervisé", "L'apprentissage en dormant"],
          answer: 1
        },
        {
          question: "Les robots peuvent-ils apprendre à jouer à des jeux ?",
          options: ["Oui", "Non", "Seulement aux échecs"],
          answer: 0
        }
      ]
    },
    {
      id: 3,
      title: "Les réseaux de neurones",
      icon: Shield,  // Using the component reference directly instead of JSX
      color: "bg-kid-pink",
      sections: [
        {
          title: "Inspiration du cerveau",
          content: "Les réseaux de neurones sont inspirés du fonctionnement du cerveau humain, avec des neurones interconnectés qui transmettent des informations."
        },
        {
          title: "Fonctionnement",
          content: "Chaque neurone reçoit des entrées, les traite, et produit une sortie. Les connexions entre les neurones ont des poids qui déterminent l'importance de chaque entrée."
        },
        {
          title: "Applications",
          content: "Les réseaux de neurones sont utilisés dans de nombreuses applications, telles que la reconnaissance d'images, la traduction automatique, et la prédiction de séries temporelles."
        }
      ],
      quiz: [
        {
          question: "De quoi s'inspirent les réseaux de neurones ?",
          options: ["Des ordinateurs", "Du cerveau humain", "Des robots"],
          answer: 1
        },
        {
          question: "Que font les neurones ?",
          options: ["Ils dorment", "Ils traitent des informations", "Ils mangent des pizzas"],
          answer: 1
        },
        {
          question: "Où utilise-t-on les réseaux de neurones ?",
          options: ["Dans les grille-pains", "Dans la reconnaissance d'images", "Dans les vélos"],
          answer: 1
        }
      ]
    },
    {
      id: 4,
      title: "Créer ton premier modèle",
      icon: Shield,  // Using the component reference directly instead of JSX
      color: "bg-kid-purple",
      sections: [
        {
          title: "Collecte de données",
          content: "La première étape pour créer un modèle d'IA est de collecter des données pertinentes pour le problème que tu souhaites résoudre."
        },
        {
          title: "Entraînement du modèle",
          content: "Ensuite, tu dois entraîner ton modèle en utilisant les données collectées. Cela consiste à ajuster les paramètres du modèle pour qu'il puisse faire des prédictions précises."
        },
        {
          title: "Évaluation du modèle",
          content: "Enfin, tu dois évaluer ton modèle pour vérifier s'il fonctionne correctement. Si les performances ne sont pas satisfaisantes, tu peux ajuster les paramètres du modèle ou collecter davantage de données."
        }
      ],
      quiz: [
        {
          question: "Quelle est la première étape pour créer un modèle d'IA ?",
          options: ["Acheter un robot", "Collecter des données", "Écrire du code"],
          answer: 1
        },
        {
          question: "Que signifie entraîner un modèle ?",
          options: ["Lui apprendre à danser", "Ajuster ses paramètres", "Le nourrir"],
          answer: 1
        },
        {
          question: "Pourquoi évaluer un modèle ?",
          options: ["Pour voir s'il est beau", "Pour vérifier s'il fonctionne correctement", "Pour lui donner une récompense"],
          answer: 1
        }
      ]
    },
    {
      id: 5,
      title: "Éthique et IA Responsable",
      icon: Shield,
      color: "bg-kid-red",
      sections: [
        {
          title: "L'importance de l'éthique dans l'IA",
          content: "L'éthique dans l'IA concerne les règles et principes qui doivent guider le développement et l'utilisation de l'intelligence artificielle. Comme pour toute technologie puissante, l'IA doit être créée et utilisée de façon responsable pour éviter de causer du tort. Les décisions prises par les IA peuvent avoir un impact important sur la vie des gens, d'où l'importance de s'assurer qu'elles sont justes et bénéfiques."
        },
        {
          title: "Les grands principes de l'IA responsable",
          content: "Une IA responsable doit respecter plusieurs principes essentiels : le respect de la vie privée (ne pas collecter ou utiliser des données personnelles sans consentement), la transparence (expliquer comment l'IA prend ses décisions), l'équité (traiter tout le monde de manière juste sans discrimination), et le contrôle humain (s'assurer que l'IA reste sous la supervision des humains). Ces principes forment le cadre d'une utilisation éthique de l'IA."
        },
        {
          title: "Les défis éthiques actuels",
          content: "Aujourd'hui, nous faisons face à plusieurs défis éthiques avec l'IA : la protection des données personnelles (comment s'assurer que nos informations restent privées), les biais dans les algorithmes (qui peuvent répéter ou amplifier des discriminations existantes), et la responsabilité (qui est responsable quand une IA fait une erreur ou cause un problème). Il y a aussi la question de l'impact sur l'emploi et la société en général."
        },
        {
          title: "Comment devenir un utilisateur responsable de l'IA",
          content: "Tu peux devenir un utilisateur responsable de l'IA en vérifiant les informations générées par l'IA, en comprenant leurs limites, en respectant la vie privée des autres quand tu utilises des outils d'IA, et en réfléchissant aux conséquences potentielles de ton utilisation. Poser des questions sur le fonctionnement des systèmes d'IA que tu utilises et apprendre à reconnaître la désinformation sont également des pratiques importantes."
        }
      ],
      quiz: [
        {
          question: "Pourquoi l'éthique est-elle importante dans l'IA ?",
          options: ["Pour que les robots soient plus jolis", "Pour éviter que l'IA ne cause des problèmes ou des injustices", "Pour que l'IA fonctionne plus rapidement"],
          answer: 1
        },
        {
          question: "Quel est un principe important de l'IA responsable ?",
          options: ["Que l'IA soit toujours drôle", "Que l'IA travaille 24h/24", "Que l'IA traite tout le monde équitablement"],
          answer: 2
        },
        {
          question: "Comment peux-tu être un utilisateur responsable de l'IA ?",
          options: ["En vérifiant les informations générées par l'IA", "En utilisant l'IA le plus possible", "En gardant l'IA secrète"],
          answer: 0
        },
        {
          question: "Quel est un défi éthique actuel de l'IA ?",
          options: ["La couleur des robots", "Les biais dans les algorithmes", "La taille des écrans"],
          answer: 1
        }
      ]
    },
    
    {
      id: 6,
      title: "La vision par ordinateur",
      icon: Video,
      color: "bg-kid-blue",
      sections: [
        {
          title: "Comment les ordinateurs peuvent voir",
          content: "La vision par ordinateur est une technologie qui permet aux machines de 'voir' et d'interpréter des images et des vidéos, un peu comme nos yeux et notre cerveau. Pour un ordinateur, une image est composée de milliers de petits points colorés (pixels). L'IA analyse ces pixels pour reconnaître des formes, des objets, des visages ou même des actions."
        },
        {
          title: "Les étapes de la vision par ordinateur",
          content: "Pour 'voir' une image, l'IA suit plusieurs étapes : d'abord, elle capture l'image (comme avec un appareil photo); ensuite, elle traite cette image en identifiant les bords, les formes et les textures; puis elle segmente l'image en différentes parties; et enfin, elle classifie les objets qu'elle a reconnus (par exemple : 'ceci est un chien', 'ceci est une voiture')."
        },
        {
          title: "Applications dans la vie quotidienne",
          content: "La vision par ordinateur est utilisée partout autour de nous ! Dans les téléphones pour le déverrouillage facial, dans les voitures autonomes pour détecter les obstacles, dans les jeux vidéo pour suivre tes mouvements, et même dans les hôpitaux pour aider les médecins à analyser des radiographies. Cette technologie aide aussi à trier automatiquement des photos ou à créer des filtres amusants sur les réseaux sociaux."
        },
        {
          title: "Les défis de la vision par ordinateur",
          content: "Malgré ses progrès, la vision par ordinateur rencontre encore des défis. Les IA peuvent être confuses par des changements d'éclairage, des objets partiellement cachés, ou des situations qu'elles n'ont jamais vues avant. C'est pourquoi les chercheurs travaillent constamment à améliorer ces systèmes pour qu'ils deviennent aussi performants, voire plus performants, que la vision humaine."
        }
      ],
      quiz: [
        {
          question: "Qu'est-ce que la vision par ordinateur ?",
          options: ["Un type de lunettes pour ordinateurs", "La capacité des ordinateurs à 'voir' et interpréter des images", "Un écran d'ordinateur spécial"],
          answer: 1
        },
        {
          question: "Comment un ordinateur 'voit-il' une image ?",
          options: ["En regardant l'écran", "En analysant les pixels qui composent l'image", "En demandant à un humain ce qu'il voit"],
          answer: 1
        },
        {
          question: "Où utilise-t-on la vision par ordinateur dans la vie quotidienne ?",
          options: ["Uniquement dans les laboratoires scientifiques", "Nulle part, c'est une technologie du futur", "Dans les téléphones, les voitures autonomes et les réseaux sociaux"],
          answer: 2
        },
        {
          question: "Quel est un des défis de la vision par ordinateur ?",
          options: ["Les ordinateurs voient trop bien et deviennent trop intelligents", "Les ordinateurs peuvent être confus par des changements d'éclairage", "Il n'y a aucun défi, tout fonctionne parfaitement"],
          answer: 1
        }
      ]
    },
    
    {
      id: 7,
      title: "L'IA et la créativité",
      icon: Star,
      color: "bg-kid-pink",
      sections: [
        {
          title: "L'IA peut-elle être créative ?",
          content: "Pendant longtemps, on a pensé que la créativité était uniquement humaine, mais aujourd'hui, l'IA peut générer de l'art, de la musique, des histoires et même des vidéos ! Cependant, l'IA crée différemment des humains : elle analyse d'abord des millions d'œuvres existantes, apprend les styles, les motifs et les règles, puis génère de nouvelles créations basées sur cet apprentissage."
        },
        {
          title: "L'IA et l'art visuel",
          content: "Des IA comme DALL-E, Midjourney ou Stable Diffusion peuvent créer des images impressionnantes à partir de descriptions textuelles. Tu peux écrire 'un château flottant dans les nuages avec des dragons' et l'IA générera une image correspondante ! Ces outils utilisent des réseaux de neurones spéciaux appelés 'réseaux génératifs adverses' ou plus récemment des 'modèles de diffusion' qui ont révolutionné la création d'images par IA."
        },
        {
          title: "L'IA et la musique",
          content: "L'IA peut composer de la musique dans différents styles, créer des mélodies originales ou même imiter le style de compositeurs célèbres. Des outils comme MuseNet ou Amper peuvent générer des morceaux entiers ou aider les musiciens à trouver de nouvelles idées. Certains artistes collaborent maintenant avec l'IA pour créer des œuvres qu'ils n'auraient jamais imaginées seuls."
        },
        {
          title: "L'IA et l'écriture",
          content: "Les modèles de langage comme GPT peuvent écrire des histoires, des poèmes ou même des scripts de film. Ils peuvent te suggérer des idées si tu as un blocage d'écrivain ou t'aider à développer des personnages. Ces IA 'lisent' des milliers de livres et apprennent les structures narratives, le vocabulaire et même les styles d'écriture des différents genres."
        },
        {
          title: "Collaboration humain-IA",
          content: "Le plus passionnant est peut-être la collaboration entre humains et IA : l'IA peut suggérer des idées que l'humain n'aurait pas imaginées, et l'humain peut guider l'IA et améliorer ses créations avec sa sensibilité et son expérience. Cette collaboration ouvre de nouvelles possibilités artistiques qui combinent la créativité humaine et les capacités de l'IA."
        }
      ],
      quiz: [
        {
          question: "Comment l'IA génère-t-elle des œuvres créatives ?",
          options: ["En copiant exactement des œuvres existantes", "En analysant des millions d'œuvres et en apprenant à créer dans un style similaire", "En demandant à des artistes humains de l'aider"],
          answer: 1
        },
        {
          question: "Quelle technologie d'IA peut créer des images à partir de descriptions textuelles ?",
          options: ["Chatbot", "GPS", "DALL-E ou Stable Diffusion"],
          answer: 2
        },
        {
          question: "Que peuvent faire les IA musicales ?",
          options: ["Uniquement jouer des morceaux déjà composés", "Composer de nouvelles mélodies et imiter différents styles musicaux", "Réparer des instruments de musique cassés"],
          answer: 1
        },
        {
          question: "Quel est l'avantage de la collaboration entre humains et IA dans l'art ?",
          options: ["Rien, l'IA va remplacer tous les artistes", "L'IA peut générer des idées nouvelles et l'humain peut les raffiner avec sa sensibilité", "L'humain fait tout le travail et l'IA prend tout le crédit"],
          answer: 1
        }
      ]
    },
    
    {
      id: 8,
      title: "Construire un assistant vocal",
      icon: Headphones,
      color: "bg-kid-green",
      sections: [
        {
          title: "Comment fonctionnent les assistants vocaux",
          content: "Les assistants vocaux comme Siri, Alexa ou Google Assistant combinent plusieurs technologies d'IA pour comprendre et répondre à tes questions. D'abord, ils utilisent la reconnaissance vocale pour transformer ta voix en texte. Ensuite, ils utilisent le traitement du langage naturel pour comprendre le sens de ta question. Puis, ils cherchent l'information ou exécutent la tâche demandée. Enfin, ils utilisent la synthèse vocale pour te répondre avec une voix qui semble humaine."
        },
        {
          title: "La reconnaissance vocale",
          content: "La reconnaissance vocale transforme les sons de ta voix en mots et phrases que l'ordinateur peut comprendre. C'est comme si l'IA avait des oreilles numériques ! Cette technologie analyse les ondes sonores de ta voix et les compare à des millions d'exemples qu'elle a déjà entendus pour déterminer quels mots tu prononces. C'est impressionnant, car elle doit gérer différents accents, bruits de fond et vitesses de parole."
        },
        {
          title: "Comprendre le langage naturel",
          content: "Une fois tes mots reconnus, l'IA doit comprendre ce que tu veux dire. Si tu demandes 'Quel temps fait-il aujourd'hui ?', l'assistant doit comprendre que tu veux la météo actuelle pour ton emplacement. Cette compréhension du langage naturel est compliquée car les humains s'expriment de façon très variée. L'IA doit aussi comprendre le contexte, l'humour, et parfois même détecter tes émotions à partir de ta voix."
        },
        {
          title: "Répondre et agir",
          content: "Après avoir compris ta demande, l'assistant va chercher l'information (comme la météo) ou exécuter une action (comme jouer de la musique). Pour cela, il se connecte à Internet ou à d'autres applications. Les assistants les plus avancés peuvent contrôler des appareils connectés dans ta maison, te rappeler tes rendez-vous, ou même passer des appels téléphoniques pour toi."
        },
        {
          title: "La synthèse vocale",
          content: "Pour te répondre, l'assistant transforme le texte en parole grâce à la synthèse vocale. Les voix des assistants modernes sont très naturelles car elles sont créées à partir d'enregistrements de vraies personnes. L'IA apprend à reproduire les intonations, les pauses et même les émotions pour que la voix semble plus humaine. C'est comme si l'IA avait une bouche numérique !"
        }
      ],
      quiz: [
        {
          question: "Quelles technologies sont combinées dans un assistant vocal ?",
          options: ["Uniquement la reconnaissance vocale", "Reconnaissance vocale, traitement du langage, et synthèse vocale", "Juste un microphone et un haut-parleur"],
          answer: 1
        },
        {
          question: "Qu'est-ce que la reconnaissance vocale ?",
          options: ["La capacité à reconnaître les visages", "La transformation de la voix en texte", "La création d'une voix artificielle"],
          answer: 1
        },
        {
          question: "Pourquoi le traitement du langage naturel est-il complexe ?",
          options: ["Parce que les ordinateurs n'ont pas de langue", "Parce que les humains s'expriment de façon très variée et utilisent des expressions complexes", "Parce que les mots sont trop difficiles à épeler"],
          answer: 1
        },
        {
          question: "Comment les assistants vocaux modernes créent-ils leur voix ?",
          options: ["En imitant des personnages de dessins animés", "En utilisant des voix robotiques simples", "En s'inspirant d'enregistrements de vraies personnes"],
          answer: 2
        }
      ]
    },
    
    {
      id: 9,
      title: "Éthique et usage des TIC",
      icon: Shield,  // Using the component reference directly instead of JSX
      color: "bg-kid-blue",
      sections: [
        {
          title: "Les enjeux éthiques",
          content: "L'utilisation des technologies de l'information et de la communication (TIC) soulève des questions éthiques importantes, telles que la protection de la vie privée, la lutte contre la désinformation, et la promotion de l'inclusion numérique."
        },
        {
          title: "Les bonnes pratiques",
          content: "Il est important d'adopter des bonnes pratiques pour utiliser les TIC de manière responsable, telles que la vérification des sources d'information, la protection de ses données personnelles, et le respect des autres utilisateurs."
        },
        {
          title: "L'avenir des TIC",
          content: "L'avenir des TIC est prometteur, mais il est important de veiller à ce que ces technologies soient utilisées de manière éthique et responsable, au service du bien commun."
        }
      ],
      quiz: [
        {
          question: "Quel est un enjeu éthique lié à l'utilisation des TIC ?",
          options: ["La protection de la vie privée", "La météo", "Les embouteillages"],
          answer: 0
        },
        {
          question: "Quelle est une bonne pratique pour utiliser les TIC ?",
          options: ["Vérifier les sources d'information", "Croire tout ce qu'on lit", "Partager ses mots de passe"],
          answer: 0
        },
        {
          question: "Quel est l'avenir des TIC ?",
          options: ["Prometteur", "Sombre", "Incertain"],
          answer: 0
        }
      ]
    }
  ];

  return { lessonContents };
};
