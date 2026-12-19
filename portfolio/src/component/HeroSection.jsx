import React from "react";
import { Heading, VStack, Image, Text } from "@chakra-ui/react";
import FullScreenSection from "./FullScreenSection";

const greeting = "Hello, I am Oluwaniyi!";
const bio1 = "A full-stack developer";
const bio2 = "specialized in React and Node.js";

const HeroSection = () => {

  return (
<FullScreenSection pt={{ base: 20, md: 28 }}>
   <VStack w= "100%" px={{ base: "6", md: "12"}}>
     <VStack gap="2" alignItems="center">
      <Image
        src="/myphoto.JPG"
        alt="Oluwaniyi Adeloye"
        width="150px"
        height="150px"
        borderRadius="full"
        objectFit="cover"
        fetchPriority="high"
      />
       <Text fontSize="lg" fontWeight="semibold" textAlign="center">
         {greeting}
       </Text>
     </VStack>
     <Heading as="h1" size={{ base: "2xl", md: "3xl" }} textAlign="center" lineHeight="1.3">
       {bio1}
       <br />
       {bio2}
     </Heading>
   </VStack>
 </FullScreenSection>
  );
}

export default HeroSection;