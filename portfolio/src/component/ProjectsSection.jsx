import React from "react";
import {
  Box,
  Heading,
  Image,
  Link,
  List,
  SimpleGrid,
  Text,
  VStack,
  Wrap,
  Badge,
} from "@chakra-ui/react";
import { LuArrowUpRight, LuCheck } from "react-icons/lu";
import FullScreenSection from "./FullScreenSection";
import { useColorModeValue } from "../components/color-mode";

/**
 * To add another project, add an object to this list and put a
 * 16:9 screenshot (about 960x540) in public/projects/.
 */
const projects = [
  {
    title: "ABAROVIA",
    url: "https://abarovia.com",
    image: "/projects/abarovia.jpg",
    tags: ["Marketplace", "Agriculture", "E-commerce"],
    summary:
      "An online marketplace that connects agricultural producers with buyers.",
    description:
      "Shoppers can browse food crops, cash crops, and animal, aquatic and forestry products, compare offers from different sellers and message producers directly.",
    highlights: [
      "Product catalogue organised by category, with search and filters",
      "Seller offers, wishlist, cart and order tracking",
      "Messaging between buyers and sellers",
      "Sign-up flows for sellers and delivery partners",
    ],
  },
  {
    title: "Efluxos",
    url: "https://efluxos.com",
    image: "/projects/efluxos.jpg",
    tags: ["SaaS", "Education", "Web platform"],
    summary: "Your school, online: a public website and an admin workspace for schools.",
    description:
      "Schools get a website for admissions, news and photo galleries, while staff manage everything else from one workspace, and families get a portal of their own.",
    highlights: [
      "School website with admissions info, news, galleries and forms",
      "Admissions, enrolment, class register and results",
      "Portal for students and parents",
      "Application, email verification and approval before activation",
    ],
  },
];

const ProjectCard = ({ project }) => {
  const cardBg = useColorModeValue("white", "rgba(26, 32, 48, 1)");
  const borderColor = useColorModeValue("gray.200", "whiteAlpha.200");
  const mutedText = useColorModeValue("gray.600", "whiteAlpha.700");
  const accent = useColorModeValue("teal.600", "teal.300");
  const domain = project.url.replace(/^https?:\/\//, "");

  return (
    <Box
      as="article"
      bg={cardBg}
      borderWidth="1px"
      borderColor={borderColor}
      borderRadius="xl"
      overflow="hidden"
      display="flex"
      flexDirection="column"
      boxShadow="sm"
      transition="transform 0.2s ease, box-shadow 0.2s ease"
      _hover={{ transform: "translateY(-4px)", boxShadow: "lg" }}
    >
      <Link
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} (${domain}) in a new tab`}
        display="block"
        borderBottomWidth="1px"
        borderColor={borderColor}
      >
        <Image
          src={project.image}
          alt={`Screenshot of the ${project.title} home page`}
          width="960"
          height="540"
          loading="lazy"
          w="100%"
          h="auto"
          aspectRatio={16 / 9}
          objectFit="cover"
          objectPosition="top"
        />
      </Link>

      <VStack align="stretch" gap={4} p={{ base: 5, md: 6 }} flex="1">
        <Box>
          <Heading as="h3" size="xl">
            {project.title}
          </Heading>
          <Text color={accent} fontSize="sm" fontWeight="medium">
            {domain}
          </Text>
        </Box>

        <Wrap gap={2}>
          {project.tags.map((tag) => (
            <Badge key={tag} colorPalette="teal" variant="subtle" size="md">
              {tag}
            </Badge>
          ))}
        </Wrap>

        <Text fontWeight="semibold">{project.summary}</Text>
        <Text color={mutedText}>{project.description}</Text>

        <List.Root gap={2} variant="plain" color={mutedText} fontSize="sm">
          {project.highlights.map((item) => (
            <List.Item key={item} alignItems="flex-start">
              <List.Indicator asChild color={accent} mt="1">
                <LuCheck />
              </List.Indicator>
              {item}
            </List.Item>
          ))}
        </List.Root>

        <Link
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          mt="auto"
          pt={2}
          color={accent}
          fontWeight="semibold"
          display="inline-flex"
          alignItems="center"
          gap={1}
          _hover={{ textDecoration: "underline" }}
        >
          Visit {domain} <LuArrowUpRight />
        </Link>
      </VStack>
    </Box>
  );
};

const ProjectsSection = () => {
  const bgColor = useColorModeValue("gray.50", "rgba(23, 28, 43, 1)");
  const mutedText = useColorModeValue("gray.600", "whiteAlpha.700");

  return (
    <FullScreenSection backgroundColor={bgColor} minHeight="auto" px={0} py={0}>
      <VStack
        w="100%"
        gap={{ base: 8, md: 10 }}
        px={{ base: 4, md: 12 }}
        py={{ base: 14, md: 20 }}
      >
        <VStack gap={2} textAlign="center">
          <Heading as="h2" id="projects-section" size={{ base: "2xl", md: "3xl" }}>
            Projects
          </Heading>
          <Text color={mutedText} maxW="640px" textStyle={{ base: "md", md: "lg" }}>
            Live products I have built, from idea to launch.
          </Text>
        </VStack>

        <SimpleGrid columns={{ base: 1, lg: 2 }} gap={{ base: 6, md: 8 }} w="100%">
          {projects.map((project) => (
            <ProjectCard key={project.url} project={project} />
          ))}
        </SimpleGrid>
      </VStack>
    </FullScreenSection>
  );
};

export default ProjectsSection;
