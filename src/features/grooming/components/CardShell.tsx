import React from 'react';
import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';

import { groomingColors, groomingRadii } from '../theme';

type Props = {
  children: React.ReactNode;
  padded?: boolean;
  selected?: boolean;
  muted?: boolean;
  onPress?: () => void;
  style?: ViewStyle | ViewStyle[];
};

/** Base rounded card surface: default, selected (accent border+tint), or muted (dashed, for empty/optional slots). */
export function CardShell({ children, padded, selected, muted, onPress, style }: Props) {
  const cardStyle = [
    styles.base,
    padded && styles.padded,
    selected && styles.selected,
    muted && styles.muted,
    style,
  ];
  if (onPress) {
    return (
      <Pressable onPress={onPress} accessibilityRole="button" style={cardStyle}>
        {children}
      </Pressable>
    );
  }
  return <View style={cardStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    borderColor: groomingColors.border,
    borderRadius: groomingRadii.card,
    backgroundColor: groomingColors.cardBg,
    overflow: 'hidden',
  },
  padded: {
    padding: 14,
  },
  selected: {
    borderWidth: 1.5,
    borderColor: groomingColors.accent,
    backgroundColor: groomingColors.accentBg,
  },
  muted: {
    borderStyle: 'dashed',
    backgroundColor: '#ffffff',
  },
});
