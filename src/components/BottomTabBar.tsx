import Feather from '@expo/vector-icons/Feather';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, typography } from '../theme/tokens';

type TabKey = 'home' | 'services' | 'visit' | 'records';

const TABS: { key: TabKey; label: string; icon: React.ComponentProps<typeof Feather>['name'] }[] = [
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'services', label: 'Our Services', icon: 'grid' },
  { key: 'visit', label: 'Visit Us', icon: 'map-pin' },
  { key: 'records', label: 'Your Records', icon: 'file-text' },
];

type Props = {
  active?: TabKey;
  onChange?: (key: TabKey) => void;
};

export function BottomTabBar({ active = 'home', onChange }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
      {TABS.map((tab) => {
        const isActive = tab.key === active;
        const tintColor = isActive ? colors.brand.fieryCoral : colors.text.tertiary;
        return (
          <Pressable
            key={tab.key}
            onPress={() => onChange?.(tab.key)}
            accessibilityRole="button"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: isActive }}
            style={styles.tab}
            hitSlop={8}
          >
            <Feather name={tab.icon} size={20} color={tintColor} />
            <Text
              style={[styles.label, { color: tintColor }]}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.bg.secondary,
    borderTopWidth: 1,
    borderTopColor: colors.border.secondary,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    minHeight: 44,
    justifyContent: 'center',
  },
  label: {
    fontFamily: typography.fontFamily.bodySemiBold,
    fontSize: 10.5,
  },
});
