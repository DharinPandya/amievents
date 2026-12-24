
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Check, Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import Gallery from '@/components/Gallery';
import { waHref } from '@/lib/site';

const TraditionalWeddings = () => {
  const features = [
    "Complete Mandap & Stage Design",
    "Ritual Coordination & Priest Arrangements",
    "Bridal & Groom Preparation Areas",
    "Traditional Music & Entertainment",
    "Photography & Videography",
    "Floral Decorations & Garlands",
    "Wedding Invitation Design"
  ];

  const packages = [
    {
      name: "Haldi Ceremony",
      price: "₹25000 - ₹1,00,000",
      features: [
        "Venue Decoration",
        "Entry",
        " Real flowers decoration"
      ]
    },
    {
      name: "Mehndi Ceremony",
      price: "₹25,000 - ₹1,00,000",
      features: [
        "Complete Mandap Design",
        "Live Mehndi Artists",
        "Decoration with Traditional Flowers",
        
      ]
    },
    {
      name: "Sangeet Sandhya",
      price: "₹25,000 - ₹5,00,000",
      features: [
        "Custom Mandap & Stage Design",
        "Anchor and Dj",
        "Full Event Coverage",
        "Traditional Dance Performances"
      ]
    }
  ];


  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-yellow-50">
      <div className="container mx-auto px-4 py-8">
        <Link to="/" className="inline-flex items-center text-red-800 hover:text-red-600 mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <div className="text-center mb-12">
          <Badge className="bg-red-100 text-red-800 mb-4">Traditional Weddings</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-red-900 mb-6">
            Sacred Union
            <span className="block text-yellow-600">Traditional Weddings</span>
          </h1>
          <p className="text-lg text-red-700 max-w-3xl mx-auto">
            Experience the beauty of Indian traditions with our comprehensive wedding planning services. 
            We honor every ritual and create magical moments that celebrate your love story.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div>
            <img 
              src="8.avif" 
              alt="Traditional Wedding Ceremony"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-red-900">What We Offer</h2>
            <div className="grid grid-cols-1 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-red-800">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-red-900 text-center mb-8">Wedding Packages</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg, index) => (
              <Card key={index} className="bg-white shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-red-900 mb-2">{pkg.name}</h3>
                  <div className="text-3xl font-bold text-yellow-600 mb-4">{pkg.price}</div>
                  <ul className="space-y-2 mb-6">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-red-700">
                        <Star className="w-4 h-4 text-yellow-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button onClick={() => window.open(waHref("Hello Ami Events, I am interested in this package."), "_blank")} className="w-full bg-red-700 hover:bg-red-800">
                    Choose Package
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Gallery names={['Traditional Weddings', 'Haldi Ceremony', 'Mehndi Ceremony', 'Sangeet Sandhya']} />

        <div className="text-center">
          <Button size="lg" onClick={() => window.open(waHref(), "_blank")} className="bg-gradient-to-r from-red-700 to-red-900 hover:from-red-800 hover:to-red-950">
            <Heart className="w-5 h-5 mr-2" />
            Plan Your Dream Wedding
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TraditionalWeddings;
