import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MapScreen from './src/screens/MapScreen';
import AlertsScreen from './src/screens/AlertsScreen';
import { Amplify } from 'aws-amplify';
import './src/amplify-config'; // Init config

// Icons (using simple text or vector icons if available, but for blank template, text is safer or require vector-icons)
// We'll use simple text for tabs to avoid vector-icons linking issues in standard expo managed workflow if not standard
import { Text } from 'react-native';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'Map') iconName = '🗺️';
              else if (route.name === 'Alerts') iconName = '⚠️';

              return <Text style={{ fontSize: 20 }}>{iconName}</Text>;
            },
            tabBarActiveTintColor: '#E63946',
            tabBarInactiveTintColor: 'gray',
          })}
        >
          <Tab.Screen name="Map" component={MapScreen} options={{ headerShown: false }} />
          <Tab.Screen name="Alerts" component={AlertsScreen} options={{ title: 'Disaster Alerts' }} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
