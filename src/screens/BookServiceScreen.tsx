import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useBookingStore } from '../store/bookingstore';
import { services } from '../data/services';

const TIMES = ['9:00 AM', '11:00 AM', '1:00 PM', '3:00 PM', '5:00 PM'];

// Tomorrow and the six days after it
const DATES = Array.from({ length: 7 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i + 1);
  return d.toDateString().slice(0, 10); // e.g. "Wed Dec 30"
});

export default function BookServiceScreen() {
  const navigation = useNavigation<any>();
  const { serviceId } = useRoute<any>().params;
  const service = services.find((s) => s.id === serviceId);
  const addBooking = useBookingStore((s) => s.addBooking);

  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [address, setAddress] = useState('');

  if (!service) {
    return <Text style={styles.missing}>This service could not be found.</Text>;
  }

  const confirmBooking = () => {
    if (!date || !time || !address.trim()) {
      Alert.alert('Missing details', 'Choose a date and time, and enter your address.');
      return;
    }

addBooking({
  serviceName: service.name,
  price: service.price,
  date,
  time,
  address: address.trim(),
});

    navigation.navigate('MyBookings');
  };

  const renderChips = (options: string[], selected: string, onSelect: (v: string) => void) => (
    <View style={styles.chips}>
      {options.map((option) => (
        <Pressable
          key={option}
          style={[styles.chip, selected === option && styles.chipActive]}
          onPress={() => onSelect(option)}
        >
          <Text style={[styles.chipText, selected === option && styles.chipTextActive]}>
            {option}
          </Text>
        </Pressable>
      ))}
    </View>
  );

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.name}>{service.name}</Text>
      <Text style={styles.price}>Rs {service.price}</Text>

      <Text style={styles.heading}>Date</Text>
      {renderChips(DATES, date, setDate)}

      <Text style={styles.heading}>Time</Text>
      {renderChips(TIMES, time, setTime)}

      <Text style={styles.heading}>Address</Text>
      <TextInput
        style={styles.input}
        value={address}
        onChangeText={setAddress}
        placeholder="Street, ward and city"
        placeholderTextColor="#6B7280"
        multiline
      />

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        onPress={confirmBooking}
      >
        <Text style={styles.buttonText}>Confirm booking</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F5F6F8' },
  content: { padding: 16 },
  missing: { padding: 24, textAlign: 'center', color: '#6B7280' },
  name: { fontSize: 24, fontWeight: '700', color: '#1F2933' },
  price: { marginTop: 4, fontSize: 16, color: '#6B7280' },
  heading: { marginTop: 20, marginBottom: 8, fontSize: 16, fontWeight: '600', color: '#1F2933' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
  },
  chipActive: { backgroundColor: '#1F2933', borderColor: '#1F2933' },
  chipText: { color: '#1F2933' },
  chipTextActive: { color: '#FFFFFF' },
  input: {
    minHeight: 80,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
    color: '#1F2933',
    textAlignVertical: 'top',
  },
  button: {
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#1F2933',
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.6 },
});