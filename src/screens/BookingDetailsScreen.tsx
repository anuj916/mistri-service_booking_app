import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useBookingStore } from '../store/bookingstore';

export default function BookingDetailsScreen() {
  const navigation = useNavigation<any>();
  const { bookingId } = useRoute<any>().params;

  const booking = useBookingStore((s) => s.bookings.find((b) => b.id === bookingId));
  const cancelBooking = useBookingStore((s) => s.cancelBooking);

  if (!booking) {
    return (
      <View style={styles.empty}>
        <Text style={styles.label}>This booking could not be found.</Text>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const isCancelled = booking.status === 'Cancelled';

  const confirmCancel = () => {
    Alert.alert('Cancel booking?', `Your ${booking.serviceName} booking will be cancelled.`, [
      { text: 'Keep booking', style: 'cancel' },
      { text: 'Cancel booking', style: 'destructive', onPress: () => cancelBooking(booking.id) },
    ]);
  };

  const rows = [
    { label: 'Date', value: booking.date },
    { label: 'Time', value: booking.time },
    { label: 'Price', value: `Rs ${booking.price}` },
    { label: 'Booking ID', value: booking.id },
  ];

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.name}>{booking.serviceName}</Text>
      <Text style={[styles.status, isCancelled && styles.cancelled]}>{booking.status}</Text>

      <View style={styles.card}>
        {rows.map((row) => (
          <View key={row.label} style={styles.row}>
            <Text style={styles.label}>{row.label}</Text>
            <Text style={styles.value}>{row.value}</Text>
          </View>
        ))}
      </View>

      {!isCancelled && (
        <Pressable
          style={({ pressed }) => [styles.cancelButton, pressed && styles.pressed]}
          onPress={confirmCancel}
        >
          <Text style={styles.cancelText}>Cancel booking</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F5F6F8' },
  content: { padding: 16 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 16 },
  name: { fontSize: 24, fontWeight: '700', color: '#1F2933' },
  status: { marginTop: 4, fontSize: 15, fontWeight: '600', color: '#15803D' },
  cancelled: { color: '#B91C1C' },
  card: { marginTop: 16, backgroundColor: '#FFFFFF', borderRadius: 12, paddingHorizontal: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 16, paddingVertical: 14 },
  label: { fontSize: 15, color: '#6B7280' },
  value: { flexShrink: 1, fontSize: 15, fontWeight: '600', color: '#1F2933', textAlign: 'right' },
  cancelButton: {
    marginTop: 24,
    borderWidth: 1,
    borderColor: '#B91C1C',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  cancelText: { color: '#B91C1C', fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.6 },
  backButton: { paddingVertical: 10, paddingHorizontal: 20 },
  backText: { fontSize: 16, fontWeight: '600', color: '#1F2933' },
});