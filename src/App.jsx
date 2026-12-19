import React from 'react';
import Header from './component/SocialLinks';
import LandingSection from './component/LandingSection';
import ContactMeSection from './component/ContactMeSection';
import Footer from './component/Footer';
import Services from './component/KeyServices';
import HeroSection from './component/HeroSection';
import Alert from './component/Alert';
import ProjectsSection from './component/ProjectsSection';
import { Box } from '@chakra-ui/react';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);
const simpleFadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

function App() {
  return (
    <Box>
      <Header />
      <main>
        <HeroSection />
        <MotionBox
          variants={simpleFadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <LandingSection />
        </MotionBox>
        <MotionBox
          variants={simpleFadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <ProjectsSection />
        </MotionBox>
        <MotionBox
          variants={simpleFadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <ContactMeSection />
        </MotionBox>
        <Services />
      </main>
      <Footer />
      <Alert />
    </Box>
  );
}

export default App;
