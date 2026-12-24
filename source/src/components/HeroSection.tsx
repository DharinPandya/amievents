
import { Button } from '@/components/ui/button';
import { SocialRow } from '@/components/SocialButtons';
import { K, yearsCount } from '@/lib/site';
import { Sparkles, Calendar, Users, ArrowRight, Play } from 'lucide-react';

const HeroSection = () => {
  const handlePlanEvent = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleViewGallery = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden ">
      {/* Background with Traditional Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900 via-red-800 to-yellow-600"></div>
      
      {/* Hero Background Images */}
      <div className="absolute inset-0 opacity-30">
        <img 
          src="hero.jpg" 
          alt="Traditional Indian celebration" 
          className="w-full h-full object-cover "
          style={{ filter: 'blur(3px)' }}
        />
      </div>
      
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3Ccircle cx='0' cy='30' r='4'/%3E%3Ccircle cx='60' cy='30' r='4'/%3E%3Ccircle cx='30' cy='0' r='4'/%3E%3Ccircle cx='30' cy='60' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      ></div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 text-yellow-300 animate-bounce">
        <Sparkles className="w-8 h-8" />
      </div>
      <div className="absolute bottom-20 right-10 text-yellow-300 animate-pulse">
        🪷
      </div>
      <div className="absolute top-1/3 right-20 text-yellow-300 animate-bounce" style={{ animationDelay: '2s' }}>
        ✨
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Celebrating
            <span className="block text-yellow-300">Indian Traditions</span>
            <span className="block text-3xl md:text-4xl font-normal mt-2">with Elegance & Grace</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-yellow-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            From grand weddings to intimate family celebrations, we create unforgettable moments 
            that honor your heritage and exceed your dreams.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              onClick={handlePlanEvent}
              size="lg" 
              className="bg-white text-red-900 hover:bg-yellow-50 text-lg px-8 py-4 shadow-xl transition-all duration-300 hover:scale-105 group"
            >
              Plan Your Event
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              onClick={handleViewGallery}
              size="lg" 
              className="bg-white text-red-900 hover:bg-yellow-50 text-lg px-8 py-4 shadow-xl transition-all duration-300 hover:scale-105 group"
            >
              View Gallery
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Social buttons (middle of first page) */}
          <SocialRow className="justify-center mb-10 -mt-4" btn="w-14 h-14" />

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="flex justify-center items-center mb-2">
                <Calendar className="w-6 h-6 text-yellow-300 mr-2" />
                <span className="text-3xl font-bold text-white">{K.EVENTS_COUNT}</span>
              </div>
              <p className="text-yellow-100">Events Organized</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center items-center mb-2">
                <Users className="w-6 h-6 text-yellow-300 mr-2" />
                <span className="text-3xl font-bold text-white">{yearsCount()}</span>
              </div>
              <p className="text-yellow-100">Years Experience</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center items-center mb-2">
                <Sparkles className="w-6 h-6 text-yellow-300 mr-2" />
                <span className="text-3xl font-bold text-white">100%</span>
              </div>
              <p className="text-yellow-100">Happy Families</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0 ">
        <svg viewBox="0 0 1200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L50 105C100 90 200 60 300 45C400 30 500 30 600 37.5C700 45 800 60 900 67.5C1000 75 1100 75 1150 75L1200 75V120H1150C1100 120 1000 120 900 120C800 120 700 120 600 120C500 120 400 120 300 120C200 120 100 120 50 120H0Z" fill="rgba(255, 251, 235)"/>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
