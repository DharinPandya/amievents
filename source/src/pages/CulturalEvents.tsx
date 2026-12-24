
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Check, Calendar, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Gallery from '@/components/Gallery';
import { waHref } from '@/lib/site';

const CulturalEvents = () => {
  const festivals = [
    {
      name: "Diwali Celebrations",
      description: "Festival of lights with traditional decorations and programs",
      image: "10.jpg"
    },
    {
      name: "Navratri Events",
      description: "Nine nights of dance, music, and cultural celebrations", 
      image: "7.jpg"
    },
    {
      name: "Holi Festivals",
      description: "Colorful celebrations of spring and new beginnings",
      image: "3.jpg"
    },
    {
      name: "Community Gatherings",
      description: "Bringing communities together through shared traditions",
      image: "4.jpg"
    }
  ];

  const features = [
    "Traditional Stage & Pandal Setup",
    "Cultural Program Coordination",
    "Traditional Food Arrangements",
    "Folk Dance & Music Performance",
    "Religious Ceremony Management",
    "Community Engagement Activities",
    "Decoration with Traditional Themes",
    "Sound & Lighting Systems"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      <div className="container mx-auto px-4 py-8">
        <Link to="/" className="inline-flex items-center text-orange-800 hover:text-orange-600 mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="text-center mb-12">
          <Badge className="bg-orange-100 text-orange-800 mb-4">Cultural Events</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-orange-900 mb-6">
            Festivals & Cultural
            <span className="block text-red-600">Celebrations</span>
          </h1>
          <p className="text-lg text-orange-700 max-w-3xl mx-auto">
            Preserving and celebrating our rich cultural heritage through magnificent festivals 
            and events that bring communities together in joy and tradition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {festivals.map((festival, index) => (
            <Card key={index} className="bg-white shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={festival.image}
                  alt={festival.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <Sparkles className="w-6 h-6 text-yellow-400" />
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="text-lg font-bold text-orange-900 mb-2">{festival.name}</h3>
                <p className="text-orange-700 text-sm">{festival.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div>
            <img 
              src="11.jpg" 
              alt="Cultural Event Celebration"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-orange-900">What We Provide</h2>
            <div className="grid grid-cols-1 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-orange-800">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Gallery names={['Cultural Events']} />

        <div className="text-center">
          <Button size="lg" onClick={() => window.open(waHref(), "_blank")} className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
            <Calendar className="w-5 h-5 mr-2" />
            Organize Cultural Event
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CulturalEvents;
