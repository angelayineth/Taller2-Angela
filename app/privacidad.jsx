import React from 'react';
import { View, ScrollView } from 'react-native';
import { Text, List, Divider, Surface } from 'react-native-paper';

const opcionesPrivacidad = [
  {
    subheader: 'Datos y permisos',
    items: [
      {
        title: 'Uso de datos',
        description: 'Administra cómo se usan tus datos para mejorar la experiencia.',
        icon: 'database',
      },
      {
        title: 'Permisos de la aplicación',
        description: 'Revisa y modifica los permisos que has concedido (cámara, ubicación, etc.).',
        icon: 'shield-lock-outline',
      },
      {
        title: 'Actividad y historial',
        description: 'Consulta o elimina tu historial de actividad dentro de la aplicación.',
        icon: 'history',
      },
    ],
  },
  {
    subheader: 'Condiciones y políticas',
    items: [
      {
        title: 'Política de privacidad',
        description: 'Lee nuestra política de privacidad completa.',
        icon: 'file-document-outline',
        onPress: () => console.log('Navegar a la política de privacidad'),
      },
      {
        title: 'Términos y condiciones',
        description: 'Lee los términos y condiciones del servicio.',
        icon: 'file-cog-outline',
        onPress: () => console.log('Navegar a los términos y condiciones'),
      },
    ],
  },
  {
    subheader: 'Control de rastreo y privacidad avanzada',
    items: [
      {
        title: 'Bloquear rastreo entre apps',
        description: 'Evita que otras apps sigan tu actividad.',
        icon: 'crosshairs-off',
      },
      {
        title: 'Solicitar no ser rastreado',
        description: 'Envía una señal a servicios para limitar el rastreo.',
        icon: 'shield-account',
      },
      {
        title: 'Reiniciar ID de publicidad',
        description: 'Borra y genera un nuevo identificador publicitario.',
        icon: 'refresh-circle',
        onPress: () => console.log('Reiniciar ID'),
      },
      {
        title: 'Ver datos recopilados',
        description: 'Consulta la información que hemos almacenado sobre ti.',
        icon: 'clipboard-text-outline',
        onPress: () => console.log('Ver datos recopilados'),
      },
    ],
  },
];

export default function AjustesPrivacidad() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ paddingHorizontal: 20, paddingTop: 10 }}>
        {opcionesPrivacidad.map((seccion, index) => (
          <View key={index} style={styles.sectionContainer}>
            <Text style={styles.subheader}>{seccion.subheader}</Text>
            <Surface style={styles.card}>
              {seccion.items.map((item, itemIndex) => (
                <View key={itemIndex}>
                  <List.Item
                    title={item.title}
                    description={item.description}
                    titleStyle={styles.itemTitle}
                    descriptionStyle={styles.itemDescription}
                    left={props => <List.Icon {...props} icon={item.icon} color="#3B82F6" />}
                    onPress={item.onPress}
                  />
                  {itemIndex < seccion.items.length - 1 && (
                    <Divider style={styles.divider} />
                  )}
                </View>
              ))}
            </Surface>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = {
  sectionContainer: {
    marginBottom: 25,
  },
  subheader: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1E40AF',
    marginBottom: 12,
  },
  card: {
    borderRadius: 12,
    backgroundColor: '#fff',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '500',
  },
  itemDescription: {
    fontSize: 12,
    color: '#6B7280',
  },
  divider: {
    backgroundColor: '#E5E7EB',
    marginLeft: 64,
  },
};
