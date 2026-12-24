
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Check, Building, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import Gallery from '@/components/Gallery';
import { waHref } from '@/lib/site';

const CorporateEvents = () => {
  const eventTypes = [
    {
      name: "Product Launch Events",
      description: "Grand unveiling of your products with cultural touch",
      image: "11.jpg"
    },
    {
      name: "Awards Ceremonies",
      description: "Prestigious award functions celebrating achievements",
      image: "7.jpg"
    },
    {
      name: "Corporate Festivals",
      description: "Office celebrations with traditional Indian themes",
      image: "5.jpg"
    },
    {
      name: "Team Building Events",
      description: "Strengthening bonds through cultural activities",
      image: "6.jpg"
    }
  ];

  const features = [
    "Professional Event Planning",
    "Cultural Integration in Corporate Settings",
    "Audio Visual Equipment Setup",
    "Professional Catering Services",
    "Guest Registration & Management",
    "Award Ceremony Coordination",
    "Corporate Gift Arrangements",
    "Photography & Documentation"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-yellow-50">
      <div className="container mx-auto px-4 py-8">
        <Link to="/" className="inline-flex items-center text-amber-800 hover:text-amber-600 mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="text-center mb-12">
          <Badge className="bg-amber-100 text-amber-800 mb-4">Corporate Events</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-amber-900 mb-6">
            Professional Events
            <span className="block text-yellow-600">With Cultural Touch</span>
          </h1>
          <p className="text-lg text-amber-700 max-w-3xl mx-auto">
            Elevate your corporate events with our unique blend of professionalism and Indian culture. 
            Perfect for businesses looking to add traditional warmth to their corporate celebrations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {eventTypes.map((event, index) => (
            <Card key={index} className="bg-white shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={event.image}
                  alt={event.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <Building className="w-6 h-6 text-amber-500" />
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="text-lg font-bold text-amber-900 mb-2">{event.name}</h3>
                <p className="text-amber-700 text-sm">{event.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-amber-900">Corporate Services</h2>
            <div className="grid grid-cols-1 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-amber-800">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <img 
              src="8.avif" 
              alt="Corporate Event Setup"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>

        <Gallery names={['Corporate Events']} />

        <div className="text-center">
          <Button size="lg" onClick={() => window.open(waHref(), "_blank")} className="bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700">
            <Award className="w-5 h-5 mr-2" />
            Plan Corporate Event
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CorporateEvents;
