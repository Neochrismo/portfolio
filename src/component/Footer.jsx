import React from "react";
import { Box, Flex, Text } from "@chakra-ui/react";

const Footer = () => {
  return (
    <Box as="footer" backgroundColor="#18181b">
      <Flex
        margin="0 auto"
        px={12}
        color="white"
        justifyContent="center"
        alignItems="center"
        maxWidth="1024px"
        height={16}
      >
        <Text>NeoChrisMo • © {new Date().getFullYear()}</Text>
      </Flex>
    </Box>
  );
};

export default Footer;
