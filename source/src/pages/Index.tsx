
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import ReviewsSection from '@/components/ReviewsSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import VideosSection from '@/components/VideosSection';
import FloatingContact from '@/components/FloatingContact';
import { SideSocial } from '@/components/SocialButtons';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesSection />
      <VideosSection />
      <ReviewsSection />
      <AboutSection />
      <ContactSection />
      <SideSocial />
      <FloatingContact />
    </div>
  );
};

export default Index;
