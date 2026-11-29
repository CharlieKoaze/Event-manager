import { ScrollView, StyleSheet } from 'react-native';
import { Card, Text, Button } from 'react-native-paper';
import { TextInput } from 'react-native-paper';
import  events from '../data/events.json'; //mock data for part1

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
        <Text variant="headlineMedium">
        Elevate Horizon Connect
      </Text>
      <TextInput label="Search Events" mode="outlined" style={{ marginBottom: 15 }}/>
      <Text variant="headlineMedium" style={styles.heading}>Today's Events</Text>
      {events.slice(0, 2).map((event) => (
        <Card
            key={event.id}
            style={styles.card}>
            <Card.Content>
                <Text variant="titleMedium">{event.title}</Text>
                <Text>{event.date}</Text>
                <Text>{event.location}</Text>
            </Card.Content>
            <Card.Actions>
                <Button mode="contained" buttonColor="#3CA6E5"
                        style={styles.button}> Details </Button>
            </Card.Actions>
        </Card>
        ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
    heading: {
    color: '#424754',
    marginBottom: 20,
  },

  button: {
    marginTop: 10,
  },
  container: {
    flex: 1,
    padding: 20,
  },

  sectionTitle: {
    marginTop: 20,
    marginBottom: 10,
  },

  card: {
    marginBottom: 15,
  },
});
