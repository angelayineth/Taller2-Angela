import { View, FlatList } from 'react-native';
import { router, Stack } from 'expo-router';
import { List, TouchableRipple } from 'react-native-paper';

export default function App() {
  
  const menuItems = [
    { 
      title: "Autor", 
      icon: "account-circle",
      color: "#a88dff",
      router: "autor"
    },
    {
      title: "Inicio de sesión", 
      icon: "lock", 
      color: "#ed82b2", 
      router: "inicio-sesion" 
    },
    { 
      title: "Pantalla principal", 
      icon: "home", 
      color: "#7ca9f3", 
      router: "pantalla-principal" 
    },
    {
      title: "Lista de elementos", 
      icon: "format-list-bulleted", 
      color: "#f36e9c", 
      router: "lista-elementos" 
    },
    { 
      title: "Formulario de registro", 
      icon: "form-select", 
      color: "#a3a0a0", 
      router: "formulario-registro" 
    },
    { 
      title: "Configuración", 
      icon: "cog", 
      color: "#6e6d6d", 
      router: "configuracion"
    },
     { 
      title: "lista de usuarios", 
      icon: "account", 
      color: "#6e6d6d",
      router: "lista-usuario" 
    },
    { 
      title: "Lista de servicios", 
      icon: "clipboard-list", 
      color: "#7ca9f3", 
     router: "lista-servicios"
    },
  ];
   
  return (
    <>
      <Stack.Screen options={{
       title: 'Pantallas',
       headerShown: true,
       headerStyle: { backgroundColor: '#f9f8ff' },
      }} />
      <View style={{ flex: 1, backgroundColor: "#f9f8ff", padding: 20 ,}}>
      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.router}
        renderItem={({ item }) => (
          <TouchableRipple
            onPress={() => router.push(item.router)}
            rippleColor="rgba(0,0,0,0.08)"
            style={{ marginBottom: 10, borderRadius: 10 }}
          >
            <List.Item
              title={item.title}
              style={{ backgroundColor: "white", borderRadius: 10 }}
              left={(props) => <List.Icon {...props} icon={item.icon} color={item.color} />}
              right={(props) => <List.Icon {...props} icon="chevron-right" color="#A5AEBC" />}
            />
          </TouchableRipple>
        )}
      />
    </View>
    </>
  );
}
