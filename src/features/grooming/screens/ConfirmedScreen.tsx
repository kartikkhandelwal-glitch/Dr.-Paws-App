import Feather from '@expo/vector-icons/Feather';
import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { CardShell } from '../components/CardShell';
import { CtaFooter } from '../components/CtaFooter';
import { Divider } from '../components/Divider';
import { ImgPlaceholder } from '../components/ImgPlaceholder';
import { Screen } from '../components/Screen';
import { BEFORE_YOU_COME_NOTE, CLINIC, VET_CROSS_SELL } from '../data';
import { useGroomingFlow } from '../GroomingFlowContext';
import type { GroomingNav } from '../navigation';
import { groomingColors, groomingSpacing } from '../theme';

type Props = {
  nav: GroomingNav;
};

/** 07 — confirmed: no booking ID, just when/with/where, plus the vet cross-sell at the very bottom. */
export function ConfirmedScreen({ nav }: Props) {
  const flow = useGroomingFlow();

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.headBlock}>
          <View style={styles.checkCircle}>
            <Feather name="check" size={18} color={groomingColors.text} />
          </View>
          <View style={styles.headText}>
            <Text style={styles.heading}>Joe&apos;s groom{'\n'}is booked</Text>
            <Text style={styles.body}>We&apos;ll remind you 24 hours before.</Text>
          </View>
        </View>

        <CardShell>
          <View style={styles.detailsBlock}>
            <View style={styles.detailRow}>
              <Text style={styles.small}>When</Text>
              <Text style={styles.detailValue}>{flow.bookingDateTimeLabel ?? '—'}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.small}>With</Text>
              <Text style={styles.detailValue}>{CLINIC.groomer}, groomer</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.small}>Where</Text>
              <Text style={styles.detailValue}>{CLINIC.name}</Text>
            </View>
          </View>
          <Divider />
          <View style={styles.actionsRow}>
            <Pressable
              style={styles.actionButton}
              onPress={() => Alert.alert('Calendar', 'Adding to calendar is not part of this flow yet.')}
            >
              <Text style={styles.actionLabel}>Add to calendar</Text>
            </Pressable>
            <Pressable
              style={styles.actionButton}
              onPress={() => Alert.alert('Reschedule', 'Rescheduling is not part of this flow yet.')}
            >
              <Text style={styles.actionLabel}>Reschedule</Text>
            </Pressable>
          </View>
        </CardShell>

        <CardShell padded style={styles.beforeCard}>
          <Text style={styles.beforeTitle}>Before you come</Text>
          <Text style={styles.body}>{BEFORE_YOU_COME_NOTE}</Text>
        </CardShell>

        <Pressable
          style={styles.crossSell}
          onPress={() => {
            flow.setActiveTab('veterinary');
            nav.navigate({ screen: 'catalogue' });
          }}
        >
          <ImgPlaceholder label="img" style={styles.crossSellImage} />
          <View style={styles.crossSellText}>
            <Text style={styles.crossSellTitle}>{VET_CROSS_SELL.title}</Text>
            <Text style={styles.small}>{VET_CROSS_SELL.subtitle}</Text>
          </View>
          <Feather name="chevron-right" size={18} color={groomingColors.textMuted} />
        </Pressable>
      </ScrollView>
      <CtaFooter label="Done" ghost bordered={false} onPress={() => nav.exitFlow()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    gap: 20,
    paddingHorizontal: groomingSpacing.gutter,
    paddingTop: 36,
    paddingBottom: 20,
  },
  headBlock: {
    gap: 16,
  },
  checkCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: groomingColors.text,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headText: {
    gap: 6,
  },
  heading: {
    fontFamily: 'InstrumentSans_700Bold',
    fontSize: 24,
    lineHeight: 29,
    letterSpacing: -0.3,
    color: groomingColors.text,
  },
  body: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 13.5,
    lineHeight: 20,
    color: groomingColors.textSecondary,
  },
  detailsBlock: {
    gap: 16,
    padding: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  small: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 12,
    color: groomingColors.textTertiary,
  },
  detailValue: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 14.5,
    color: groomingColors.text,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    padding: 14,
  },
  actionButton: {
    flex: 1,
    height: 44,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: groomingColors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 13,
    color: groomingColors.text,
  },
  beforeCard: {
    gap: 6,
  },
  beforeTitle: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 14,
    color: groomingColors.text,
  },
  crossSell: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: groomingColors.border,
    borderRadius: 16,
    backgroundColor: groomingColors.cardBg,
  },
  crossSellImage: {
    width: 48,
    height: 48,
    borderRadius: 10,
  },
  crossSellText: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },
  crossSellTitle: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 14,
    color: groomingColors.text,
  },
});
