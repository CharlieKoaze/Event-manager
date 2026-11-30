import { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Card, Text, Button } from 'react-native-paper';
import { TextInput } from 'react-native-paper';
import  events from '../data/events.json'; //mock data for part1

export default function HomeScreen({ navigation }) {
  const [searchText, setSearchText] = useState('');
  const filteredEvents = events
        .slice(0, 2).filter(event => event.title.toLowerCase()
        .includes(searchText.toLowerCase()));// for mockup displays only
  const today = new Date().toISOString().split('T')[0];
  const todaysEvents = events.filter(event => event.date === today);
  return (
    <ScrollView style={styles.container}>
        <Text variant="headlineMedium">
        Elevate Horizon Connect
      </Text>
      <TextInput label="Search Events" mode="outlined" value={searchText}
                onChangeText={setSearchText} style={{ marginBottom: 15 }} />
      <Text variant="headlineMedium" style={styles.heading}>Today's Events</Text>
       {todaysEvents.map((event) => (   // changed filteredEvents-->todaysEvents
        <Card
            key={event.id}
            style={styles.card}>
            <Card.Content>
                <Text variant="titleMedium">{event.title}</Text>
                <Text>{event.date}</Text>
                <Text>{event.location}</Text>
                <Text>{event.startTime} - {event.endTime}</Text>
                <Text>Spots Left: {event.spotsRemaining}</Text>
            </Card.Content>
            <Card.Actions>
                <Button mode="contained" buttonColor="#3CA6E5"
                    style={styles.button} compact={true} 
                    onPress={() => navigation.navigate('Events')}> View All Events </Button>
            </Card.Actions>
        </Card>
        ))}
      {todaysEvents.length === 0 && (<Text>No events found.</Text>) // filteredEvents-->todaysEvents
      }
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
    alignSelf: 'flex-start',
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
