import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { radii, spacing, typography } from '../theme/tokens';

type Props = {
  label: string;
  backgroundColor: string;
  textColor: string;
};

export function Pill({ label, backgroundColor, textColor }: Props) {
  return (
    <View style={[styles.pill, { backgroundColor }]}>
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    borderRadius: radii.full,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    alignSelf: 'flex-start',
  },
  label: {
    fontFamily: typography.fontFamily.bodySemiBold,
    fontSize: typography.size.xs,
  },
});
