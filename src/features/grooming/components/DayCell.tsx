import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { groomingColors, groomingRadii } from '../theme';

type Props = {
  dayLabel: string;
  date: number;
  available: boolean;
  selected: boolean;
  onPress: () => void;
};

export function DayCell({ dayLabel, date, available, selected, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!available}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled: !available }}
      style={[styles.day, selected && styles.dayOn, !available && styles.dayOff]}
    >
      <Text style={[styles.dayLabel, selected && styles.dayLabelOn, !available && styles.textOff]}>
        {dayLabel}
      </Text>
      <Text style={[styles.dateLabel, !available && styles.textOff]}>{date}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  day: {
    flex: 1,
    borderWidth: 1,
    borderColor: groomingColors.borderStrong,
    borderRadius: groomingRadii.day,
    paddingVertical: 10,
    alignItems: 'center',
  },
  dayOn: {
    borderWidth: 1.5,
    borderColor: groomingColors.accent,
    backgroundColor: groomingColors.accentBg,
  },
  dayOff: {
    borderStyle: 'dashed',
  },
  dayLabel: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 10.5,
    letterSpacing: 0.5,
    color: groomingColors.textMuted,
  },
  dayLabelOn: {
    color: groomingColors.accent,
  },
  dateLabel: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 17,
    color: groomingColors.text,
    fontVariant: ['tabular-nums'],
    marginTop: 2,
  },
  textOff: {
    color: groomingColors.textDisabled,
  },
});
