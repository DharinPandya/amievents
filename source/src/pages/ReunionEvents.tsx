
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Check, Users, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';
import Gallery from '@/components/Gallery';
import { waHref } from '@/lib/site';

const ReunionEvents = () => {
  const features = ["School & College Reunions","Family Gatherings","Society & Community Meets","Theme & Decor","Food & Entertainment","Photo Walls & Memory Corners","Guest Management","Venue Coordination"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50">
      <div className="container mx-auto px-4 py-8">
        <Link to="/" className="inline-flex items-center text-yellow-800 hover:text-yellow-600 mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="text-center mb-12">
          <Badge className="bg-yellow-100 text-yellow-800 mb-4">Reunion Events</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-yellow-900 mb-6">
            Bringing People
            <span className="block text-orange-600">Back Together</span>
          </h1>
          <p className="text-lg text-yellow-700 max-w-3xl mx-auto">
            School, college, family and society reunions planned with warmth, so everyone can focus on catching up and celebrating.
          </p>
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
              src="3.jpg" 
              alt="Reunion Events"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>

        <Gallery names={['Reunion Events']} />

        <div className="text-center">
          <Button size="lg" onClick={() => window.open(waHref(), "_blank")} className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700">
            <Users className="w-5 h-5 mr-2" />
            Plan Your Reunion
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ReunionEvents;
