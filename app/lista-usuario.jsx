import React, { useState } from 'react';
import { View, FlatList, Text } from 'react-native';
import { List, Searchbar } from 'react-native-paper';
import { useRouter,Stack  } from 'expo-router';
import usuarios from "../assets/usuarios.json"; 

export default function ListaUsuarios() {
  const [filtro, setFiltro] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const router = useRouter();

  const usuariosFiltrados = usuarios.filter(usuario =>
    usuario.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
    usuario.email.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <>
     <Stack.Screen options={{
        title: 'Lista de Usuarios',
        headerShown: true,
        headerStyle: { backgroundColor: '#fff' },
      }} />
      <View style={{ flex: 1, padding: 20, backgroundColor: '#fff' }}>
        <Searchbar 
          style={[
            styles.searchbar, 
            isFocused && { borderColor: '#3B82F6' } 
          ]}
          placeholder="Buscar usuario" 
          value={filtro}
          onChangeText={setFiltro}
          onFocus={() => setIsFocused(true)}  
          onBlur={() => setIsFocused(false)}  
        />

        {usuariosFiltrados.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No se encontraron usuarios.</Text>
          </View>
        ) : (
          <FlatList
            data={usuariosFiltrados}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <List.Item
                title={item.nombre}
                description={item.email}
                left={() => (
                  <View style={styles.avatarCircle}>
                    <Text style={styles.avatarInitial}>
                      {item.nombre?.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                )}
                onPress={() =>
                  router.push({
                    pathname: "/perfil-usuario",
                    params: { id: item.id.toString() },
                  })
                }
                style={styles.listItem}
              />
            )}
          />
        )}
      </View>
    </>
  );
}

const styles = {
  searchbar: {
    marginBottom: 16,
    borderColor: '#E0E0E0', 
    backgroundColor: '#fff',
    borderRadius: 19,
    borderWidth: 2,
    elevation: 1,
    paddingHorizontal: 10,
  },
  avatarCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E0F2FE', 
    borderWidth: 2,
    borderColor: '#3B82F6', 
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarInitial: {
    fontSize: 20,
    color: '#1E3A8A', 
    fontWeight: 'bold',
  },
  listItem: {
    backgroundColor: '#f5f5f5',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
  },
};
