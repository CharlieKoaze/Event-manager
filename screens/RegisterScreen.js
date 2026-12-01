import { useState } from 'react';
import { Alert, ScrollView, StyleSheet } from 'react-native';
import { Text, TextInput, Button, Card } from 'react-native-paper';
import { COLORS, TYPOGRAPHY} from '../styles' // common styles

export default function RegisterScreen({ route }) {
  const event = route?.params?.event;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  return (
    <ScrollView style={styles.container}>
      <Text variant="headlineMedium" style={styles.heading} >
        Event Registration
      </Text>
      <Text variant="titleMedium" style={{ marginBottom: 20 }} >
        Event: {event ? ` ${event.title}` : ' No Event Selected'}
      </Text>
      <Card style={styles.card}>
        <Card.Content>

          <TextInput
            label="Full Name"
            value={name}
            onChangeText={setName}
            mode="outlined"
            style={styles.input}
          />

          <TextInput
            label="Email Address"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            keyboardType="email-address"
            style={styles.input}
          />

          <TextInput
            label="Phone Number"
            value={phone}
            onChangeText={setPhone}
            mode="outlined"
            keyboardType="phone-pad"
            style={styles.input}
          />

          <Button
            mode="contained"
            buttonColor={COLORS.primary}
            onPress={() => Alert.alert( 'Registration Successful',
                                  'You are booked for this event.')}
          >
            Register
          </Button>

        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  backgroundColor: COLORS.lightGrey,
  },

  heading: {
    marginBottom: 20,
  },

  card: {
    padding: 10,
    backgroundColor: COLORS.white,
  },

  input: {
    marginBottom: 15,
  },

  button: {
    marginTop: 10,
  },
});