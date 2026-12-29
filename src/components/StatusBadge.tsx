import { StyleSheet, Text, View } from 'react-native';

type Props = {
  status: string;
};

export default function StatusBadge({ status }: Props) {
  const isCancelled = status === 'Cancelled';

  return (
    <View style={[styles.badge, isCancelled && styles.cancelledBadge]}>
      <Text style={[styles.text, isCancelled && styles.cancelledText]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: '#DCFCE7',
  },
  cancelledBadge: { backgroundColor: '#FEE2E2' },
  text: { fontSize: 13, fontWeight: '600', color: '#166534' },
  cancelledText: { color: '#991B1B' },
});