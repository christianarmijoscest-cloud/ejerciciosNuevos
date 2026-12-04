import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi agenda</Text>
      <Text>Christian Armijos</Text>
      <Button title="Clases"
        onPress={() => Alert.alert('Clases', 'Aquí estarán tus clases')} />
      <Button title="Actividades"
        onPress={() => Alert.alert('Actividades', 'Aquí estarán tus actividades')} />
      <Button title="Recordatorios"
        onPress={() => Alert.alert('Recordatorios', 'Aquí estará tus recordatorios')} />
    </View>
  );
}