import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from '../theme/tokens';
import { IconBadge } from './IconBadge';

type Props = {
  label: string;
  value: string;
  icon: React.ReactNode;
  tint: string;
};

export function StatTile({ label, value, icon, tint }: Props) {
  return (
    <View style={styles.tile}>
      <IconBadge backgroundColor={`${tint}26`} size={34}>
        {icon}
      </IconBadge>
      <Text style={styles.value} numberOfLines={1}>
        {value}
      </Text>
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    backgroundColor: colors.bg.secondary,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border.primary,
    padding: spacing.md,
    gap: 6,
    minHeight: 44,
  },
  value: {
    fontFamily: typography.fontFamily.bodyBold,
    fontSize: typography.size.base,
    color: colors.text.primary,
  },
  label: {
    fontFamily: typography.fontFamily.body,
    fontSize: typography.size.xs,
    color: colors.text.secondary,
  },
});
