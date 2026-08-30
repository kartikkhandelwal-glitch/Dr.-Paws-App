import React, { useRef, useState } from 'react';
import { Animated, LayoutChangeEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme/tokens';

type Props = {
  tabs: string[];
  activeIndex: number;
  onChange: (index: number) => void;
};

/**
 * Text tabs with a sliding underline indicator.
 *
 * The indicator's x/width are driven by measured tab layouts and animated
 * with a spring, so re-tapping mid-slide redirects smoothly from the
 * indicator's current on-screen position instead of jumping.
 */
export function SegmentedTabs({ tabs, activeIndex, onChange }: Props) {
  const layouts = useRef<{ x: number; width: number }[]>([]);
  const indicatorX = useRef(new Animated.Value(0)).current;
  const indicatorWidth = useRef(new Animated.Value(0)).current;
  const [ready, setReady] = useState(false);

  const animateTo = (index: number) => {
    const layout = layouts.current[index];
    if (!layout) return;
    Animated.spring(indicatorX, {
      toValue: layout.x,
      useNativeDriver: false,
      damping: 22,
      stiffness: 260,
      mass: 1,
    }).start();
    Animated.spring(indicatorWidth, {
      toValue: layout.width,
      useNativeDriver: false,
      damping: 22,
      stiffness: 260,
      mass: 1,
    }).start();
  };

  const handleLayout = (index: number) => (e: LayoutChangeEvent) => {
    const { x, width } = e.nativeEvent.layout;
    layouts.current[index] = { x, width };
    if (index === activeIndex && !ready) {
      indicatorX.setValue(x);
      indicatorWidth.setValue(width);
      setReady(true);
    }
  };

  return (
    <View style={styles.row}>
      {tabs.map((label, index) => {
        const isActive = index === activeIndex;
        return (
          <Pressable
            key={label}
            onLayout={handleLayout(index)}
            onPress={() => {
              onChange(index);
              animateTo(index);
            }}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            hitSlop={6}
            style={styles.tab}
          >
            <Text style={[styles.label, isActive ? styles.labelActive : styles.labelInactive]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
      {ready && (
        <Animated.View
          style={[
            styles.indicator,
            { transform: [{ translateX: indicatorX }], width: indicatorWidth },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing['2xl'],
    borderBottomWidth: 1,
    borderBottomColor: colors.border.secondary,
  },
  tab: {
    paddingBottom: spacing.md,
    minHeight: 30,
  },
  label: {
    fontFamily: typography.fontFamily.bodySemiBold,
    fontSize: typography.size.lg,
  },
  labelActive: {
    color: colors.brand.navy,
  },
  labelInactive: {
    color: colors.text.tertiary,
  },
  indicator: {
    position: 'absolute',
    bottom: -1,
    height: 2,
    borderRadius: 1,
    backgroundColor: colors.brand.navy,
  },
});
