import React, { useState } from 'react';
import { View } from 'react-native';
import { ScrollView } from 'react-native';
import { Text, List, Switch, Button } from 'react-native-paper';
import { router } from 'expo-router';
import { useColorScheme } from 'react-native';

export default function Configuracion() {
  const [notificaciones, setNotificaciones] = useState(true);
  const colorScheme = useColorScheme();
  
  const opcionesDeAjuste = [
    {
      id: 1,
      title: "Cuenta",
      route: "",
      icon: "chevron-right",
      type: "navigation"
    },
    {
      id: 2,
      title: "Notificaciones",
      state: notificaciones,
      onToggle: setNotificaciones,
      type: "switch"
    },
    {
      id: 4,
      title: "Privacidad",
      route: "/privacidad",
      icon: "chevron-right",
      type: "navigation"
    },
    {
      id: 5,
      title: "Seguridad",
      route: "",
      icon: "chevron-right",
      type: "navigation"
    },
    {
      id: 6,
      title: "Ayuda",
      route: "",
      icon: "chevron-right",
      type: "navigation"
    }
  ];
 

 return (
    <ScrollView style={{ backgroundColor: 'white' }}>
      <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
        <Text variant="headlineLarge" style={{ marginBottom: 37, fontWeight: 'bold', marginTop: 15 }}>
          Ajustes
        </Text>

        {opcionesDeAjuste.map((opcion) => (
          <List.Item
            key={opcion.id}
            style={{
              backgroundColor: 'white',
              borderRadius: 10,
              marginBottom: 15,
              borderWidth: 1,
              borderColor: '#e0e0e0'
            }}
            title={opcion.title}
          
            right={() => {
              if (opcion.type === "navigation") {
                return <List.Icon icon={opcion.icon} />;
              } else if (opcion.type === "switch") {
                return <Switch value={opcion.state} onValueChange={opcion.onToggle} color="#3B82F6" />;
              }
            }}
            
            onPress={opcion.type === "navigation" ? () => router.push(opcion.route) : null}
          />
        ))}

        <Button mode="text" style={{ marginTop: 30 }} labelStyle={{ color: '#3B82F6', fontSize: 19 }}>
          Cerrar sesión
        </Button>
      </View>
    </ScrollView>
  );
}
