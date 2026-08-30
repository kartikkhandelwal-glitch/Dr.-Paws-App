import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { groomingColors, groomingRadii } from '../theme';

type Props = {
  label: string;
  suffix?: string;
  onPress: () => void;
  disabled?: boolean;
  ghost?: boolean;
  loading?: boolean;
  bordered?: boolean;
};

/** Fixed footer with the single primary CTA — every grooming screen ends in exactly one of these. */
export function CtaFooter({ label, suffix, onPress, disabled, ghost, loading, bordered = true }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.foot,
        bordered && styles.footBordered,
        { paddingBottom: Math.max(insets.bottom, 14) + 16 },
      ]}
    >
      <Pressable
        onPress={onPress}
        disabled={disabled || loading}
        accessibilityRole="button"
        accessibilityState={{ disabled: !!disabled }}
        style={[styles.cta, ghost && styles.ctaGhost, disabled && styles.ctaDisabled]}
      >
        {loading ? (
          <ActivityIndicator color={ghost ? groomingColors.text : '#ffffff'} />
        ) : (
          <>
            <Text style={[styles.ctaLabel, ghost && styles.ctaLabelGhost]}>{label}</Text>
            {suffix ? (
              <>
                <Text style={[styles.ctaLabel, styles.ctaSuffixDot, ghost && styles.ctaLabelGhost]}>·</Text>
                <Text style={[styles.ctaLabel, ghost && styles.ctaLabelGhost]}>{suffix}</Text>
              </>
            ) : null}
          </>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  foot: {
    paddingHorizontal: 20,
    paddingTop: 14,
    gap: 12,
    backgroundColor: '#ffffff',
  },
  footBordered: {
    borderTopWidth: 1,
    borderTopColor: groomingColors.footerBorder,
  },
  cta: {
    height: 52,
    borderRadius: groomingRadii.cta,
    backgroundColor: groomingColors.ink,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ctaGhost: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#dcd6ce',
  },
  ctaDisabled: {
    opacity: 0.4,
  },
  ctaLabel: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 15,
    color: '#ffffff',
  },
  ctaLabelGhost: {
    color: groomingColors.text,
  },
  ctaSuffixDot: {
    opacity: 0.55,
  },
});
