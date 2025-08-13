import React from 'react';
import {
  ChakraProvider,
  Box,
  Flex,
  Button,
  Avatar,
  Text,
  Heading,
  IconButton,
  VStack,
  HStack,
  Spacer,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Input,
  useColorModeValue,
} from "@chakra-ui/react";

import { HamburgerIcon, CheckIcon } from "@chakra-ui/icons";
import { FaUserCircle } from "react-icons/fa";

const candidates = [
  {
    name: "Steven Rivera",
    rating: 4.2,
    title: "ASESOR COMERCIAL en QUALA S.A",
    experience: "3 años y 1 mes",
    location: "Machala, El Oro",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Steven Rivera",
    rating: 3.8,
    title: "INGENIERO MECÁNICO en CHEVROLET",
    experience: "2 años y 9 mes",
    location: "Machala, El Oro",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Steven Rivera",
    rating: 3.5,
    title: "ASESOR COMERCIAL en QUALA S.A",
    experience: "3 años y 1 mes",
    location: "Machala, El Oro",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Steven Rivera",
    rating: 3.2,
    title: "ASESOR COMERCIAL en QUALA S.A",
    experience: "3 años y 1 mes",
    location: "Machala, El Oro",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
];

export function Contacto() {
    return (
 <ChakraProvider>
      <Box minH="100vh" bg="gray.100">
        {/* Header */}
        <Flex bg="blue.600" color="white" p={4} align="center">
          <IconButton icon={<HamburgerIcon />} variant="ghost" colorScheme="whiteAlpha" aria-label="menu" />
          <Text fontWeight="bold" ml={4} flex={1}>
            CN Tecnology - XXXXXXXXXXXX
          </Text>
          <FaUserCircle size={28} />
        </Flex>

        {/* Tabs Navigation */}
        <Tabs variant="unstyled" align="center" mt={4}>
          <TabList>
            <Tab _selected={{ color: "white", bg: "blue.500" }}>Datos de empresa</Tab>
            <Tab _selected={{ color: "white", bg: "blue.500" }}>
              Verificación <CheckIcon ml={2} />
            </Tab>
            <Tab _selected={{ color: "white", bg: "blue.500" }}>Publicar Ofertas</Tab>
          </TabList>

          <TabPanels>
            <TabPanel>Contenido de empresa</TabPanel>
            <TabPanel>
              {/* Panel Verificación */}
              <Flex p={6} justify="center">
                <Box bg="white" p={4} borderRadius="md" w="90%" boxShadow="md">
                  <Flex>
                    <Box w="250px" bg="gray.50" p={4} borderRadius="md" mr={4}>
                      <Input placeholder="🔍 Buscar" mb={2} />
                      <Box h="200px" border="1px dashed gray" borderRadius="md"></Box>
                    </Box>
                    <Box flex={1}>
                      <VStack spacing={4}>
                        {candidates.map((c, i) => (
                          <Flex
                            key={i}
                            borderWidth="1px"
                            borderRadius="lg"
                            p={4}
                            align="center"
                            justify="space-between"
                            w="100%"
                          >
                            <Box>
                              <Text fontWeight="bold">{c.name} ⭐ {c.rating}</Text>
                              <Text color="blue.500" fontWeight="semibold">{c.title}</Text>
                              <Text>Experiencia: {c.experience}</Text>
                              <Text>{c.location}</Text>
                            </Box>
                            <Avatar src={c.image} size="md" />
                          </Flex>
                        ))}
                      </VStack>

                      {/* Pagination */}
                      <HStack justify="center" mt={6} spacing={2}>
                        {[1, 2, 3, 4].map((page) => (
                          <Button
                            key={page}
                            size="sm"
                            colorScheme={page === 1 ? "blue" : "gray"}
                          >
                            {page}
                          </Button>
                        ))}
                      </HStack>
                    </Box>
                  </Flex>
                </Box>
              </Flex>
            </TabPanel>
            <TabPanel>Contenido de publicación</TabPanel>
          </TabPanels>
        </Tabs>
      </Box>
    </ChakraProvider>
    );
}
