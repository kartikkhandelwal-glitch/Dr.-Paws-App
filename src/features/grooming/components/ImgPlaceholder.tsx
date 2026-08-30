import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

import { groomingColors } from '../theme';

type Props = {
  label?: string;
  style?: ViewStyle | ViewStyle[];
};

/** Grey image placeholder — the design ships no real photography yet, so every image slot is a labeled box, matching the source wireframe's `.img` treatment. */
export function ImgPlaceholder({ label, style }: Props) {
  return (
    <View style={[styles.base, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: groomingColors.imgPlaceholderBg,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  label: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 10.5,
    color: groomingColors.imgPlaceholderText,
  },
});
