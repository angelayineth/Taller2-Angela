import { View, ScrollView } from 'react-native';
import { Text, Avatar, Surface } from 'react-native-paper';
import {  Stack } from 'expo-router';

export default function Autor() {
  return (
    <>
      <Stack.Screen options={{
       title: 'Autor',
       headerShown: true,
       headerStyle: { backgroundColor: '#fff' },
      }} />
     
      <ScrollView  style={{ backgroundColor:'#fff'}}>
        <View style={{ padding: 24, alignItems: 'center' }}>

          <Surface style={{ padding: 20, borderRadius: 20, elevation: 9,backgroundColor: '#ffffff', marginTop:10, 
              shadowColor: '#847ee6ff',shadowRadius: 7 }}>
            <View style={{ alignItems: 'center', marginBottom: 24 }}>
              <Avatar.Image
                size={193}
                source={require('../img/autora.jpeg')}
                style={{ marginBottom: 12 }}
              />
              <Text variant="headlineMedium" style={{ fontWeight: 'bold', textAlign: 'center' }}>
                Angela Yineth Romaña Córdoba
              </Text>
            </View>

            <View style={{ marginBottom: 12 }}>
              <Text style={{ fontWeight: 'bold', marginBottom: 4, marginTop:5 }}>Correo electrónico</Text>
              <Text style={{ fontSize: 14 }}>angelayinethroma@gmail.com</Text>
            </View>
            <View style={{ marginBottom: 12 }}>
              <Text style={{ fontWeight: 'bold', marginBottom: 4, marginTop:11 }}>Asignatura</Text>
              <Text style={{ fontSize: 14 }}>Desarrollo de Aplicaciones Movil</Text>
            </View>

            <View style={{ marginBottom: 12 }}>
              <Text style={{ fontWeight: 'bold', marginBottom: 4, marginTop:11 }}>Estudiante</Text>
              <Text style={{ fontSize: 14 }}>Ingeniera en Telecomunicaciones e Informática</Text>
            </View>

            <View>
              <Text style={{ fontWeight: 'bold', marginBottom: 4, marginTop:11 }}>Institución</Text>
              <Text style={{ fontSize: 14 }}>Universidad Tecnológica del Chocó - UTCH</Text>
            </View>
          </Surface>
        </View>
      </ScrollView>
    </>
  );
}
