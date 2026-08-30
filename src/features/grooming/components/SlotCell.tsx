import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { groomingColors, groomingRadii } from '../theme';

type Props = {
  time: string;
  available: boolean;
  selected: boolean;
  onPress: () => void;
};

export function SlotCell({ time, available, selected, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!available}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled: !available }}
      style={[styles.slot, selected && styles.slotOn, !available && styles.slotOff]}
    >
      <Text style={[styles.label, selected && styles.labelOn, !available && styles.labelOff]}>{time}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  slot: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: groomingColors.borderStrong,
    borderRadius: groomingRadii.slot,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotOn: {
    backgroundColor: groomingColors.ink,
    borderColor: groomingColors.ink,
  },
  slotOff: {
    borderStyle: 'dashed',
  },
  label: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 13.5,
    color: groomingColors.text,
    fontVariant: ['tabular-nums'],
  },
  labelOn: {
    fontFamily: 'InstrumentSans_600SemiBold',
    color: '#ffffff',
  },
  labelOff: {
    color: groomingColors.textDisabled,
  },
});
