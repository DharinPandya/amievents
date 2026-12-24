
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Check, Users, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';
import Gallery from '@/components/Gallery';
import { waHref } from '@/lib/site';

const FamilyFunctions = () => {
  const services = [
    {
      name: "Haldi Ceremony",
      description: "Traditional turmeric ceremony with beautiful decorations",
      image: "9.jpg"
    },
    {
      name: "Mehendi Function", 
      description: "Intricate henna designs with festive celebrations",
      image: "3.jpg"
    },
    {
      name: "Engagement Parties",
      description: "Memorable ring ceremonies with elegant setups",
      image: "4.jpg"
    },
    {
      name: "Baby Showers",
      description: "Joyful celebrations welcoming new life",
      image: "5.jpg"
    }
  ];

  const features = [
    "Custom Theme Decorations",
    "Traditional & Modern Catering",
    "Photography & Videography",
    "Entertainment & Music",
    "Gift Arrangements",
    "Venue Coordination",
    "Guest Management",
    "Cultural Program Organization"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50">
      <div className="container mx-auto px-4 py-8">
        <Link to="/" className="inline-flex items-center text-yellow-800 hover:text-yellow-600 mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="text-center mb-12">
          <Badge className="bg-yellow-100 text-yellow-800 mb-4">Family Functions</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-yellow-900 mb-6">
            Celebrating Life's
            <span className="block text-orange-600">Precious Moments</span>
          </h1>
          <p className="text-lg text-yellow-700 max-w-3xl mx-auto">
            From intimate family gatherings to grand celebrations, we bring your loved ones together 
            with warmth, tradition, and unforgettable memories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => (
            <Card key={index} className="bg-white shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="text-lg font-bold text-yellow-900 mb-2">{service.name}</h3>
                <p className="text-yellow-700 text-sm">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-yellow-900">Our Services Include</h2>
            <div className="grid grid-cols-1 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-yellow-800">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <img 
              src="6.jpg" 
              alt="Family Function Celebration"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>

        <Gallery names={['Family Functions']} />

        <div className="text-center">
          <Button size="lg" onClick={() => window.open(waHref(), "_blank")} className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700">
            <Users className="w-5 h-5 mr-2" />
            Plan Your Family Function
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FamilyFunctions;
