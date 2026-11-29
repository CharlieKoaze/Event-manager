import { useState, useEffect } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Card, Text, Button, TextInput, ActivityIndicator } from 'react-native-paper';
import  events from '../data/events.json'; //mock data for part1

export default function EventsScreen({ navigation }) {
    const [searchText, setSearchText] = useState('');
    const filteredEvents = events.filter(event =>
        event.title.toLowerCase().includes(searchText.toLowerCase()));
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    useEffect(() => {const timer = setTimeout(() => {setLoading(false);}, 2000);
       return () => clearTimeout(timer); }, []);
    if (loading) {return (<ScrollView style={styles.container}>
          <ActivityIndicator animating={true} size="large" />
          <Text variant="headlineSmall">Loading Events...</Text></ScrollView>);}
    if (error) {return (<ScrollView style={styles.container}>
          <Text variant="headlineSmall">Unable to load events.</Text>
          <Text>Please try again later.</Text></ScrollView>);
          <Button mode="contained" onPress={() => 
            {setError(false);setLoading(true); }}
>
  Retry
</Button>
    }
  return (
    <ScrollView style={styles.container}>
        <TextInput label="Search Events" mode="outlined" value={searchText}
            onChangeText={setSearchText} style={styles.searchBox} />
      <Text variant="headlineMedium" style={styles.heading}>All Events</Text>
      {filteredEvents.map((event) => (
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
      {filteredEvents.length === 0 && (
        <Text>No events found.</Text>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  searchBox: {marginBottom: 20,},
  container: {flex: 1,padding: 15,},
  heading: {marginBottom: 20,},
  card: {marginBottom: 15,},
});