import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import EventsScreen from './screens/EventsScreen';
import RegisterScreen from './screens/RegisterScreen';
import SettingsScreen from './screens/SettingsScreen';
import DetailsScreen from './screens/DetailsScreen';
import Ionicons from '@expo/vector-icons/Ionicons';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{ tabBarIcon: ({ color, size }) =>
             (<Ionicons name="home"
                        size={size}
                        color={color}/>
          ), }}
        />

        <Tab.Screen
          name="Events"
          component={EventsStack}
          options={{ tabBarIcon: ({ color, size }) =>
             (<Ionicons name="calendar"
                        size={size}
                        color={color}/>
          ), }}
          listeners={({ navigation }) => ({
            tabPress: () => {
              navigation.navigate('Events', {
                screen: 'EventsList',
          });
    },
  })}

        />

        <Tab.Screen
          name="Register"
          component={RegisterScreen}
          options={{ tabBarIcon: ({ color, size }) =>
             (<Ionicons name="person-add"
                        size={size}
                        color={color}/>
          ), }}
        />

        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ tabBarIcon: ({ color, size }) =>
             (<Ionicons name="settings"
                        size={size}
                        color={color}/>
          ), }}
        />
      </Tab.Navigator>
      

    </NavigationContainer>
  );
}
function EventsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="EventsList"
        component={EventsScreen}
        options={{ title: 'Browse Events' }}
      />

      <Stack.Screen
        name="Details"
        component={DetailsScreen}
      />
    </Stack.Navigator>
  );
}