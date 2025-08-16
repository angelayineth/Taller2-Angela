import React, { useState } from 'react';
import { View } from 'react-native';
import { ScrollView } from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';
import { Alert } from 'react-native';
import {  Stack } from 'expo-router';
import usuarios  from "../assets/usuarios.json"; 

export default function InicioSesion() {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mostrarContrasena, setMostrarContrasena] = useState(false)

 const buscarUsuario = () => {

    if (!correo || correo.trim() === '') {
      Alert.alert("Campo requerido", "Por favor ingresa tu correo electrónico");
      return;
    }

    if (!contrasena || contrasena.trim() === '') {
      Alert.alert("Campo requerido", "Por favor ingresa tu contraseña");
      return;
    }

    const usuarioEncontrado = usuarios.find(
      (u) => u.email.toLowerCase() === correo.toLowerCase() && u.clave === contrasena
    );

    if (usuarioEncontrado) {
      Alert.alert(
        "Usuario encontrado",
        `Bienvenid@ ${usuarioEncontrado.nombre }`
      );
    } else {
      Alert.alert("No encontrado", "No existe un usuario con este correo y contraseña.");
    }
  };

  return (
     <>
        <Stack.Screen options={{
          title: 'Inicio de Sesión',
          headerShown: true,
          headerStyle: { backgroundColor: '#fff' },
        }} />
        <ScrollView style={{ backgroundColor: '#fff' }}>
          <View style={{ flex: 1, justifyContent: 'center', padding: 20,marginTop:30 }}>
            <Text variant="headlineLarge" style={{ fontWeight: 'bold', marginBottom: 30, textAlign: 'center' }}>INICIAR SESIÓN</Text>

            <TextInput
              label="Correo electrónico"
              value={correo}
              onChangeText={setCorreo}
              left={<TextInput.Icon icon="email" color='#3B82F6'/>}
              style={{ marginBottom: 15, backgroundColor: 'white'}}
              autoCapitalize="none"
              mode='outlined'
              theme={{ roundness: 20 }}
            />
            
            <TextInput
              label="Contraseña"
              value={contrasena}
              onChangeText={setContrasena}
              secureTextEntry={!mostrarContrasena}
              theme={{ roundness: 20 }}
              left={<TextInput.Icon icon="lock" color="#3B82F6" />}
              style={{ marginBottom: 15, backgroundColor: 'white'}}
              mode="outlined"
              right={
                contrasena.length > 0 && (
                  <TextInput.Icon
                    icon={mostrarContrasena ? "eye-off" : "eye"} 
                    onPress={() => setMostrarContrasena(!mostrarContrasena)} 
                  />
                )
              }
            />
            <Text style={{ color: '#a18cf0', textAlign: 'right', marginBottom: 20, marginTop: 5, fontSize: 13 }}>
              ¿Olvidaste tu contraseña?
            </Text>

            <Button mode="contained" style={{ backgroundColor: '#3B82F6', borderRadius: 30, marginBottom: 20, paddingVertical: 5 }} labelStyle={{ fontWeight: 'bold', fontSize: 18 }} onPress={buscarUsuario}>
              INICIAR SESIÓN
            </Button>

            <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 10 }}>
            <View style={{ flex: 1, height: 1, backgroundColor: '#bbb' }} />
            <Text style={{ marginHorizontal: 8, color: '#bbb', fontWeight:'bold' }}>O</Text>
            <View style={{ flex: 1, height: 1, backgroundColor: '#bbb' }} />
            </View>

            <Button
              icon="google"
              mode="outlined"
              textColor="black"
              style={{
                marginBottom: 15,
                backgroundColor: '#fff',
                borderRadius: 18,
                paddingVertical: 4,
                borderColor: '#ccc',
              }}
              labelStyle={{ letterSpacing: 1, fontSize: 16 }}
              
            >
              Iniciar sesión con Google
            </Button>

            <Button
              icon="apple"
              mode="outlined"
              textColor="black"
              style={{
                marginBottom: 10,
                backgroundColor: '#fff',
                borderColor: '#ccc',
                borderRadius: 18,
                paddingVertical: 4,
              }}

              labelStyle={{ letterSpacing: 1, fontSize: 16, }}
            >
              Iniciar sesión con Apple
            </Button>
          </View>
        </ScrollView>
     </>
  );
}