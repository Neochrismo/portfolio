import React from "react";
import { Heading, VStack, Image, Text } from "@chakra-ui/react";
import FullScreenSection from "./FullScreenSection";
import { useColorModeValue } from "../components/color-mode";

const greeting = "Hello, I am Oluwaniyi!";
const bio1 = "A frontend developer";
const bio2 = "specialized in React";

const HeroSection = () => {
  const bgColor = useColorModeValue("blue.50", "#2A4365");

  return (
    <FullScreenSection backgroundColor={bgColor} pt={{ base: 16, md: 24 }}>
      <VStack w="100%" px={{ base: "6", md: "12" }}>
        <VStack gap="2" alignItems="center">
          <Image
            src="/myphoto.jpg"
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
};

export default HeroSection;
