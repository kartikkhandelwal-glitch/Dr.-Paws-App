import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { FlowTab } from '../GroomingFlowContext';
import { groomingColors, groomingSpacing } from '../theme';

type Props = {
  active: FlowTab;
  onChange: (tab: FlowTab) => void;
  groomingKept: boolean;
};

/** Grooming / Veterinary tab switcher. A dot on the inactive tab marks kept-but-unbooked progress. */
export function TabBar({ active, onChange, groomingKept }: Props) {
  return (
    <View style={styles.tabs}>
      <Tab
        label="Grooming"
        selected={active === 'grooming'}
        showDot={active !== 'grooming' && groomingKept}
        onPress={() => onChange('grooming')}
      />
      <Tab label="Veterinary" selected={active === 'veterinary'} onPress={() => onChange('veterinary')} />
    </View>
  );
}

function Tab({
  label,
  selected,
  showDot,
  onPress,
}: {
  label: string;
  selected: boolean;
  showDot?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      style={[styles.tab, selected && styles.tabOn]}
      hitSlop={8}
    >
      <Text style={[styles.tabLabel, selected && styles.tabLabelOn]}>{label}</Text>
      {showDot ? <View style={styles.dot} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flexDirection: 'row',
    gap: groomingSpacing.gutter + 4,
    paddingHorizontal: groomingSpacing.gutter,
    borderBottomWidth: 1,
    borderBottomColor: groomingColors.borderFaint,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabOn: {
    borderBottomColor: groomingColors.text,
  },
  tabLabel: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 15,
    color: groomingColors.textMuted,
  },
  tabLabelOn: {
    color: groomingColors.text,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: groomingColors.accent,
  },
});
