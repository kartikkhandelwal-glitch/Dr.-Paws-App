import Feather from '@expo/vector-icons/Feather';
import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, shadows, spacing, typography } from '../theme/tokens';
import { IconBadge } from './IconBadge';
import { SelectButton } from './SelectButton';

export type ServiceTier = 'everyday' | 'premium' | 'medicated';

export type GroomingService = {
  id: string;
  name: string;
  meta: string;
  durationLabel: string;
  featureText: string;
  featureIcon: React.ComponentProps<typeof Feather>['name'];
  price: number;
  tier: ServiceTier;
};

const TIER_STYLES: Record<ServiceTier, { avatarTint: string; featureBg: string; featureText: string; select: { outline: string; fill: string; onFill: string } }> = {
  everyday: {
    avatarTint: colors.brand.greenSmoke,
    featureBg: 'rgba(163, 178, 103, 0.22)',
    featureText: '#5C6B30',
    select: { outline: colors.brand.navy, fill: colors.brand.navy, onFill: colors.brand.white },
  },
  premium: {
    avatarTint: colors.brand.amber,
    featureBg: 'rgba(254, 200, 119, 0.28)',
    featureText: '#8A5B12',
    select: { outline: colors.brand.amber, fill: colors.brand.amber, onFill: colors.brand.navy },
  },
  medicated: {
    avatarTint: colors.brand.fieryCoral,
    featureBg: 'rgba(236, 95, 53, 0.16)',
    featureText: colors.brand.fieryCoral,
    select: { outline: colors.brand.fieryCoral, fill: colors.brand.fieryCoral, onFill: colors.brand.white },
  },
};

type Props = {
  service: GroomingService;
  selected: boolean;
  onToggleSelect: () => void;
  onViewDetails: () => void;
};

export function GroomingServiceCard({ service, selected, onToggleSelect, onViewDetails }: Props) {
  const tierStyle = TIER_STYLES[service.tier];
  const liftScale = useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    Animated.spring(liftScale, {
      toValue: selected ? 1.015 : 1,
      useNativeDriver: true,
      damping: 16,
      stiffness: 200,
    }).start();
  }, [selected, liftScale]);

  return (
    <Animated.View
      style={[
        styles.card,
        selected && styles.cardSelected,
        selected && shadows.md,
        { transform: [{ scale: liftScale }] },
      ]}
    >
      <IconBadge backgroundColor={tierStyle.avatarTint} size={92}>
        <Feather name="scissors" size={28} color={colors.brand.navy} />
      </IconBadge>

      <View style={styles.body}>
        <View>
          <Text style={styles.name}>{service.name}</Text>
          <Text style={styles.meta}>
            {service.meta} <Text style={styles.metaDot}>·</Text> {service.durationLabel}
          </Text>
        </View>

        <View style={[styles.featurePill, { backgroundColor: tierStyle.featureBg }]}>
          <Feather name={service.featureIcon} size={12} color={tierStyle.featureText} />
          <Text style={[styles.featureText, { color: tierStyle.featureText }]} numberOfLines={2}>
            {service.featureText}
          </Text>
        </View>

        <Text style={styles.price}>
          ₹ {service.price} <Text style={styles.priceSuffix}>/-</Text>
        </Text>

        <View style={styles.actionsRow}>
          <SelectButton
            selected={selected}
            outlineColor={tierStyle.select.outline}
            fillColor={tierStyle.select.fill}
            onFillColor={tierStyle.select.onFill}
            onPress={onToggleSelect}
          />
          <Pressable onPress={onViewDetails} accessibilityRole="button" hitSlop={6} style={styles.detailsLink}>
            <Text style={styles.detailsText}>View Details</Text>
            <Feather name="chevron-right" size={14} color={colors.text.secondary} />
          </Pressable>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: spacing.lg,
    backgroundColor: colors.bg.secondary,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.border.primary,
    padding: spacing.lg,
  },
  cardSelected: {
    borderColor: colors.brand.navy,
    borderWidth: 1.5,
  },
  body: {
    flex: 1,
    gap: spacing.sm,
  },
  name: {
    fontFamily: typography.fontFamily.display,
    fontSize: typography.size.lg,
    color: colors.text.primary,
  },
  meta: {
    fontFamily: typography.fontFamily.body,
    fontSize: typography.size.sm,
    color: colors.text.secondary,
    marginTop: 2,
  },
  metaDot: {
    color: colors.text.tertiary,
  },
  featurePill: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    alignSelf: 'flex-start',
    borderRadius: radii.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    maxWidth: '100%',
  },
  featureText: {
    flexShrink: 1,
    fontFamily: typography.fontFamily.bodyMedium,
    fontSize: typography.size.xs,
    lineHeight: typography.size.xs * 1.3,
  },
  price: {
    fontFamily: typography.fontFamily.display,
    fontSize: typography.size.xl,
    color: colors.text.primary,
  },
  priceSuffix: {
    fontFamily: typography.fontFamily.body,
    fontSize: typography.size.base,
    color: colors.text.secondary,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  detailsLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    minHeight: 30,
  },
  detailsText: {
    fontFamily: typography.fontFamily.bodySemiBold,
    fontSize: typography.size.sm,
    color: colors.text.secondary,
  },
});
