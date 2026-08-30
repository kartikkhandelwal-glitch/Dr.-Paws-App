import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

import { CardShell } from '../components/CardShell';
import { CtaFooter } from '../components/CtaFooter';
import { Divider } from '../components/Divider';
import { ImgPlaceholder } from '../components/ImgPlaceholder';
import { Label } from '../components/Label';
import { NavBar } from '../components/NavBar';
import { Pill } from '../components/Pill';
import { Screen } from '../components/Screen';
import { Tag } from '../components/Tag';
import { getCatalogueItem, PET } from '../data';
import { useGroomingFlow } from '../GroomingFlowContext';
import type { GroomingNav } from '../navigation';
import { groomingColors, groomingSpacing } from '../theme';

type Props = {
  nav: GroomingNav;
};

const ITEM = getCatalogueItem('medicated')!;

/** 03b — medicated grooming detail: shampoo info, bring-your-own-shampoo rule, prescription slot. */
export function MedicatedDetailScreen({ nav }: Props) {
  const flow = useGroomingFlow();
  const [prescriptionAdded, setPrescriptionAdded] = useState(false);

  return (
    <Screen>
      <NavBar
        title="Medicated grooming"
        subtitle={`${PET.name} · ${PET.species}`}
        onBack={() => nav.goBack()}
        basketTotal={flow.basketTotal}
      />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.headBlock}>
          <View style={styles.titleRow}>
            <Text style={styles.h2}>{ITEM.name}</Text>
            <Text style={styles.h2}>₹{ITEM.price.toLocaleString('en-IN')}</Text>
          </View>
          <View style={styles.metaRow}>
            <View style={styles.meta}>
              <View style={styles.dot} />
              <Text style={styles.metaText}>{ITEM.durationLabel}</Text>
            </View>
            <Tag label={ITEM.tag ?? 'Vet advised'} quiet />
          </View>
        </View>

        <CardShell padded>
          <View style={styles.productRow}>
            <ImgPlaceholder label="shampoo" style={styles.productImage} />
            <View style={styles.productText}>
              <Text style={styles.productName}>Mycosan Vet Anti-Fungal &amp; Anti-Bacterial Shampoo</Text>
              <Text style={styles.productNote}>Ketoconazole and Chlorhexidine Gluconate Foam</Text>
            </View>
          </View>
        </CardShell>

        <Text style={styles.body}>
          For medicated requirements, we use Mycosan Vet Anti-Fungal &amp; Anti-Bacterial Shampoo, containing
          Ketoconazole and Chlorhexidine Gluconate Foam.
        </Text>

        <Divider />

        <View style={styles.block}>
          <Label>IF JOE IS ON A TREATMENT PLAN</Label>
          <CardShell padded style={styles.treatmentCard}>
            <Text style={styles.treatmentText}>
              If any additional medicated shampoo or a specific combination is required as per the pet&apos;s
              treatment plan, the same needs to be brought by the pet parent from our store.
            </Text>
            <Pill label="Browse the store" strong onPress={() => Alert.alert('Store', 'Store browsing is not part of this flow yet.')} />
          </CardShell>
        </View>

        <View style={styles.block}>
          <Label>PRESCRIPTION</Label>
          <CardShell padded muted style={styles.prescriptionCard} onPress={() => setPrescriptionAdded((v) => !v)}>
            <Text style={styles.body}>Upload or pick from Joe&apos;s records</Text>
            <Text style={styles.prescriptionAction}>{prescriptionAdded ? 'Added' : 'Add'}</Text>
          </CardShell>
        </View>
      </ScrollView>
      <CtaFooter
        label="Add medicated groom"
        suffix={`₹${ITEM.price.toLocaleString('en-IN')}`}
        onPress={() => nav.openAddSheet(ITEM.id)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    gap: 18,
    paddingHorizontal: groomingSpacing.gutter,
    paddingTop: 18,
    paddingBottom: 20,
  },
  headBlock: {
    gap: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 12,
  },
  h2: {
    fontFamily: 'InstrumentSans_700Bold',
    fontSize: 19,
    letterSpacing: -0.19,
    color: groomingColors.text,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    borderWidth: 1.3,
    borderColor: groomingColors.textMuted,
  },
  metaText: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 12,
    color: groomingColors.textSecondary,
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
  },
  productImage: {
    width: 72,
    height: 96,
    borderRadius: 12,
  },
  productText: {
    flex: 1,
    minWidth: 0,
    gap: 6,
  },
  productName: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 15.5,
    color: groomingColors.text,
  },
  productNote: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 12,
    color: groomingColors.textTertiary,
  },
  body: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 13.5,
    lineHeight: 20,
    color: groomingColors.textSecondary,
  },
  block: {
    gap: 8,
  },
  treatmentCard: {
    gap: 8,
    backgroundColor: groomingColors.accentBg,
    borderColor: groomingColors.accentBorder,
  },
  treatmentText: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 13.5,
    lineHeight: 20,
    color: groomingColors.text,
  },
  prescriptionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 64,
  },
  prescriptionAction: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 13,
    color: groomingColors.accent,
  },
});
