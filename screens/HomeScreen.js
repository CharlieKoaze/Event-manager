import { useState } from 'react';
import { ScrollView, StyleSheet, Image } from 'react-native';
import { Card, Text, Button } from 'react-native-paper';
import { TextInput } from 'react-native-paper';
import  events from '../data/events.json'; //event data provided
import { COLORS, TYPOGRAPHY} from '../styles' // common styles

export default function HomeScreen({ navigation }) {
  const [searchText, setSearchText] = useState('');
  const filteredEvents = events
        .slice(0, 2).filter(event => event.title.toLowerCase()
        .includes(searchText.toLowerCase()));// for mockup displays only
  const today = new Date().toISOString().split('T')[0];
  const todaysEvents = events.filter(event => event.date === today);
  return (
    <ScrollView style={styles.container}>
      <Image source={require('../assets/Logo.jpg')} style={styles.logo} />
      <Text variant="headlineMedium">
        Elevate Horizon Connect
      </Text>
      <Text variant="bodyMedium" style={styles.subtitle}
>
  Community Activities and Event Management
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
                <Button mode="contained" buttonColor={COLORS.primary}
                    style={styles.button} compact={true} 
                    onPress={() => navigation.navigate('Events')}> View Event </Button>
            </Card.Actions>
        </Card>
        ))}
      {todaysEvents.length === 0 && (<Text>No events found.</Text>) // filteredEvents-->todaysEvents
      }
    </ScrollView>
  );
}

const styles = StyleSheet.create({
    logo: {
    width: 200,
    height: 70,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 20,
  },
    heading: {
    ...TYPOGRAPHY.h1,
    marginBottom: 20,
  },
    subtitle: {
      textAlign: 'center',
      marginBottom: 20,
      color: COLORS.charcoal,
},
  button: {
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: COLORS.lightGrey,
  },

  sectionTitle: {
    marginTop: 20,
    marginBottom: 10,
  },

  card: {
    backgroundColor: COLORS.white,
    marginBottom: 15,
  },
});
