import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { groomingColors, groomingRadii } from '../theme';

type Props = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  strong?: boolean;
};

/** Filter/choice pill — min-height + nowrap so long labels never overflow the chip (fixed in the source design after a real overflow bug). */
export function Pill({ label, selected, onPress, strong }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      style={[styles.pill, selected && styles.pillOn, strong && !selected && styles.pillStrong]}
    >
      <Text
        style={[styles.label, selected && styles.labelOn, strong && !selected && styles.labelStrong]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    minHeight: 34,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: groomingRadii.pill,
    borderWidth: 1,
    borderColor: groomingColors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  pillOn: {
    backgroundColor: groomingColors.ink,
    borderColor: groomingColors.ink,
  },
  pillStrong: {
    borderColor: groomingColors.text,
    minHeight: 36,
    paddingHorizontal: 20,
  },
  label: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 13,
    color: '#514c46',
  },
  labelOn: {
    fontFamily: 'InstrumentSans_500Medium',
    color: '#ffffff',
  },
  labelStrong: {
    fontFamily: 'InstrumentSans_600SemiBold',
    color: groomingColors.text,
  },
});
