import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { groomingColors } from '../theme';

type Props = {
  total: number;
};

/** Basket pill: dark/filled once something's kept, hollow at ₹0. */
export function BasketPill({ total }: Props) {
  const on = total > 0;
  return (
    <View style={[styles.pill, on && styles.pillOn]}>
      <View style={[styles.icon, on && styles.iconOn]} />
      <Text style={[styles.label, on && styles.labelOn]}>₹{total.toLocaleString('en-IN')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    height: 34,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: groomingColors.borderStrong,
  },
  pillOn: {
    backgroundColor: groomingColors.ink,
    borderColor: groomingColors.ink,
  },
  icon: {
    width: 14,
    height: 12,
    borderRadius: 3,
    borderWidth: 1.4,
    borderColor: groomingColors.text,
  },
  iconOn: {
    borderColor: '#ffffff',
  },
  label: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 13,
    color: groomingColors.text,
    fontVariant: ['tabular-nums'],
  },
  labelOn: {
    color: '#ffffff',
  },
});
