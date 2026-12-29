import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Service = { id: string; name: string; category: string; price: number; icon: string };

const SERVICES: Service[] = [
  { id: '1', name: 'Home cleaning', category: 'Cleaning', price: 800, icon: '🧹' },
  { id: '2', name: 'Tap and pipe repair', category: 'Plumbing', price: 500, icon: '🔧' },
  { id: '3', name: 'Wiring and switches', category: 'Electrical', price: 450, icon: '💡' },
  { id: '4', name: 'Furniture repair', category: 'Carpentry', price: 700, icon: '🪚' },
  { id: '5', name: 'Water tank cleaning', category: 'Cleaning', price: 1200, icon: '🚰' },
  { id: '6', name: 'Fan installation', category: 'Electrical', price: 350, icon: '🌀' },
];

const CATEGORIES = ['All', 'Cleaning', 'Plumbing', 'Electrical', 'Carpentry'];

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const results = SERVICES.filter(
    (s) =>
      (category === 'All' || s.category === category) &&
      s.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>What needs fixing today?</Text>
        <TextInput
          style={styles.search}
          placeholder="Search services"
          placeholderTextColor="#6B7A90"
          value={query}
          onChangeText={setQuery}
        />
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('MyBookings')}
        >
          <Text style={styles.link}>View my bookings</Text>
        </Pressable>
      </View>

      <View style={styles.chips}>
        {CATEGORIES.map((c) => (
          <Pressable
            key={c}
            onPress={() => setCategory(c)}
            style={[styles.chip, category === c && styles.chipActive]}
          >
            <Text style={[styles.chipText, category === c && styles.chipTextActive]}>{c}</Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <Text style={styles.empty}>No services found. Try another word or category.</Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
            onPress={() => navigation.navigate('ServiceDetails', { service: item })}
          >
            <Text style={styles.icon}>{item.icon}</Text>
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.category}>{item.category}</Text>
            </View>
            <Text style={styles.price}>Rs {item.price}</Text>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F3F6FA' },
  header: { backgroundColor: '#14365C', padding: 20, gap: 14 },
  title: { color: '#FFFFFF', fontSize: 26, fontWeight: '700' },
  search: { backgroundColor: '#FFFFFF', color: '#14213D', borderRadius: 10, padding: 12, fontSize: 16 },
  link: { color: '#FFC24B', fontSize: 15, fontWeight: '600' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, padding: 16 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '#FFFFFF' },
  chipActive: { backgroundColor: '#FFC24B' },
  chipText: { color: '#44546A' },
  chipTextActive: { color: '#14213D', fontWeight: '700' },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#D8E0EA',
  },
  pressed: { opacity: 0.6 },
  icon: { fontSize: 28 },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: '600', color: '#14213D' },
  category: { fontSize: 13, color: '#6B7A90', marginTop: 2 },
  price: { fontSize: 16, fontWeight: '700', color: '#14365C' },
  empty: { textAlign: 'center', color: '#6B7A90', marginTop: 40 },
});