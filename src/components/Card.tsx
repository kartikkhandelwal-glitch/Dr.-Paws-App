import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { colors, radii, shadows, spacing } from '../theme/tokens';

type Props = ViewProps & {
  backgroundColor?: string;
  bordered?: boolean;
  elevated?: boolean;
  padded?: boolean;
};

/** Base rounded card surface used across the home screen. */
export function Card({
  backgroundColor = colors.bg.secondary,
  bordered = false,
  elevated = false,
  padded = true,
  style,
  children,
  ...rest
}: Props) {
  return (
    <View
      {...rest}
      style={[
        styles.base,
        { backgroundColor },
        padded && styles.padded,
        bordered && styles.bordered,
        elevated && shadows.sm,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.lg,
  },
  padded: {
    padding: spacing.lg,
  },
  bordered: {
    borderWidth: 1,
    borderColor: colors.border.primary,
  },
});
