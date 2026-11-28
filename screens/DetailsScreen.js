import { ScrollView, StyleSheet } from 'react-native';
import { Card, Text, Button } from 'react-native-paper';

export default function DetailsScreen({ navigation }) {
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

          <Text variant="titleLarge">
            Yoga Class
          </Text>

          <Text>
            Date: 10 Dec 2026
          </Text>

          <Text>
            Time: 10:00 AM
          </Text>

          <Text>
            Location: Community Hall
          </Text>

          <Text style={styles.description}>
            Beginner-friendly yoga session
            focused on fitness, relaxation
            and community participation.
          </Text>

        </Card.Content>

        <Card.Actions>
          <Button
            mode="contained"
            onPress={() =>
              navigation.navigate('Register')
            }
          >
            Register Now
          </Button>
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

  description: {
    marginTop: 15,
  },
});