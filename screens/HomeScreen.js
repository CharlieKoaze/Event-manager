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
  return (  //Delete subtitle area under logo:
            //<Text variant="bodyMedium" style={styles.subtitle}>Join Community Event</Text>
    <ScrollView style={styles.container}>
      <Image source={require('../assets/Logo.jpg')} style={styles.logo} />
      
      <Text style={styles.companyTitle}>
        Elevate Horizon Connect </Text>
     
      <Button mode="contained" buttonColor={COLORS.primary}
              onPress={() => navigation.navigate('Events', {
              screen: 'EventsList', })}>
              View All Events </Button>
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
                    onPress={() => navigation.navigate('Events', {
                      screen: 'Details', params: { event } })}> View Details </Button>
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
    width: 120,
  height: 40,
  resizeMode: 'contain',
  },
  subtitle: {
  ...TYPOGRAPHY.h2,
  textAlign: 'Right',
    marginLeft: 10,
  }, 
  companyTitle: {
    //fontSize: 26,
    //fontWeight: 'bold',
    //color: COLORS.charcoal,
    ...TYPOGRAPHY.h2,
    marginBottom: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
   heading: {
    ...TYPOGRAPHY.h1, //... = Spread Operator (extract TYPOGRAPHY.h1)
    marginTop: 20,
    marginBottom: 20,
  },
  subtitle: {
  ...TYPOGRAPHY.body,
  textAlign: 'Right',
    marginLeft: 10,
  }, 
  companyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.charcoal,
    marginBottom: 20,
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
