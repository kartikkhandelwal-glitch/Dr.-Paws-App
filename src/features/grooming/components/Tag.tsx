import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { groomingColors } from '../theme';

type Props = {
  label: string;
  quiet?: boolean;
};

/** Small status chip — tinted (`.tg`) or a plain quiet outline (`.tg.q`) in the source design. */
export function Tag({ label, quiet }: Props) {
  return (
    <View style={[styles.tag, quiet && styles.tagQuiet]}>
      <Text style={[styles.label, quiet && styles.labelQuiet]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    height: 22,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: groomingColors.tagBg,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  tagQuiet: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: groomingColors.borderStrong,
  },
  label: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 11,
    color: groomingColors.accent,
  },
  labelQuiet: {
    fontFamily: 'InstrumentSans_500Medium',
    color: groomingColors.textSecondary,
  },
});
