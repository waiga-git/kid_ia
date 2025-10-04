
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Star, Award } from "lucide-react";

const ProgressPage = () => {
  // In a real app, this would come from a database or state
  const userProgress = {
    name: "Alex",
    level: 2,
    xp: 340,
    xpToNextLevel: 500,
    lessonsCompleted: 3,
    badges: [
      { id: 1, name: "Premier pas dans l'IA", icon: "🚀", description: "Tu as complété ta première leçon !" },
      { id: 2, name: "Ami des robots", icon: "🤖", description: "Tu as joué à 3 jeux d'IA !" }
    ],
    recentActivities: [
      { id: 1, type: "lesson", name: "Qu'est-ce que l'IA ?", date: "Aujourd'hui", score: "8/10" },
      { id: 2, type: "game", name: "Trie comme une IA", date: "Hier", score: "12 points" },
      { id: 3, type: "lesson", name: "Comment les robots apprennent", date: "3 jours", score: "9/10" }
    ]
  };
  
  // Calculate progress percentage
  const progressPercentage = (userProgress.xp / userProgress.xpToNextLevel) * 100;
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-kid-blue mb-4">Ton Progrès</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Suis ton aventure dans le monde de l'intelligence artificielle !
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Card */}
            <Card className="kid-card">
              <CardHeader>
                <CardTitle className="text-kid-blue">Mon Profil</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center">
                  <div className="w-24 h-24 rounded-full bg-kid-purple flex items-center justify-center mb-4">
                    <span className="text-4xl">🧒</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{userProgress.name}</h3>
                  <p className="text-gray-700 mb-4">
                    Niveau {userProgress.level} • Explorateur d'IA
                  </p>
                  <div className="w-full mb-2">
                    <div className="flex justify-between mb-1 text-sm">
                      <span>XP: {userProgress.xp}/{userProgress.xpToNextLevel}</span>
                      <span>{Math.round(progressPercentage)}%</span>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    Encore {userProgress.xpToNextLevel - userProgress.xp} XP pour passer au niveau {userProgress.level + 1} !
                  </p>
                </div>
              </CardContent>
            </Card>
            
            {/* Badges Card */}
            <Card className="kid-card">
              <CardHeader>
                <CardTitle className="text-kid-blue flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Mes Badges
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-4">
                  {userProgress.badges.map((badge) => (
                    <div key={badge.id} className="flex items-center gap-4 p-3 bg-kid-yellow rounded-xl">
                      <div className="text-3xl">{badge.icon}</div>
                      <div>
                        <h4 className="font-bold">{badge.name}</h4>
                        <p className="text-sm">{badge.description}</p>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center gap-4 p-3 bg-gray-100 rounded-xl opacity-70">
                    <div className="text-3xl">🔍</div>
                    <div>
                      <h4 className="font-bold">Détective de l'IA</h4>
                      <p className="text-sm">Complète 5 leçons pour débloquer ce badge !</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Recent Activity Card */}
            <Card className="kid-card">
              <CardHeader>
                <CardTitle className="text-kid-blue flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Activités Récentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {userProgress.recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between p-3 border-b last:border-0">
                      <div>
                        <Badge variant="outline" className={activity.type === "lesson" ? "bg-kid-green" : "bg-kid-orange"}>
                          {activity.type === "lesson" ? "Leçon" : "Jeu"}
                        </Badge>
                        <h4 className="font-medium mt-1">{activity.name}</h4>
                        <p className="text-xs text-gray-500">{activity.date}</p>
                      </div>
                      <div>
                        <Badge>{activity.score}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            <StatCard 
              icon={<Trophy className="h-8 w-8 text-kid-blue" />}
              title="Leçons terminées"
              value={userProgress.lessonsCompleted}
            />
            <StatCard 
              icon={<Star className="h-8 w-8 text-kid-blue" />}
              title="Points gagnés"
              value={userProgress.xp}
            />
            <StatCard 
              icon={<Award className="h-8 w-8 text-kid-blue" />}
              title="Badges"
              value={userProgress.badges.length}
            />
            <StatCard 
              icon="🏆"
              title="Classement"
              value="Top 50"
            />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

type StatCardProps = {
  icon: React.ReactNode;
  title: string;
  value: number | string;
};

const StatCard = ({ icon, title, value }: StatCardProps) => (
  <Card className="kid-card">
    <CardContent className="pt-6">
      <div className="flex flex-col items-center text-center">
        <div className="mb-2">{icon}</div>
        <h3 className="font-bold text-gray-700">{title}</h3>
        <p className="text-2xl font-bold text-kid-blue mt-2">{value}</p>
      </div>
    </CardContent>
  </Card>
);

export default ProgressPage;
