import * as React from "react";
import { VStack } from "@chakra-ui/react";
import { useColorModeValue } from "../components/color-mode";

/**
 * A full-height page section with a centered, max-width content column.
 */
const FullScreenSection = ({ children, backgroundColor, ...boxProps }) => {
  const defaultBg = useColorModeValue("gray.50", "gray.800");
  const textColor = useColorModeValue("gray.800", "whiteAlpha.900");
  return (
    <VStack
      as="section"
      width="100%"
      minHeight="100dvh"
      backgroundColor={backgroundColor || defaultBg}
      color={textColor}
      justifyContent="center"
      alignItems="center"
      {...boxProps}
    >
      <VStack maxWidth="1280px" width="100%">
        {children}
      </VStack>
    </VStack>
  );
};

export default FullScreenSection;
