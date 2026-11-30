import { ScrollView, StyleSheet } from 'react-native';
import { Card, Text, Button } from 'react-native-paper';

export default function DetailsScreen({  route,navigation }) {
  const event = route?.params?.event;
  if (!event) {
    return (
      <ScrollView style={styles.container}>
        <Text>No event selected.</Text>
      </ScrollView>
    );
  }
  return (
    <ScrollView style={styles.container}>
      <Text
        variant="headlineMedium"
        style={styles.heading}
      >
        Event Details
      </Text>

      <Card>
        <Card.Content>
          <Text variant="titleLarge">{event.title}</Text>
          <Text>Date: {event.date}</Text>
          <Text>Time: {event.time}</Text>
          <Text>Location:{event.location}</Text>
          <Text style={styles.description}>{event.description}</Text>
          <Text>Category: {event.category}</Text>
          <Text>Capacity: {event.capacity}</Text>
          <Text>Remaining Spots: {event.spotsRemaining}</Text>
          <Text>Status:{event.isCancelled ? ' Cancelled' : ' Available'}</Text>
        </Card.Content>

        <Card.Actions>
          <Button
            mode="contained"
            onPress={() => navigation.getParent()?.navigate('Register',{event})}>
            Register Now
          </Button>
        </Card.Actions>

      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, padding: 15,},
  heading: {marginBottom: 20,},
  description: {marginTop: 15,},
});