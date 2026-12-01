import { useState, useEffect } from 'react';
import { ScrollView, StyleSheet,View } from 'react-native';
import { Card, Text, Button, TextInput, ActivityIndicator } from 'react-native-paper';
import  events from '../data/events.json'; //mock data for part1
import { COLORS, TYPOGRAPHY} from '../styles' // common styles

export default function EventsScreen({ navigation }) {
    const categories = ['All','Fitness','Social','Music','Community','Education','Arts & Crafts'];
    const [searchText, setSearchText] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const filteredEvents = events.filter(event =>
        event.title.toLowerCase().includes(searchText.toLowerCase())
        && (selectedCategory === 'All' || event.category === selectedCategory) );
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false); // ==='false'. on error TEST==='true' 
    useEffect(() => {const timer = setTimeout(() => {setLoading(false);}, 2000);
       return () => clearTimeout(timer); }, []);
    if (loading) {return (<ScrollView style={styles.container}>
          <ActivityIndicator animating={true} size="large" />
          <Text variant="headlineSmall">Loading Events...</Text></ScrollView>);}
    if (error) {return (<ScrollView style={styles.container}>
          <Text variant="headlineSmall">Unable to load events.</Text>
          <Text variant="headlineSmall" style={styles.message}>Please try again later.</Text>
          <Button mode="contained" onPress={() =>{
            setError(false);
          //  setLoading(true);
          //  setTimeout(() => {setLoading(false);}, 2000);
           }}> Retry</Button></ScrollView>);
   }
  return (
    <ScrollView style={styles.container}>
        <TextInput label="Search Events" mode="outlined" value={searchText}
            onChangeText={setSearchText} style={styles.searchBox} />
        <View style={styles.filterContainer}>
            {categories.map((category) => (
                <Button key={category} mode={selectedCategory 
                           === category ? 'contained' : 'outlined'}
                        compact={true} style={styles.filterButton}
                        onPress={() => setSelectedCategory(category)}>{category}
                </Button>
            ))}
        </View>
        <Text variant="headlineMedium" style={styles.heading}>
          {selectedCategory === 'All' ? 'All Events' : `${selectedCategory} Events`}
        </Text>
        {filteredEvents.map((event) => (
          <Card
              key={event.id}
              style={styles.card}>
              <Card.Content>
                  <Text variant="titleMedium">{event.title}</Text>
                  <Text>{event.date}</Text>
                  <Text>{event.startTime} - {event.endTime}</Text>
                  <Text>{event.location}</Text>
                  <Text>Category: {event.category}</Text>
                  <Text style={
                        event.spotsRemaining <= 2
                          ? styles.lowSpots
                          : styles.normalSpots
                      }>
                      Spots Left: {event.spotsRemaining}</Text>
                      {event.spotsRemaining <= 2 && (
                          <Text style={styles.warningText}>
                             ⚠ Only {event.spotsRemaining} spots remaining
                          </Text>
                        )}
              </Card.Content>
              <Card.Actions>
                  <Button  mode="contained" buttonColor={COLORS.primary}
                   onPress={() => navigation.navigate('Details',{ event })}>
                      Details </Button>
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
  filterContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  filterButton: {margin: 4,},
  searchBox: {marginBottom: 20,},
  container: {flex: 1,padding: 15,backgroundColor: COLORS.lightGrey,},
  heading: {...TYPOGRAPHY.h1, marginBottom: 15,},
  message: {...TYPOGRAPHY.h2, marginBottom: 30,},
  card: { backgroundColor: COLORS.white, marginBottom: 15,},
  normalSpots: {color: COLORS.charcoal,},
  lowSpots: {color: COLORS.warning, fontWeight: 'bold',},
  warningText: {color: COLORS.warning, fontWeight: 'bold', marginTop: 5,},
});