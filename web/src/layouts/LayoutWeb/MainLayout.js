import React from 'react';
import {
    ChakraProvider, 
    Box,
  Flex,
  HStack,
  IconButton,
  Image,
  Link,
  Spacer,
  useColorModeValue,
} from "@chakra-ui/react";
import { FaUserCircle } from "react-icons/fa";

export function MainLayout(props) {
    const {children} = props;

    return (
        <ChakraProvider>
         <Box
      bg={useColorModeValue("gray.100", "gray.900")}
      px={4}
      boxShadow="sm"
    >
      <Flex h={16} alignItems="center">
        {/* Lado izquierdo: Logo y enlaces */}
        <HStack spacing={8} alignItems="center">
          {/* Logo */}
          <Image
            src="https://via.placeholder.com/40" // Cambia por tu logo
            alt="Logo"
            boxSize="40px"
            borderRadius="full"
          />

          {/* Enlaces */}
          <HStack as="nav" spacing={6}>
            <Link href="/contacto" fontWeight="bold">
              Contactos
            </Link>
            <Link href="#historia" fontWeight="bold">
              Historia
            </Link>
            <Link href="#servicios" fontWeight="bold">
              Servicios
            </Link>
          </HStack>
        </HStack>

        <Spacer />

        {/* Lado derecho: Icono de iniciar sesión */}
        <IconButton
          href="/admin/"
          icon={<FaUserCircle />}
          aria-label="Iniciar sesión"
          variant="ghost"
          fontSize="24px"
        />
      </Flex>
    </Box>

    {children}
    </ChakraProvider>
    );
}
