import React from 'react';
import { StyleSheet, Text } from 'react-native';

import { groomingColors } from '../theme';

export function Label({ children }: { children: string }) {
  return <Text style={styles.label}>{children}</Text>;
}

const styles = StyleSheet.create({
  label: {
    fontFamily: 'InstrumentSans_700Bold',
    fontSize: 11,
    letterSpacing: 0.9,
    color: groomingColors.textMuted,
  },
});
