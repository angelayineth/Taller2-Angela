import React from 'react';
import { View, ScrollView } from 'react-native';
import { Text, Button, TextInput } from 'react-native-paper';
import { useRouter, useLocalSearchParams } from 'expo-router'; 
import usuarios from "../assets/usuarios.json"; 

export default function PerfilUsuario() {
  const router = useRouter();
  const { id } = useLocalSearchParams(); 

  const usuario = usuarios.find(user => user.id.toString() === id);

  if (!usuario) {
    return (
      <View style={styles.center}>
        <Text>Usuario no encontrado.</Text>
      </View>
    );
  }

  const cerrarSesion = () => {
    router.replace('/app'); 
  };

  return (
    <ScrollView style={{ backgroundColor: 'white' }}>
      <View style={styles.container}>
        
       
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarInitial}>
            {usuario.nombre?.charAt(0).toUpperCase()}
          </Text>
        </View>

        <Text variant="titleLarge" style={styles.name}>
          {usuario.nombre}
        </Text>

        
        <View style={styles.formContainer}>
          <TextInput
            label=""
            placeholder="Correo"
            value={usuario.email}
            disabled
            mode="flat"
            style={styles.input}
            left={<TextInput.Icon icon="email" />}
          />
          <TextInput
            label=""
            placeholder="Teléfono"
            value={usuario.telefono || ''}
            disabled
            mode="flat"
            style={styles.input}
            left={<TextInput.Icon icon="phone" />}
          />
          <TextInput
            label=""
            placeholder="Dirección"
            value={usuario.direccion || ''}
            disabled
            mode="flat"
            multiline
            style={styles.input}
            left={<TextInput.Icon icon="map-marker" />}
          />
        </View>

  
        <Button
          mode="text"
          onPress={cerrarSesion}
          style={styles.logoutButton}
          labelStyle={styles.logoutLabel}
        >
          Cerrar sesión
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = {
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    paddingTop: 40,
  },
  avatarCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#E0F2FE', 
    borderWidth: 3,
    borderColor: '#3B82F6',     
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowRadius: 4,
  },
  avatarInitial: {
    fontSize: 50,
    color: '#1E3A8A', 
    fontWeight: 'bold',
  },
  name: {
    fontWeight: 'bold',
    marginBottom: 30,
  },
  formContainer: {
    width: '100%',
    marginBottom: 30,
  },
  input: {
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
  },
  logoutButton: {
    borderRadius: 30,
    width: '100%',
  },
  logoutLabel: {
    color: '#3B82F6',
    fontSize: 18,
    fontWeight: 'bold',
  },
};
