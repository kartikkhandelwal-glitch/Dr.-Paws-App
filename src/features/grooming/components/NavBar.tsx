import Feather from '@expo/vector-icons/Feather';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { groomingColors, groomingSpacing } from '../theme';
import { BasketPill } from './BasketPill';

type Props = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  basketTotal?: number;
  showBasket?: boolean;
};

/** 56px nav bar: back chevron, title/subtitle, optional basket pill. */
export function NavBar({ title, subtitle, onBack, basketTotal, showBasket = true }: Props) {
  return (
    <View style={styles.bar}>
      {onBack ? (
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel="Back"
          style={styles.backButton}
          hitSlop={8}
        >
          <Feather name="chevron-left" size={18} color={groomingColors.textSecondary} />
        </Pressable>
      ) : (
        <View style={styles.backButtonSpacer} />
      )}
      <View style={styles.titleWrap}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {showBasket ? <BasketPill total={basketTotal ?? 0} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: groomingSpacing.md,
    paddingHorizontal: groomingSpacing.gutter,
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: groomingColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonSpacer: {
    width: 32,
    height: 32,
  },
  titleWrap: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 16,
    lineHeight: 20,
    color: groomingColors.text,
  },
  subtitle: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 12,
    color: groomingColors.textTertiary,
    marginTop: 1,
  },
});
