import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ImgPlaceholder } from '../components/ImgPlaceholder';
import { Screen } from '../components/Screen';
import { PET } from '../data';
import { useGroomingFlow } from '../GroomingFlowContext';
import type { GroomingNav } from '../navigation';
import { groomingColors, groomingSpacing } from '../theme';

type Props = {
  nav: GroomingNav;
};

/** 01 — entry screen: "What does Joe need today?" Grooming vs Veterinary. */
export function ServicePickerScreen({ nav }: Props) {
  const { setActiveTab } = useGroomingFlow();

  return (
    <Screen>
      <View style={styles.nav}>
        <View style={styles.petRow}>
          <ImgPlaceholder label="img" style={styles.avatar} />
          <View style={styles.petText}>
            <Text style={styles.petName}>{PET.name}</Text>
            <Text style={styles.petSubtitle}>
              {PET.species} · {PET.ageLabel}
            </Text>
          </View>
        </View>
        <Text style={styles.switchPet}>Switch pet</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.heading}>What does {PET.name}{'\n'}need today?</Text>

        <View style={styles.cards}>
          <Pressable
            style={styles.card}
            accessibilityRole="button"
            onPress={() => {
              setActiveTab('grooming');
              nav.navigate({ screen: 'catalogue' });
            }}
          >
            <ImgPlaceholder label="grooming photo" style={styles.cardImage} />
            <View style={styles.cardBody}>
              <View style={styles.cardTitleRow}>
                <Text style={styles.cardTitle}>Grooming</Text>
                <Text style={styles.cardPrice}>from ₹699</Text>
              </View>
              <Text style={styles.cardDesc}>Bath, coat, nails, tick & flea. 45–90 minutes with one groomer.</Text>
            </View>
          </Pressable>

          <Pressable
            style={styles.card}
            accessibilityRole="button"
            onPress={() => {
              setActiveTab('veterinary');
              nav.navigate({ screen: 'catalogue' });
            }}
          >
            <ImgPlaceholder label="clinic photo" style={styles.cardImage} />
            <View style={styles.cardBody}>
              <View style={styles.cardTitleRow}>
                <Text style={styles.cardTitle}>Veterinary</Text>
                <Text style={styles.cardPrice}>from ₹500</Text>
              </View>
              <Text style={styles.cardDesc}>Consult a doctor. 6 available near you today.</Text>
            </View>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  nav: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: groomingSpacing.gutter,
  },
  petRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minWidth: 0,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  petText: {
    minWidth: 0,
  },
  petName: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 16,
    color: groomingColors.text,
  },
  petSubtitle: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 12,
    color: groomingColors.textTertiary,
    marginTop: 1,
  },
  switchPet: {
    fontFamily: 'InstrumentSans_500Medium',
    fontSize: 13,
    color: groomingColors.accent,
  },
  content: {
    flex: 1,
    paddingHorizontal: groomingSpacing.gutter,
    paddingBottom: 20,
    gap: 20,
  },
  heading: {
    fontFamily: 'InstrumentSans_700Bold',
    fontSize: 26,
    lineHeight: 31,
    letterSpacing: -0.4,
    color: groomingColors.text,
  },
  cards: {
    flex: 1,
    gap: 12,
  },
  card: {
    flex: 1,
    minHeight: 200,
    borderWidth: 1,
    borderColor: groomingColors.border,
    borderRadius: 16,
    backgroundColor: groomingColors.cardBg,
    overflow: 'hidden',
  },
  cardImage: {
    flex: 1,
  },
  cardBody: {
    padding: 14,
    gap: 6,
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 12,
  },
  cardTitle: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 15.5,
    color: groomingColors.text,
  },
  cardPrice: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 15,
    color: groomingColors.text,
    fontVariant: ['tabular-nums'],
  },
  cardDesc: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 13.5,
    lineHeight: 19,
    color: groomingColors.textSecondary,
  },
});
