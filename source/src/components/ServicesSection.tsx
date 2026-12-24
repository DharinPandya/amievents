
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const ServicesSection = () => {
  const services = [
    {
      title: "Traditional Weddings",
      description: "Complete wedding planning with traditional rituals, mandap decoration, and cultural ceremonies",
      features: ["Mandap & Stage Design", "Traditional Catering", "Ritual Coordination", "Haldi, Mehndi & Sangeet Sandhya"],
      icon: "💐",
      color: "bg-gradient-to-br from-red-50 to-red-100",
      image: "8.avif",
      link: "/traditional-weddings"
    },
    {
      title: "Family Functions",
      description: "Celebrating life's precious moments with authentic Indian traditions and modern elegance",
      features: ["Haldi & Mehendi", "Engagement Parties", "Baby Showers", "Anniversary Celebrations"],
      icon: "🎉",
      color: "bg-gradient-to-br from-yellow-50 to-yellow-100",
      image: "9.jpg",
      link: "/family-functions"
    },
    {
      title: "Cultural Events",
      description: "Festivals and cultural celebrations that bring communities together in joy and tradition",
      features: ["Diwali Celebrations", "Navratri Events", "Cultural Programs", "Community Gatherings"],
      icon: "🪔",
      color: "bg-gradient-to-br from-orange-50 to-orange-100",
      image: "10.jpg",
      link: "/cultural-events"
    },
    {
      title: "Corporate Events",
      description: "Professional events with a touch of Indian culture for businesses and organizations",
      features: ["Launch Events", "Awards Ceremonies", "Cultural Programs", "Team Celebrations"],
      icon: "🏢",
      color: "bg-gradient-to-br from-amber-50 to-amber-100",
      image: "11.jpg",
      link: "/corporate-events"
    },
    {
      title: "Reception",
      description: "Grand reception stages, couple entries and lighting for the couple's big evening",
      features: ["Stage & Backdrop Design", "Couple Entry Concepts", "Lighting & Sparkle Effects"],
      icon: "🥂",
      color: "bg-gradient-to-br from-rose-50 to-rose-100",
      image: "7.jpg",
      link: "/reception"
    },
    {
      title: "Reunion Events",
      description: "Warm get-togethers for school, college, family and society reunions that bring people back together",
      features: ["School & College Reunions", "Family Gatherings", "Theme & Decor", "Food & Entertainment"],
      icon: "🤝",
      color: "bg-gradient-to-br from-orange-50 to-amber-100",
      image: "3.jpg",
      link: "/reunion-events"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-yellow-50 to-orange-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="bg-yellow-100 text-yellow-800 mb-4">Our Services</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-maroon-900 mb-6">
            Crafting Memorable
            <span className="block text-yellow-600">Celebrations</span>
          </h2>
          <p className="text-lg text-maroon-700 max-w-3xl mx-auto">
            From intimate gatherings to grand celebrations, we specialize in creating events that honor 
            your traditions while making every moment magical.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden "
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover rounded-t-2xl shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <div className="absolute top-4 right-4 text-3xl">{service.icon}</div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-maroon-900 mb-3">{service.title}</h3>
                <p className="text-maroon-700 mb-4 text-sm leading-relaxed">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-maroon-800">
                      <span className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to={service.link}>
                  <Button 
                    variant="outline" 
                    className="w-full border-maroon-200 text-maroon-800 hover:bg-maroon-50 rounded-2xl"
                  >
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Gallery Section */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-maroon-900 text-center mb-8">Our Work Gallery</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div className="col-span-1 md:col-span-2 row-span-2">
              <img 
                src="7.jpg" 
                alt="Wedding ceremony"
                className="w-full h-full object-cover rounded-2xl shadow-lg"
              />
            </div>
            <div>
              <img 
                src="3.jpg" 
                alt="Traditional decorations"
                className="w-full h-48 object-cover rounded-2xl shadow-lg"
              />
            </div>
            <div>
              <img 
                src="4.jpg" 
                alt="Cultural event"
                className="w-full h-48 object-cover rounded-2xl shadow-lg"
              />
            </div>
            <div>
              <img 
                src="5.jpg" 
                alt="Event planning"
                className="w-full h-48 object-cover rounded-2xl shadow-lg"
              />
            </div>
            <div>
              <img 
                src="6.jpg" 
                alt="Celebration setup"
                className="w-full h-48 object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
