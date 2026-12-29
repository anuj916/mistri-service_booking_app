import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Sample descriptions, keyed by service id from HomeScreen
const DETAILS: Record<string, { about: string; includes: string[] }> = {
  '1': { about: 'A full clean of your rooms, kitchen and bathroom.', includes: ['Floor mopping', 'Dusting', 'Bathroom scrubbing'] },
  '2': { about: 'Fixes for leaking taps and damaged pipes.', includes: ['Leak check', 'Tap or pipe repair', 'Water flow test'] },
  '3': { about: 'Repair of faulty wiring, sockets and switches.', includes: ['Fault finding', 'Switch or socket repair', 'Safety test'] },
  '4': { about: 'Repair for chairs, tables, beds and cupboards.', includes: ['Joint tightening', 'Hinge fixing', 'Minor part replacement'] },
  '5': { about: 'Cleaning and disinfection of your water tank.', includes: ['Draining', 'Scrubbing', 'Disinfection'] },
  '6': { about: 'Installation of a ceiling or wall fan.', includes: ['Mounting', 'Wiring connection', 'Speed test'] },
};

export default function ServiceDetailsScreen() {
  const navigation = useNavigation<any>();
  const { service } = useRoute<any>().params;
  const details = DETAILS[service.id];

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.icon}>{service.icon}</Text>
          <Text style={styles.title}>{service.name}</Text>
          <Text style={styles.category}>{service.category}</Text>
        </View>

        <View style={styles.body}>
          <Text style={styles.heading}>About this service</Text>
          <Text style={styles.text}>{details?.about ?? 'Details coming soon.'}</Text>

          <Text style={styles.heading}>What is included</Text>
          {details?.includes.map((item) => (
            <Text key={item} style={styles.text}>✓  {item}</Text>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.label}>Starting price</Text>
          <Text style={styles.price}>Rs {service.price}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          onPress={() => navigation.navigate('BookService', { service })}
        >
          <Text style={styles.buttonText}>Book service</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F3F6FA' },
  header: { backgroundColor: '#14365C', padding: 24 },
  icon: { fontSize: 48, marginBottom: 12 },
  title: { color: '#FFFFFF', fontSize: 26, fontWeight: '700' },
  category: { color: '#FFC24B', fontSize: 15, marginTop: 4 },
  body: { padding: 20 },
  heading: { fontSize: 18, fontWeight: '700', color: '#14213D', marginTop: 12, marginBottom: 8 },
  text: { fontSize: 15, lineHeight: 24, color: '#44546A' },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#D8E0EA',
  },
  label: { fontSize: 13, color: '#6B7A90' },
  price: { fontSize: 22, fontWeight: '700', color: '#14365C' },
  button: { backgroundColor: '#FFC24B', paddingHorizontal: 28, paddingVertical: 14, borderRadius: 10 },
  pressed: { opacity: 0.7 },
  buttonText: { fontSize: 16, fontWeight: '700', color: '#14213D' },
});