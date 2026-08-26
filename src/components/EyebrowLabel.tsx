import React from 'react';
import { StyleSheet, Text, TextProps } from 'react-native';
import { colors, typography } from '../theme/tokens';

type Props = TextProps & {
  children: string;
  color?: string;
};

/**
 * Small tracked-caps section label — approximates the brand's
 * "Open Sans Condensed" eyebrow style (see tokens.ts for why).
 */
export function EyebrowLabel({ children, color = colors.text.secondary, style, ...rest }: Props) {
  return (
    <Text
      {...rest}
      style={[styles.label, { color }, style]}
      accessibilityRole="text"
    >
      {children.toUpperCase()}
    </Text>
  );
}

const styles = StyleSheet.create({
  label: {
    fontFamily: typography.condensedLabel.fontFamily,
    fontSize: typography.condensedLabel.fontSize,
    letterSpacing: typography.condensedLabel.letterSpacing,
    transform: typography.condensedLabel.transform as unknown as { scaleX: number }[],
  },
});
