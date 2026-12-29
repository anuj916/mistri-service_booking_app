import { Pressable, StyleSheet, Text } from 'react-native';

type Props = {
  name: string;
  description: string;
  price: number;
  onPress: () => void;
};

export default function ServiceCard({ name, description, price, onPress }: Props) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={onPress}
    >
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.description}>{description}</Text>
      <Text style={styles.price}>Rs {price}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, marginBottom: 12, borderRadius: 12, backgroundColor: '#FFFFFF' },
  pressed: { opacity: 0.6 },
  name: { fontSize: 18, fontWeight: '700', color: '#1F2933' },
  description: { marginTop: 4, color: '#6B7280' },
  price: { marginTop: 8, fontSize: 16, fontWeight: '600', color: '#1F2933' },
});