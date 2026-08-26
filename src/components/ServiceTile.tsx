import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../theme/tokens';
import { IconBadge } from './IconBadge';

type Props = {
  label: string;
  backgroundColor: string;
  icon: React.ReactNode;
  onPress?: () => void;
};

export function ServiceTile({ label, backgroundColor, icon, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.tile,
        { backgroundColor, opacity: pressed ? 0.88 : 1 },
      ]}
    >
      <IconBadge backgroundColor={colors.bg.secondary} size={44}>
        {icon}
      </IconBadge>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    gap: spacing.md,
    minHeight: 44,
  },
  label: {
    fontFamily: typography.fontFamily.bodySemiBold,
    fontSize: typography.size.md,
    color: colors.text.primary,
  },
});
