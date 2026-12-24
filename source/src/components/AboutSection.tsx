
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { yearsCount } from '@/lib/site';
import { Award, Heart, Star, Users } from 'lucide-react';

const AboutSection = () => {
  const values = [
    {
      title: 'Authenticity',
      description: 'We honor the rich tapestry of Indian traditions, ensuring every event reflects your unique heritage.',
      icon: <Award className="w-8 h-8 text-gold-500" />
    },
    {
      title: 'Personalization',
      description: 'Your vision is our blueprint. We tailor every detail to match your dreams and preferences.',
      icon: <Heart className="w-8 h-8 text-gold-500" />
    },
    {
      title: 'Excellence',
      description: 'With over 17 years of experience, we deliver flawless execution and unparalleled service.',
      icon: <Star className="w-8 h-8 text-gold-500" />
    },
    {
      title: 'Community',
      description: 'We believe in creating joyful, inclusive celebrations that bring families and friends together.',
      icon: <Users className="w-8 h-8 text-gold-500" />
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="animate-fade-in">
            <Badge className="bg-maroon-100 text-maroon-800 mb-4">About Ami Events</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-maroon-900 mb-6">
              Creating Magical Moments
              <span className="block text-gold-600">Since 2010</span>
            </h2>
            <p className="text-lg text-maroon-700 mb-6 leading-relaxed">
              At Ami Events, we believe every celebration is a story waiting to be told. 
              With over 17 years of experience in Indian traditional event management, we have 
              mastered the art of blending cultural authenticity with modern elegance.
            </p>
            <p className="text-maroon-700 mb-8 leading-relaxed">
              Our team of dedicated professionals understands the significance of Indian traditions 
              and customs. We ensure that every ritual, every decoration, and every moment reflects 
              the beauty and sanctity of your heritage while creating memories that last a lifetime.
            </p>

            {/* Team Image */}
            <div className="mb-8">
              <img 
                src="7.jpg" 
                alt="Our team at work"
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center p-4 bg-gradient-warm rounded-lg">
                <div className="text-3xl font-bold text-maroon-900">5000+</div>
                <div className="text-maroon-700">Events Organized</div>
              </div>
              <div className="text-center p-4 bg-gradient-warm rounded-lg">
                <div className="text-3xl font-bold text-maroon-900">{yearsCount()}</div>
                <div className="text-maroon-700">Years Experience</div>
              </div>
            </div>
          </div>

          {/* Right Content - Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <Card 
                key={index}
                className="bg-gradient-warm border-0 shadow-md hover:shadow-lg transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-maroon-900 mb-3">{value.title}</h3>
                  <p className="text-maroon-700 text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
