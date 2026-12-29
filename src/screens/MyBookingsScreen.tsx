import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useBookingStore } from '../store/bookingstore';

export default function MyBookingsScreen() {
  const navigation = useNavigation<any>();
  const bookings = useBookingStore((s) => s.bookings);

  return (
    <View style={styles.screen}>
      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>You have no bookings yet.</Text>
            <Pressable style={styles.button} onPress={() => navigation.navigate('Home')}>
              <Text style={styles.buttonText}>Browse services</Text>
            </Pressable>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
            onPress={() => navigation.navigate('BookingDetails', { bookingId: item.id })}
          >
            <View style={styles.top}>
              <Text style={styles.name}>{item.serviceName}</Text>
              <Text style={[styles.status, item.status === 'Cancelled' && styles.cancelled]}>
                {item.status}
              </Text>
            </View>
            <Text style={styles.meta}>{item.date}, {item.time}</Text>
            <Text style={styles.price}>Rs {item.price}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F3F6FA' },
  list: { padding: 16, gap: 12 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 10, padding: 16, gap: 6 },
  pressed: { opacity: 0.6 },
  top: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  name: { flex: 1, fontSize: 16, fontWeight: '700', color: '#14213D' },
  status: { fontSize: 13, fontWeight: '700', color: '#1E7F4F' },
  cancelled: { color: '#B3362B' },
  meta: { fontSize: 14, color: '#6B7A90' },
  price: { fontSize: 15, fontWeight: '700', color: '#14365C' },
  empty: { alignItems: 'center', marginTop: 80, gap: 16 },
  emptyText: { fontSize: 16, color: '#44546A' },
  button: { backgroundColor: '#FFC24B', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 10 },
  buttonText: { fontWeight: '700', color: '#14213D' },
});