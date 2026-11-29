import { ScrollView, StyleSheet } from 'react-native';
import { Card, Text, Button } from 'react-native-paper';
import { TextInput } from 'react-native-paper';
import  events from '../data/events.json'; //mock data for part1

export default function EventsScreen({ navigation }) {
  return (
    
    <ScrollView style={styles.container}>
        <TextInput label="Search Events" mode="outlined" style={{ marginBottom: 15 }}
/>
      <Text variant="headlineMedium" style={styles.heading}>All Events</Text>
      {events.map((event) => (
        <Card
            key={event.id}
            style={styles.card}>
            <Card.Content>
                <Text variant="titleMedium">{event.title}</Text>
                <Text>{event.date}</Text>
                <Text>{event.location}</Text>
            </Card.Content>
            <Card.Actions>
                <Button style={styles.Button} onPress={() => navigation.navigate('Details',{ event })}>
                    Details
                </Button>
            </Card.Actions>
        </Card>
        ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },

  heading: {
    marginBottom: 20,
  },

  card: {
    marginBottom: 15,
  },
});