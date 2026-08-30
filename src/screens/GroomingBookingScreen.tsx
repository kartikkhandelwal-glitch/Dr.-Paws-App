import Feather from '@expo/vector-icons/Feather';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import React, { useMemo, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BookingSummaryBar } from '../components/BookingSummaryBar';
import { CareLevelPill } from '../components/CareLevelPill';
import { EyebrowLabel } from '../components/EyebrowLabel';
import { GroomingService, GroomingServiceCard, ServiceTier } from '../components/GroomingServiceCard';
import { IconBadge } from '../components/IconBadge';
import { SegmentedTabs } from '../components/SegmentedTabs';
import { colors, spacing, typography } from '../theme/tokens';

type CareLevel = 'regular' | 'premium' | 'medicated';

const CARE_LEVEL_TIERS: Record<CareLevel, ServiceTier[]> = {
  regular: ['everyday'],
  premium: ['everyday', 'premium'],
  medicated: ['everyday', 'premium', 'medicated'],
};

const SERVICES: GroomingService[] = [
  {
    id: 'regular-grooming',
    name: 'Regular Grooming',
    meta: 'Bath, coat, nails, ears',
    durationLabel: '50-60 min',
    featureText: 'Keeps your pet fresh, clean and tangle free',
    featureIcon: 'feather',
    price: 799,
    tier: 'everyday',
  },
  {
    id: 'regular-grooming-plus',
    name: 'Regular Grooming Plus',
    meta: 'Bath, coat, nails, ears, gland cleaning',
    durationLabel: '60-70 min',
    featureText: 'Keeps your pet fresh, clean and tangle free',
    featureIcon: 'feather',
    price: 999,
    tier: 'everyday',
  },
  {
    id: 'mud-to-clean-reset',
    name: 'Mud to Clean Reset',
    meta: 'Deep bath, balance, rebuild coat',
    durationLabel: '50-60 min',
    featureText: 'Deep cleanse for dirty or outdoor living pets',
    featureIcon: 'sun',
    price: 1499,
    tier: 'premium',
  },
  {
    id: 'spa-deshed',
    name: 'Spa & De-shed Therapy',
    meta: 'Undercoat wash, blow-dry, de-shed',
    durationLabel: '70-90 min',
    featureText: 'Cuts loose fur and seasonal shedding at the root',
    featureIcon: 'sun',
    price: 1899,
    tier: 'premium',
  },
  {
    id: 'medicated-shampoo',
    name: 'Medicated Coat Treatment',
    meta: 'Vet-prescribed shampoo, soothing rinse',
    durationLabel: '60-75 min',
    featureText: 'For allergies, fungal spots or itchy, irritated skin',
    featureIcon: 'shield',
    price: 1699,
    tier: 'medicated',
  },
];

type Props = {
  petName?: string;
  clinicName?: string;
  onBack?: () => void;
};

export function GroomingBookingScreen({ petName = 'Benji', clinicName = 'Dr. Paws Bandra', onBack }: Props) {
  const insets = useSafeAreaInsets();
  const [activeTopTab, setActiveTopTab] = useState(0); // 0 = Grooming, 1 = Veterinary
  const [careLevel, setCareLevel] = useState<CareLevel>('premium');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const visibleTiers = CARE_LEVEL_TIERS[careLevel];
  const everydayServices = SERVICES.filter((s) => s.tier === 'everyday' && visibleTiers.includes('everyday'));
  const premiumServices = SERVICES.filter((s) => s.tier === 'premium' && visibleTiers.includes('premium'));
  const medicatedServices = SERVICES.filter((s) => s.tier === 'medicated' && visibleTiers.includes('medicated'));

  const selectedServices = useMemo(
    () => SERVICES.filter((s) => selectedIds.has(s.id)),
    [selectedIds],
  );

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + spacing.sm, paddingBottom: spacing['3xl'] + (selectedServices.length > 0 ? 96 : 0) },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            hitSlop={10}
            style={styles.backButton}
          >
            <Feather name="chevron-left" size={24} color={colors.text.primary} />
          </Pressable>

          <IconBadge backgroundColor={colors.brand.greenSmoke} size={40}>
            <MaterialCommunityIcons name="paw" size={18} color={colors.brand.white} />
          </IconBadge>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Book for {petName}</Text>
            <View style={styles.headerMetaRow}>
              <Feather name="map-pin" size={12} color={colors.text.secondary} />
              <Text style={styles.headerMeta}>{clinicName}</Text>
            </View>
          </View>
        </View>

        {/* Grooming / Veterinary tabs */}
        <View style={styles.section}>
          <SegmentedTabs tabs={['Grooming', 'Veterinary']} activeIndex={activeTopTab} onChange={setActiveTopTab} />
        </View>

        {activeTopTab === 0 ? (
          <>
            {/* Care level selector */}
            <View style={[styles.section, styles.pillRow]}>
              <CareLevelPill
                label="Premium"
                selected={careLevel === 'premium'}
                icon={
                  <Feather
                    name="star"
                    size={13}
                    color={careLevel === 'premium' ? colors.brand.amber : colors.text.secondary}
                  />
                }
                onPress={() => setCareLevel('premium')}
              />
              <CareLevelPill
                label="Regular"
                selected={careLevel === 'regular'}
                icon={
                  <Feather
                    name="package"
                    size={13}
                    color={careLevel === 'regular' ? colors.brand.white : colors.text.secondary}
                  />
                }
                onPress={() => setCareLevel('regular')}
              />
              <CareLevelPill
                label="Medicated"
                selected={careLevel === 'medicated'}
                icon={
                  <Feather
                    name="shield"
                    size={13}
                    color={careLevel === 'medicated' ? colors.brand.white : colors.text.secondary}
                  />
                }
                onPress={() => setCareLevel('medicated')}
              />
            </View>

            {everydayServices.length > 0 && (
              <View style={styles.section}>
                <SectionHeading icon="sun" title="Everyday Care" subtitle="Essential cleaning for a clean, happy pet" />
                <View style={styles.cardsStack}>
                  {everydayServices.map((service) => (
                    <GroomingServiceCard
                      key={service.id}
                      service={service}
                      selected={selectedIds.has(service.id)}
                      onToggleSelect={() => toggleSelect(service.id)}
                      onViewDetails={() => {}}
                    />
                  ))}
                </View>
              </View>
            )}

            {premiumServices.length > 0 && (
              <View style={styles.section}>
                <SectionHeading icon="sun" title="Premium Care" subtitle="Choose by what the coat needs" />
                <View style={styles.cardsStack}>
                  {premiumServices.map((service) => (
                    <GroomingServiceCard
                      key={service.id}
                      service={service}
                      selected={selectedIds.has(service.id)}
                      onToggleSelect={() => toggleSelect(service.id)}
                      onViewDetails={() => {}}
                    />
                  ))}
                </View>
              </View>
            )}

            {medicatedServices.length > 0 && (
              <View style={[styles.section, styles.lastSection]}>
                <SectionHeading icon="shield" title="Medicated Care" subtitle="Vet-guided treatment for skin & coat conditions" />
                <View style={styles.cardsStack}>
                  {medicatedServices.map((service) => (
                    <GroomingServiceCard
                      key={service.id}
                      service={service}
                      selected={selectedIds.has(service.id)}
                      onToggleSelect={() => toggleSelect(service.id)}
                      onViewDetails={() => {}}
                    />
                  ))}
                </View>
              </View>
            )}
          </>
        ) : (
          <View style={[styles.section, styles.emptyState]}>
            <MaterialCommunityIcons name="stethoscope" size={28} color={colors.text.tertiary} />
            <Text style={styles.emptyTitle}>Veterinary booking coming soon</Text>
            <Text style={styles.emptySubtitle}>Switch back to Grooming to book a visit for {petName}.</Text>
          </View>
        )}
      </ScrollView>

      <BookingSummaryBar
        selectedServices={selectedServices}
        bottomInset={insets.bottom}
        onContinue={() => {}}
      />
    </View>
  );
}

function SectionHeading({
  icon,
  title,
  subtitle,
}: {
  icon: React.ComponentProps<typeof Feather>['name'];
  title: string;
  subtitle: string;
}) {
  return (
    <View style={styles.sectionHeading}>
      <View style={styles.sectionHeadingRow}>
        <Feather name={icon} size={16} color={colors.brand.wedgewood} />
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      <Text style={styles.sectionSubtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  content: {
    gap: spacing['2xl'],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  backButton: {
    minWidth: 32,
    minHeight: 44,
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  headerTitle: {
    fontFamily: typography.fontFamily.display,
    fontSize: typography.size.xl,
    color: colors.text.primary,
  },
  headerMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  headerMeta: {
    fontFamily: typography.fontFamily.body,
    fontSize: typography.size.sm,
    color: colors.text.secondary,
  },
  section: {
    marginHorizontal: spacing.xl,
    gap: spacing.md,
  },
  lastSection: {
    marginBottom: 0,
  },
  pillRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  sectionHeading: {
    gap: 2,
  },
  sectionHeadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.display,
    fontSize: typography.size.lg,
    color: colors.text.primary,
  },
  sectionSubtitle: {
    fontFamily: typography.fontFamily.body,
    fontSize: typography.size.sm,
    color: colors.text.secondary,
    marginLeft: 22,
  },
  cardsStack: {
    gap: spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing['4xl'],
  },
  emptyTitle: {
    fontFamily: typography.fontFamily.display,
    fontSize: typography.size.lg,
    color: colors.text.primary,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontFamily: typography.fontFamily.body,
    fontSize: typography.size.base,
    color: colors.text.secondary,
    textAlign: 'center',
    maxWidth: 260,
  },
});
