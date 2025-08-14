import React, { useState, useEffect } from 'react';
import { Calendar, Phone, Mail, MapPin, Star, Heart, Shield, Clock, Users, CheckCircle, Menu, X, Contact } from 'lucide-react';
import Navbar from '../../../common/layout/Navbar/navbar';
import HeroSection from './sections/Hero/HeroSection';
import MotivationSection from './sections/Motivational/MotivationSection';
import Services from './sections/Services/Services';
import About from './sections/About/About';
import Testmonials from './sections/Testimonials/Testmonials';
import Footes from '../../../common/layout/Footer/Footes';

const MentalHealthLanding = () => {

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);



  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}

      <HeroSection isVisible={isVisible} />
      {/* Motivational Section */}

      <MotivationSection />
      {/* Services Section */}
      <Services />

      {/* About Section */}
      <About />
      {/* Testimonials Section */}
      <Testmonials />

      {/* Contact Section */}
      <Contact />
      {/* Footer */}
      <Footes />
    </div>
  );
};

export default MentalHealthLanding;