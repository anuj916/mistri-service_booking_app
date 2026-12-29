import { Pressable, StyleSheet, Text } from 'react-native';

type Props = {
  label: string;
  selected?: boolean;
  onPress: () => void;
};

export default function Chip({ label, selected = false, onPress }: Props) {
  return (
    <Pressable style={[styles.chip, selected && styles.active]} onPress={onPress}>
      <Text style={[styles.text, selected && styles.activeText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
  },
  active: { backgroundColor: '#1F2933', borderColor: '#1F2933' },
  text: { color: '#1F2933' },
  activeText: { color: '#FFFFFF' },
});