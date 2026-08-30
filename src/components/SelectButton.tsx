import Feather from '@expo/vector-icons/Feather';
import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';
import { colors, radii, spacing, typography } from '../theme/tokens';

type Props = {
  selected: boolean;
  /** Border + label color while unselected. */
  outlineColor: string;
  /** Fill color once selected. */
  fillColor: string;
  /** Label + icon color once selected (must contrast with fillColor). */
  onFillColor: string;
  onPress: () => void;
};

/**
 * The per-card "Select +" / "Selected ✓" toggle.
 *
 * Selecting doesn't just swap a boolean instantly: the icon pops with a
 * springy scale-through-zero as it morphs from plus to check, and the fill
 * crossfades rather than flat-switching, so the commit reads as a real
 * state change rather than a flicker.
 */
export function SelectButton({ selected, outlineColor, fillColor, onFillColor, onPress }: Props) {
  const pressScale = useRef(new Animated.Value(1)).current;
  const fill = useRef(new Animated.Value(selected ? 1 : 0)).current;
  const iconPop = useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    Animated.spring(fill, {
      toValue: selected ? 1 : 0,
      useNativeDriver: false,
      damping: 16,
      stiffness: 220,
    }).start();
    iconPop.setValue(0.5);
    Animated.spring(iconPop, {
      toValue: 1,
      useNativeDriver: true,
      damping: 10,
      stiffness: 260,
    }).start();
  }, [selected, fill, iconPop]);

  const backgroundColor = fill.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.bg.secondary, fillColor],
  });
  const borderColor = fill.interpolate({
    inputRange: [0, 1],
    outputRange: [outlineColor, fillColor],
  });
  const textColor = fill.interpolate({
    inputRange: [0, 1],
    outputRange: [outlineColor, onFillColor],
  });

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => Animated.spring(pressScale, { toValue: 0.94, useNativeDriver: true, damping: 14, stiffness: 300 }).start()}
      onPressOut={() => Animated.spring(pressScale, { toValue: 1, useNativeDriver: true, damping: 14, stiffness: 300 }).start()}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={selected ? 'Remove from booking' : 'Select this service'}
      hitSlop={6}
    >
      <Animated.View style={[styles.button, { backgroundColor, borderColor, transform: [{ scale: pressScale }] }]}>
        <Animated.Text style={[styles.label, { color: textColor }]}>
          {selected ? 'Selected' : 'Select'}
        </Animated.Text>
        <Animated.View style={{ transform: [{ scale: iconPop }] }}>
          <Feather name={selected ? 'check' : 'plus'} size={14} color={selected ? onFillColor : outlineColor} />
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: radii.full,
    borderWidth: 1.5,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    minHeight: 30,
  },
  label: {
    fontFamily: typography.fontFamily.bodySemiBold,
    fontSize: typography.size.sm,
  },
});
