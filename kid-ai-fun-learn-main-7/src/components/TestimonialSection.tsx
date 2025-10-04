
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    id: 1,
    name: "Lucas, 9 ans",
    text: "C'est trop cool ! J'ai appris plein de choses sur les robots intelligents !",
    emoji: "🤖"
  },
  {
    id: 2,
    name: "Emma, 8 ans",
    text: "J'adore les jeux ! Maintenant je comprends comment les ordinateurs peuvent apprendre.",
    emoji: "🎮"
  },
  {
    id: 3,
    name: "Mme Martin, enseignante",
    text: "Une ressource fantastique pour initier les enfants à l'IA de façon ludique et accessible.",
    emoji: "👩‍🏫"
  }
];

const TestimonialSection = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-kid-blue mb-4">Ce qu'ils en disent</h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Découvre ce que les enfants et les enseignants pensent de notre plateforme !
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.id} className="kid-card">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="text-5xl mb-4">{testimonial.emoji}</div>
                <blockquote className="text-lg italic mb-4">"{testimonial.text}"</blockquote>
                <p className="font-bold text-kid-blue">{testimonial.name}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TestimonialSection;
