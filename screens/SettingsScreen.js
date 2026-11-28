import { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import {
  Card,
  RadioButton,
  Switch,
  Text,
  Button,
} from 'react-native-paper';

export default function SettingsScreen() {
  const [textSize, setTextSize] = useState('medium');
  const [darkMode, setDarkMode] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);

  return (
    <ScrollView style={styles.container}>
      <Text
        variant="headlineMedium"
        style={styles.heading}
      >
        Settings
      </Text>

      <Card style={styles.card}>
        <Card.Content>

          <Text
            variant="titleMedium"
            style={styles.sectionTitle}
          >
            Text Size
          </Text>

          <RadioButton.Group
            onValueChange={value => setTextSize(value)}
            value={textSize}
          >
            <RadioButton.Item
              label="Small"
              value="small"
            />

            <RadioButton.Item
              label="Medium"
              value="medium"
            />

            <RadioButton.Item
              label="Large"
              value="large"
            />
          </RadioButton.Group>

        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>

          <Text
            variant="titleMedium"
            style={styles.sectionTitle}
          >
            Theme
          </Text>

          <Switch
            value={darkMode}
            onValueChange={() =>
              setDarkMode(!darkMode)
            }
          />

          <Text>
            {darkMode ? 'Dark Mode' : 'Light Mode'}
          </Text>

        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>

          <Text
            variant="titleMedium"
            style={styles.sectionTitle}
          >
            Sound
          </Text>

          <Switch
            value={soundEnabled}
            onValueChange={() =>
              setSoundEnabled(!soundEnabled)
            }
          />

          <Text>
            {soundEnabled ? 'Enabled' : 'Disabled'}
          </Text>

        </Card.Content>
      </Card>

      <Button
        mode="contained"
        style={styles.button}
      >
        Save Settings
      </Button>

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

  sectionTitle: {
    marginBottom: 10,
  },

  button: {
    marginTop: 10,
    marginBottom: 20,
  },
});
