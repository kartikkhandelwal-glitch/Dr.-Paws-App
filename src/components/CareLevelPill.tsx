import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';
import { colors, radii, spacing, typography } from '../theme/tokens';

type Props = {
  label: string;
  selected: boolean;
  icon?: React.ReactNode;
  onPress: () => void;
};

/**
 * A single selectable care-level chip (Premium / Regular / Medicated).
 *
 * Press feedback (scale) fires on pointer-down, not on commit, and the
 * selected fill crossfades with a spring rather than a flat color swap —
 * a small "materializing" touch instead of an instant snap.
 */
export function CareLevelPill({ label, selected, icon, onPress }: Props) {
  const pressScale = useRef(new Animated.Value(1)).current;
  const fill = useRef(new Animated.Value(selected ? 1 : 0)).current;

  React.useEffect(() => {
    Animated.spring(fill, {
      toValue: selected ? 1 : 0,
      useNativeDriver: false,
      damping: 18,
      stiffness: 220,
    }).start();
  }, [selected, fill]);

  const backgroundColor = fill.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.bg.secondary, colors.brand.navy],
  });
  const borderColor = fill.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.border.primary, colors.brand.navy],
  });
  const textColor = fill.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.text.primary, colors.brand.white],
  });

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => Animated.spring(pressScale, { toValue: 0.96, useNativeDriver: true, damping: 14, stiffness: 300 }).start()}
      onPressOut={() => Animated.spring(pressScale, { toValue: 1, useNativeDriver: true, damping: 14, stiffness: 300 }).start()}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      hitSlop={4}
    >
      <Animated.View
        style={[
          styles.pill,
          { backgroundColor, borderColor, transform: [{ scale: pressScale }] },
        ]}
      >
        {icon}
        <Animated.Text style={[styles.label, { color: textColor }]}>{label}</Animated.Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: radii.full,
    borderWidth: 1.5,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    minHeight: 40,
  },
  label: {
    fontFamily: typography.fontFamily.bodySemiBold,
    fontSize: typography.size.base,
  },
});
