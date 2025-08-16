import { View, Image } from 'react-native'; 
import { ScrollView, StyleSheet } from 'react-native';
import { Text, Button, Surface } from 'react-native-paper'; 
import { useLocalSearchParams } from "expo-router";
import productos from "../assets/productos.json";

export default function DetalleElemento() {
  const { id } = useLocalSearchParams();
  const elemento = productos.find((el) => el.id.toString() === id);

  if (!elemento) {
    return (
      <View style={styles.center}>
        <Text>Elemento no encontrado</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: '#f5f5f5' }}>
      <View style={styles.outerContainer}>
        <Surface style={styles.container}>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: elemento.urlImagen }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>

          <Text variant="headlineMedium" style={styles.title}>
            {elemento.titulo}
          </Text>

          <View style={styles.descriptionContainer}>
            <Text style={styles.description}>{elemento.descripcion}</Text>
            <Text style={styles.price}>$35,990{elemento.precio}</Text>
          </View>

          <Button
            mode="contained"
            style={styles.button}
            labelStyle={styles.buttonLabel}
          >
            Acción
          </Button>
        </Surface>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  outerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    paddingHorizontal: 15,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    borderRadius: 16,
    backgroundColor: 'white',
    width: '100%',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  imageContainer: {
    width: 290,              
    height: 290,
    borderRadius: 12,        
    overflow: 'hidden',      
    marginTop: 30,
    marginBottom: 26,
    backgroundColor: '#eee', 
    elevation: 5,          
    shadowColor: '#000',     
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  price: {
    marginTop: 12,
    fontWeight: "bold",
    fontSize: 22,
    color: "#3B82F6", 
  },
  title: {
    fontWeight: "bold",
    marginBottom: 0,
    textAlign: "left",
    alignSelf: "flex-start",
  },
  descriptionContainer: {
    alignSelf: "flex-start",
    marginBottom: 24,
  },
  description: {
    color: "#222",
    textAlign: "left",
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#3B82F6",
    borderRadius: 24,
    width: "100%",
  },
  buttonLabel: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
