import { useState, useEffect } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import {Card,RadioButton,Switch,Text,Button,} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS, TYPOGRAPHY} from '../styles' // common styles

export default function SettingsScreen() {
  const [textSize, setTextSize] = useState('medium');
  const [darkMode, setDarkMode] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  //useEffect(() => {saveSettings();}, [textSize, darkMode, soundEnabled]);
  const saveSettings = async () => {
  try {
    const settings = {textSize,darkMode,soundEnabled,};
    await AsyncStorage.setItem('appSettings',JSON.stringify(settings));
     console.log('Saved:', settings);//test
  } catch (error) {console.log(error);
  }
};
useEffect(() => {loadSettings();}, []);
const loadSettings = async () => {
  try {
    const storedSettings = await AsyncStorage.getItem('appSettings');
    console.log('Stored:', storedSettings);//test
    if (storedSettings) {const settings = JSON.parse(storedSettings);
      setTextSize(settings.textSize);
      setDarkMode(settings.darkMode);
      setSoundEnabled(settings.soundEnabled);
    }
  } catch (error) {
    console.log(error);
  }
};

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

      <Button mode="contained" style={styles.button}
              buttonColor={COLORS.primary} onPress={saveSettings} >
        Save Settings </Button>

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
     ...TYPOGRAPHY.h1,
    marginBottom: 20,
  },

  card: {
    backgroundColor: COLORS.white,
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
