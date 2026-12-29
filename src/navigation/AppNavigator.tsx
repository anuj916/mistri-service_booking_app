import { Pressable, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import ServiceDetailsScreen from '../screens/ServiceDetailsScreen';
import BookServiceScreen from '../screens/BookServiceScreen';
import MyBookingsScreen from '../screens/MyBookingsScreen';
import BookingDetailsScreen from '../screens/BookingDetailsScreen';

export type RootStackParamList = {
  Home: undefined;
  ServiceDetails: { serviceId: string };
  BookService: { serviceId: string };
  MyBookings: undefined;
  BookingDetails: { bookingId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            title: 'Mistri',
            headerRight: () => (
              <Pressable onPress={() => navigation.navigate('MyBookings')} hitSlop={8}>
                <Text style={{ fontWeight: '600' }}>My bookings</Text>
              </Pressable>
            ),
          })}
        />
        <Stack.Screen
          name="ServiceDetails"
          component={ServiceDetailsScreen}
          options={{ title: 'Service details' }}
        />
        <Stack.Screen
          name="BookService"
          component={BookServiceScreen}
          options={{ title: 'Book service' }}
        />
        <Stack.Screen
          name="MyBookings"
          component={MyBookingsScreen}
          options={{ title: 'My bookings' }}
        />
        <Stack.Screen
          name="BookingDetails"
          component={BookingDetailsScreen}
          options={{ title: 'Booking details' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}