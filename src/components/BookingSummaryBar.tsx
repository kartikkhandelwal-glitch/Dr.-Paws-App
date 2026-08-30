import Feather from '@expo/vector-icons/Feather';
import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, shadows, spacing, typography } from '../theme/tokens';
import { GroomingService } from './GroomingServiceCard';

type Props = {
  selectedServices: GroomingService[];
  bottomInset: number;
  onContinue: () => void;
};

/**
 * Sticky booking summary. It doesn't just fade in when the first service is
 * selected — it materializes: translateY and scale spring in together, so it
 * reads as a real surface arriving from below rather than an opacity swap.
 * Because it's always mounted and driven by one Animated.Value, quickly
 * selecting/deselecting redirects the same spring instead of restarting it.
 */
export function BookingSummaryBar({ selectedServices, bottomInset, onContinue }: Props) {
  const visible = selectedServices.length > 0;
  const progress = useRef(new Animated.Value(0)).current;
  const pressScale = useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    Animated.spring(progress, {
      toValue: visible ? 1 : 0,
      useNativeDriver: true,
      damping: 16,
      stiffness: 210,
    }).start();
  }, [visible, progress]);

  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [120, 0] });
  const scale = progress.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] });
  const opacity = progress;

  const total = selectedServices.reduce((sum, s) => sum + s.price, 0);
  const title =
    selectedServices.length === 1
      ? selectedServices[0].name
      : `${selectedServices.length} services selected`;

  return (
    <Animated.View
      pointerEvents={visible ? 'auto' : 'none'}
      style={[
        styles.bar,
        shadows.md,
        {
          paddingBottom: Math.max(bottomInset, spacing.lg),
          opacity,
          transform: [{ translateY }, { scale }],
        },
      ]}
    >
      <View style={styles.textBlock}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.subtitle}>View Details</Text>
      </View>

      <Text style={styles.price}>
        ₹{total.toLocaleString('en-IN')}
      </Text>

      <Pressable
        onPress={onContinue}
        onPressIn={() => Animated.spring(pressScale, { toValue: 0.92, useNativeDriver: true, damping: 14, stiffness: 300 }).start()}
        onPressOut={() => Animated.spring(pressScale, { toValue: 1, useNativeDriver: true, damping: 14, stiffness: 300 }).start()}
        accessibilityRole="button"
        accessibilityLabel="Continue to booking summary"
        hitSlop={8}
      >
        <Animated.View style={[styles.cta, { transform: [{ scale: pressScale }] }]}>
          <Feather name="arrow-right" size={20} color={colors.brand.navy} />
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.brand.navy,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
  },
  textBlock: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontFamily: typography.fontFamily.bodySemiBold,
    fontSize: typography.size.md,
    color: colors.brand.white,
  },
  subtitle: {
    fontFamily: typography.fontFamily.body,
    fontSize: typography.size.xs,
    color: 'rgba(255,255,255,0.7)',
  },
  price: {
    fontFamily: typography.fontFamily.display,
    fontSize: typography.size.lg,
    color: colors.brand.white,
  },
  cta: {
    width: 48,
    height: 48,
    borderRadius: radii.full,
    backgroundColor: colors.brand.amber,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
