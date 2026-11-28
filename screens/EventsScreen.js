import { ScrollView, StyleSheet } from 'react-native';
import { Card, Text, Button } from 'react-native-paper';

export default function EventsScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <Text
        variant="headlineMedium"
        style={styles.heading}
      >
        All Events
      </Text>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium">
            Yoga Class
          </Text>
          <Text>10 Dec 2026</Text>
          <Text>Community Hall</Text>
        </Card.Content>

        <Card.Actions>
          <Button onPress={() => navigation.navigate('Details')}>
          Details</Button>
        </Card.Actions>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium">
            Walking Club
          </Text>
          <Text>12 Dec 2026</Text>
          <Text>City Park</Text>
        </Card.Content>

        <Card.Actions>
          <Button onPress={() => navigation.navigate('Details')}>
          Details</Button>
        </Card.Actions>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium">
            Trivia Night
          </Text>
          <Text>15 Dec 2026</Text>
          <Text>Library Hall</Text>
        </Card.Content>

        <Card.Actions>
          <Button onPress={() => navigation.navigate('Details')}>
          Details</Button>
        </Card.Actions>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium">
            Movie Screening
          </Text>
          <Text>18 Dec 2026</Text>
          <Text>Community Centre</Text>
        </Card.Content>

        <Card.Actions>
         <Button onPress={() => navigation.navigate('Details')}>
          Details</Button>
        </Card.Actions>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium">
            Live Music Event
          </Text>
          <Text>20 Dec 2026</Text>
          <Text>Town Square</Text>
        </Card.Content>

        <Card.Actions>
          <Button onPress={() => navigation.navigate('Details')}>
          Details</Button>
        </Card.Actions>
      </Card>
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