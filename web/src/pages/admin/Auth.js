import React, { useState } from 'react'
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Heading,
  VStack,
  useToast,
} from '@chakra-ui/react'

export function Auth() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const toast = useToast()

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aquí podrías hacer una validación o enviar a una API
    if (username === 'admin' && password === '1234') {
      toast({
        title: 'Inicio de sesión exitoso',
        status: 'success',
        duration: 3000,
        isClosable: true,
      })
    } else {
      toast({
        title: 'Credenciales incorrectas',
        status: 'error',
        duration: 3000,
        isClosable: true,
      })
    }
  }

  return (
    <Box
      bg="gray.50"
      minH="100vh"
      display="flex"
      justifyContent="center"
      alignItems="center"
    >
      <Box
        p={8}
        maxW="400px"
        borderWidth={1}
        borderRadius="lg"
        boxShadow="lg"
        bg="white"
      >
        <VStack spacing={4} as="form" onSubmit={handleSubmit}>
          <Heading size="lg" textAlign="center">
            Autenticación
          </Heading>

          <FormControl isRequired>
            <FormLabel>Nombre de usuario</FormLabel>
            <Input
              placeholder="Usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </FormControl>

          <FormControl isRequired>
            <FormLabel>Contraseña</FormLabel>
            <Input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </FormControl>

          <Button colorScheme="blue" type="submit" width="full">
            Enviar
          </Button>
        </VStack>
      </Box>
    </Box>
  )
}

