import React, { useState, useRef } from 'react';
import { View, Image, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Button, Searchbar } from 'react-native-paper';
import {Stack } from 'expo-router';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import productos from "../assets/productos.json"; 

export default function Home() {
  const [value, setValue] = useState('inicio');
  const [dato, setDato] = useState(productos); 
  const [buscar, setBuscar] = useState('');
  const flatListRef = useRef(null);

  const handleSetValue = (val) => {
    setValue(val);
    if (val === 'inicio') {
      setBuscar('');
      setDato(productos);
    }
    flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
  };

  const MostrarTodo = (index) => {
    const newData = [...dato]; 
    newData[index].mostrarTodo = !newData[index].mostrarTodo;
    setDato(newData);
  };

  const onChangeSearch = (query) => {
    setBuscar(query);
    if (query.trim() === '') {
      setDato(productos);
    } else {
      const filtered = productos.filter(item => 
        item.titulo.toLowerCase().includes(query.toLowerCase())
      );
      setDato(filtered);
    }
  };

  return (
    <>
      <Stack.Screen options={{
        title: 'Home',
        headerShown: true,
        headerStyle: { backgroundColor: '#fff' },
      }} />
      <View style={{ flex: 1, backgroundColor: '#fff' }}>
        
        <View style={styles.header}>
          <Button
            mode={value === 'inicio' ? 'contained' : 'outlined'}
            onPress={() => handleSetValue('inicio')}
            style={styles.headerButton(value === 'inicio')}
            labelStyle={{ color: value === 'inicio' ? 'white' : '#3B82F6' }}
          >
            Inicio
          </Button>
          <Button
            mode={value === 'buscar' ? 'contained' : 'outlined'}
            onPress={() => handleSetValue('buscar')}
            style={styles.headerButton(value === 'buscar')}
            labelStyle={{ color: value === 'buscar' ? 'white' : '#3B82F6' }}
          >
            Buscar
          </Button>
        </View>

        {value === 'buscar' && (
          <Searchbar
            style={{ margin: 10 ,borderColor: '#5673a2ff',
              marginBottom: 16,
            backgroundColor: '#fff',
              borderRadius: 19,
              borderWidth: 1,
              elevation: 1, 
              
              paddingHorizontal: 10,
              borderRadius: 20,
              height:50,
              borderWidth: 1,
              elevation: 1, 
              
              paddingHorizontal: 10,}}
            placeholder="Buscar"
            onChangeText={onChangeSearch}
            value={buscar}
          />
        )}

      
        <FlatList
          ref={flatListRef}
          contentContainerStyle={{ padding: 20, paddingBottom: 80 }}
          data={dato}
          keyExtractor={(item) => item.id.toString()}
          ListHeaderComponent={
        
            (value === 'inicio' || (value === 'buscar' && buscar.trim() === '')) && (
              <Image
                source={require('../img/imagen2.png')}
                style={{ width: '100%', height: 250, marginBottom: 24 }}
                resizeMode="contain"
              />
            )
          }
          renderItem={({ item, index }) => (
            <View style={styles.card}>
              <Image
                source={{ uri: item.urlImagen }}
                style={styles.image}
              />
              <Text style={styles.title}>{item.titulo}</Text>
              <Text style={styles.description}>
                {item.mostrarTodo
                  ? item.descripcion
                  : item.descripcion.substring(0, 30) + '...'}
              </Text>
              <View style={styles.buttonContainer}>
                <TouchableOpacity onPress={() => MostrarTodo(index)}>
                  <Text style={styles.buttonLabel}>
                    {item.mostrarTodo ? 'Ver menos' : 'Ver más'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />

        <View style={styles.footer}>
          <Icon name="home-outline" size={28} color="#333" />
          <Icon name="magnify" size={28} color="#333" />
          <Icon name="bell-outline" size={28} color="#333" />
          <Icon name="account-outline" size={28} color="#333" />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  headerButton: (active) => ({
    flex: 1,
    marginHorizontal: 4,
    borderColor: '#3B82F6',
    backgroundColor: active ? '#3B82F6' : 'transparent',
  }),
  card: {
    backgroundColor: '#f5f5f5',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 150,
    borderRadius: 12,
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#555',
    marginBottom: 8,
  },
  buttonContainer: {
    alignItems: 'flex-end',
  },
  buttonLabel: {
    color: '#3B82F6',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
    width: '100%',
  },
});
