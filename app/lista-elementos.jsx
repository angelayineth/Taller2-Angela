import React, { useState, useEffect } from 'react';
import { View, ScrollView, Image, StyleSheet } from 'react-native';
import { Text, Button, TextInput } from 'react-native-paper';
import { useRouter,Stack } from 'expo-router';
import productos from '../assets/productos.json';

export default function ListaProductos() {
  const router = useRouter();
  const [textoBuscar, setTextoBuscar] = useState('');
  const [productosFiltrados, setProductosFiltrados] = useState(productos);

  useEffect(() => {
    const filtrados = productos.filter(item =>
      item.titulo.toLowerCase().includes(textoBuscar.toLowerCase())
    );
    setProductosFiltrados(filtrados);
  }, [textoBuscar]);

  return (
    <>
      <Stack.Screen options={{
        title: 'Lista de Elementos',
        headerShown: true,
        headerStyle: { backgroundColor: '#fff' },
      }} />
      <ScrollView style={styles.container}>
        <TextInput
          placeholder="Buscar productos"
          mode="outlined"
          value={textoBuscar}
          onChangeText={setTextoBuscar}
          style={styles.searchBar}
          left={<TextInput.Icon icon="magnify" />}
        />

        <View style={styles.divider} />

        {productosFiltrados.length === 0 ? (
          <Text style={styles.noResults}>No se encontraron productos.</Text>
        ) : (
          productosFiltrados.map((item) => (
            <View key={item.id} style={styles.card}>
              <Image source={{ uri: item.urlImagen }} style={styles.image} />
              <View style={styles.content}>
                <Text style={styles.title}>{item.titulo}</Text>
                <Text style={styles.description}>{item.descripcion}</Text>
                <Button
                  mode="contained"
                  style={styles.actionButton}
                  labelStyle={styles.buttonLabel}
                  onPress={() => router.push(`/detalle-elemento?id=${item.id}`)}
                >
                  Acción
                </Button>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 20,
  },
  searchBar: {
    marginBottom: 10,
    backgroundColor: '#F3F4F6',
    height: 47,
    borderRadius: 90,
    fontSize: 14,
  },
  divider: {
    height: 1,
    backgroundColor: '#ccc',
    marginBottom: 20,
    marginTop: 4,
  },
  noResults: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#555',
  },
  card: {
    flexDirection: 'row',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderColor: '#e0e0e0',
    paddingBottom: 15,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 11,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#111',
    marginBottom: 1,
  },
  description: {
    fontSize: 13,
    color: '#555',
    marginTop: 4,
    marginBottom: 10,
  },
  actionButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 9,
    alignSelf: 'flex-end',
    paddingHorizontal: 3,
    paddingVertical: 1,
    
  },
  buttonLabel: {
    fontSize: 13,
    color: 'white',
  },
});


