import Feather from '@expo/vector-icons/Feather';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabBar } from '../components/BottomTabBar';
import { Card } from '../components/Card';
import { EyebrowLabel } from '../components/EyebrowLabel';
import { IconBadge } from '../components/IconBadge';
import { Pill } from '../components/Pill';
import { ServiceTile } from '../components/ServiceTile';
import { StatTile } from '../components/StatTile';
import { colors, radii, spacing, typography } from '../theme/tokens';

type Props = {
  onNavigateToGrooming?: () => void;
};

export function HomeScreen({ onNavigateToGrooming }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + spacing.sm },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top nav: home clinic + parent profile */}
        <View style={styles.topNav}>
          <Pressable accessibilityRole="button" accessibilityLabel="Home clinic">
            <IconBadge backgroundColor={colors.brand.navy} size={40}>
              <Feather name="map-pin" size={18} color={colors.brand.white} />
            </IconBadge>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Your profile">
            <IconBadge backgroundColor={colors.brand.amber} size={40}>
              <Feather name="user" size={18} color={colors.brand.navy} />
            </IconBadge>
          </Pressable>
        </View>

        {/* Pet greeting / switcher */}
        <Pressable style={styles.greeting} accessibilityRole="button" accessibilityLabel="Switch pet">
          <View style={styles.greetingRow}>
            <IconBadge backgroundColor={colors.brand.greenSmoke} size={32}>
              <MaterialCommunityIcons name="paw" size={16} color={colors.brand.white} />
            </IconBadge>
            <Text style={styles.greetingTitle}>Hey Benji!</Text>
            <Feather name="chevron-down" size={16} color={colors.text.primary} />
          </View>
          <Text style={styles.greetingSubtitle}>How is Benji feeling today?</Text>
        </Pressable>

        {/* Preventive-care wellness banner */}
        <Card backgroundColor={colors.brand.amber} style={styles.banner}>
          <EyebrowLabel color="rgba(54,74,94,0.7)">Preventive Care</EyebrowLabel>
          <Text style={styles.bannerHeading}>Keep Benji happy{'\n'}& healthy</Text>
          <Text style={styles.bannerSubtitle}>Book a seasonal wellness check today.</Text>
          <View style={styles.bannerFooter}>
            <Pressable style={styles.ctaButton} accessibilityRole="button">
              <Text style={styles.ctaLabel}>Learn more</Text>
            </Pressable>
            <View style={styles.dots}>
              {[0, 1, 2].map((i) => (
                <View
                  key={i}
                  style={[styles.dot, { opacity: i === 0 ? 0.85 : 0.3 }]}
                />
              ))}
            </View>
          </View>
        </Card>

        {/* Book your next visit */}
        <View style={styles.section}>
          <EyebrowLabel>Let&apos;s book your next visit</EyebrowLabel>
          <View style={styles.tilesRow}>
            <ServiceTile
              label="Vet Check"
              backgroundColor={colors.brand.greenSmoke}
              icon={<MaterialCommunityIcons name="stethoscope" size={22} color={colors.brand.navy} />}
            />
            <ServiceTile
              label="Grooming"
              backgroundColor={colors.brand.amber}
              icon={<Feather name="scissors" size={20} color={colors.brand.navy} />}
              onPress={onNavigateToGrooming}
            />
          </View>
        </View>

        {/* Upcoming appointment */}
        <Card bordered style={styles.section}>
          <View style={styles.cardHeaderRow}>
            <EyebrowLabel color={colors.brand.wedgewood}>Upcoming Visit</EyebrowLabel>
            <Pill label="Confirmed" backgroundColor={colors.status.successBg} textColor={colors.status.successText} />
          </View>
          <Text style={styles.appointmentTitle}>Benji · Wellness Check</Text>
          <View style={styles.metaRow}>
            <Feather name="calendar" size={16} color={colors.brand.wedgewood} />
            <Text style={styles.metaText}>Tomorrow, 10:30 AM · Dr. Sarah Lim</Text>
          </View>
          <View style={styles.divider} />
          <Pressable style={styles.footerRow} accessibilityRole="button">
            <Text style={styles.footerLink}>View details</Text>
            <Feather name="chevron-right" size={18} color={colors.text.primary} />
          </Pressable>
        </Card>

        {/* Pet health snapshot */}
        <View style={styles.section}>
          <EyebrowLabel>Benji&apos;s health</EyebrowLabel>
          <View style={styles.statsRow}>
            <StatTile
              label="Weight"
              value="8.2 kg"
              tint={colors.brand.countryBlue}
              icon={<MaterialCommunityIcons name="weight-kilogram" size={16} color={colors.brand.wedgewood} />}
            />
            <StatTile
              label="Vaccines"
              value="Up to date"
              tint={colors.brand.greenSmoke}
              icon={<Feather name="shield" size={15} color={colors.status.successText} />}
            />
            <StatTile
              label="Next dose"
              value="5 days"
              tint={colors.brand.fieryCoral}
              icon={<MaterialCommunityIcons name="pill" size={16} color={colors.brand.fieryCoral} />}
            />
          </View>
        </View>

        {/* Reports ready */}
        <Card backgroundColor={colors.brand.wedgewood} style={styles.reportsCard}>
          <IconBadge backgroundColor="rgba(255,255,255,0.18)" size={40}>
            <Feather name="clipboard" size={18} color={colors.brand.white} />
          </IconBadge>
          <View style={styles.reportsText}>
            <Text style={styles.reportsTitle}>Benji&apos;s reports are ready</Text>
            <Text style={styles.reportsSubtitle}>Tap to view lab results</Text>
          </View>
          <Feather name="chevron-right" size={18} color={colors.brand.white} />
        </Card>

        {/* Nearby clinics */}
        <View style={[styles.section, styles.lastSection]}>
          <EyebrowLabel>Near you</EyebrowLabel>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.clinicsRow}
          >
            {CLINICS.map((clinic) => (
              <Card key={clinic.name} bordered style={styles.clinicCard}>
                <Text style={styles.clinicName} numberOfLines={1}>
                  {clinic.name}
                </Text>
                <Text style={styles.clinicDistance}>{clinic.distance}</Text>
                <View style={styles.clinicRatingRow}>
                  <Feather name="star" size={13} color={colors.brand.amber} />
                  <Text style={styles.clinicRating}>{clinic.rating}</Text>
                </View>
              </Card>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      <BottomTabBar />
    </View>
  );
}

const CLINICS = [
  { name: 'Dr. Paws Bandra', distance: '1.2 km away', rating: '4.9' },
  { name: 'Dr. Paws Andheri', distance: '3.4 km away', rating: '4.8' },
  { name: 'Dr. Paws Powai', distance: '5.1 km away', rating: '4.7' },
];

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: spacing['3xl'],
    gap: spacing['2xl'],
  },
  topNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
  },
  greeting: {
    paddingHorizontal: spacing.xl,
    gap: 6,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  greetingTitle: {
    fontFamily: typography.fontFamily.display,
    fontSize: typography.size['2xl'],
    color: colors.text.primary,
  },
  greetingSubtitle: {
    fontFamily: typography.fontFamily.body,
    fontSize: typography.size.base,
    color: colors.text.secondary,
    marginLeft: 40,
  },
  banner: {
    marginHorizontal: spacing.xl,
    gap: spacing.sm,
    paddingVertical: spacing['2xl'],
  },
  bannerHeading: {
    fontFamily: typography.fontFamily.display,
    fontSize: typography.size.xl,
    lineHeight: typography.size.xl * 1.2,
    color: colors.text.primary,
    maxWidth: 230,
  },
  bannerSubtitle: {
    fontFamily: typography.fontFamily.body,
    fontSize: typography.size.base,
    color: 'rgba(54,74,94,0.75)',
    maxWidth: 230,
  },
  bannerFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  ctaButton: {
    backgroundColor: colors.brand.navy,
    borderRadius: radii.full,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    minHeight: 40,
    justifyContent: 'center',
  },
  ctaLabel: {
    fontFamily: typography.fontFamily.bodySemiBold,
    fontSize: typography.size.base,
    color: colors.brand.white,
  },
  dots: {
    flexDirection: 'row',
    gap: 5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.brand.navy,
  },
  section: {
    marginHorizontal: spacing.xl,
    gap: spacing.md,
  },
  lastSection: {
    marginHorizontal: 0,
    paddingHorizontal: spacing.xl,
  },
  tilesRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appointmentTitle: {
    fontFamily: typography.fontFamily.display,
    fontSize: typography.size.lg,
    color: colors.text.primary,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  metaText: {
    fontFamily: typography.fontFamily.body,
    fontSize: typography.size.base,
    color: colors.text.secondary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border.primary,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 30,
  },
  footerLink: {
    fontFamily: typography.fontFamily.bodySemiBold,
    fontSize: typography.size.base,
    color: colors.text.primary,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  reportsCard: {
    marginHorizontal: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  reportsText: {
    flex: 1,
    gap: 2,
  },
  reportsTitle: {
    fontFamily: typography.fontFamily.bodySemiBold,
    fontSize: typography.size.md,
    color: colors.brand.white,
  },
  reportsSubtitle: {
    fontFamily: typography.fontFamily.body,
    fontSize: typography.size.sm,
    color: 'rgba(255,255,255,0.8)',
  },
  clinicsRow: {
    gap: spacing.md,
    paddingRight: spacing.xl,
  },
  clinicCard: {
    width: 152,
    gap: 4,
  },
  clinicName: {
    fontFamily: typography.fontFamily.bodySemiBold,
    fontSize: typography.size.base,
    color: colors.text.primary,
  },
  clinicDistance: {
    fontFamily: typography.fontFamily.body,
    fontSize: typography.size.sm,
    color: colors.text.secondary,
  },
  clinicRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  clinicRating: {
    fontFamily: typography.fontFamily.bodySemiBold,
    fontSize: typography.size.sm,
    color: colors.text.primary,
  },
});
