import React from 'react'
import Header from './component/SocialLinks'
import LandingSection from './component/LandingSection'
import ContactMeSection from './component/ContactMeSection';
import Footer from './component/Footer';
import Services from './component/KeyServices';
import HeroSection from './component/HeroSection';
import { Box } from '@chakra-ui/react';
import Alert from './component/Alert';
import AIChatWidget from './component/AIChatWidget';
import ProjectsSection from './component/ProjectsSection';

function App(){
  return (
      <Box>
        <Alert />
        <Header />
        <main>
          <HeroSection />
          <LandingSection />
          <ProjectsSection />
          <ContactMeSection />
          <Services />
        </main>
        <Footer />
        <AIChatWidget />
      </Box>
  );
}
export default App



