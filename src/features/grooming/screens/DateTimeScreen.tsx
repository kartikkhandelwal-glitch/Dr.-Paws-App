import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { CardShell } from '../components/CardShell';
import { CtaFooter } from '../components/CtaFooter';
import { DayCell } from '../components/DayCell';
import { Label } from '../components/Label';
import { NavBar } from '../components/NavBar';
import { Pill } from '../components/Pill';
import { Screen } from '../components/Screen';
import { SlotCell } from '../components/SlotCell';
import { TabBar } from '../components/TabBar';
import { AFTERNOON_SLOTS, CALENDAR_DAYS, CLINIC, getCatalogueItem, MONTH_LABEL, MORNING_SLOTS } from '../data';
import { useGroomingFlow } from '../GroomingFlowContext';
import type { GroomingNav } from '../navigation';
import { groomingColors, groomingSpacing } from '../theme';

type Props = {
  nav: GroomingNav;
};

/** 05 — date & time, with the inline delivery-mode toggle and calendar/slot grids. */
export function DateTimeScreen({ nav }: Props) {
  const flow = useGroomingFlow();
  const item = flow.selection ? getCatalogueItem(flow.selection.itemId) : undefined;
  const groomerDay = CALENDAR_DAYS.find((d) => d.isGroomerDay);

  return (
    <Screen>
      <NavBar
        title="Date & time"
        subtitle={item ? `${item.name} · ${item.durationLabel}` : undefined}
        onBack={() => nav.goBack()}
        basketTotal={flow.basketTotal}
      />
      <TabBar active={flow.activeTab} onChange={flow.setActiveTab} groomingKept={!!flow.selection} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.pillsRow}>
          <Pill label="At clinic" selected={flow.deliveryMode === 'clinic'} onPress={() => flow.setDeliveryMode('clinic')} />
          <Pill label="Home visit +₹200" selected={flow.deliveryMode === 'home'} onPress={() => flow.setDeliveryMode('home')} />
        </View>

        <CardShell padded style={styles.clinicCard}>
          <View>
            <Text style={styles.clinicName}>{CLINIC.name}</Text>
            <Text style={styles.clinicSubtitle}>
              {CLINIC.distanceLabel} · groomer {CLINIC.groomer}
            </Text>
          </View>
          <Pressable onPress={() => Alert.alert('Clinic', 'Clinic selection is not part of this flow yet.')}>
            <Text style={styles.changeLink}>Change</Text>
          </Pressable>
        </CardShell>

        <View style={styles.block}>
          <Label>{MONTH_LABEL}</Label>
          <View style={styles.dayGrid}>
            {CALENDAR_DAYS.map((d) => (
              <DayCell
                key={d.date}
                dayLabel={d.dayLabel}
                date={d.date}
                available={d.available}
                selected={flow.selectedDate === d.date}
                onPress={() => flow.setDate(d.date)}
              />
            ))}
          </View>
        </View>

        <View style={styles.block}>
          <Label>MORNING</Label>
          <View style={styles.slotGrid}>
            {MORNING_SLOTS.map((s) => (
              <SlotCell
                key={s.time}
                time={s.time}
                available={s.available}
                selected={flow.selectedSlot === s.time}
                onPress={() => flow.setSlot(s.time)}
              />
            ))}
          </View>
        </View>

        <View style={styles.block}>
          <Label>AFTERNOON</Label>
          <View style={styles.slotGrid}>
            {AFTERNOON_SLOTS.map((s) => (
              <SlotCell
                key={s.time}
                time={s.time}
                available={s.available}
                selected={flow.selectedSlot === s.time}
                onPress={() => flow.setSlot(s.time)}
              />
            ))}
          </View>
        </View>

        <Text style={styles.footnote}>
          Only start times that fit the full {item?.durationMinutes ?? 90} minutes are shown.
          {groomerDay ? ` ${cap(groomerDay.dayLabel)} ${groomerDay.date}${ordinalSuffix(groomerDay.date)} is ${CLINIC.groomer}'s day at this clinic.` : ''}
        </Text>
      </ScrollView>
      <CtaFooter
        label="Review booking"
        onPress={() => nav.navigate({ screen: 'review' })}
        disabled={flow.selectedDate == null || !flow.selectedSlot}
      />
    </Screen>
  );
}

function cap(s: string) {
  return s[0] + s.slice(1).toLowerCase();
}

function ordinalSuffix(n: number) {
  if (n % 10 === 1 && n % 100 !== 11) return 'st';
  if (n % 10 === 2 && n % 100 !== 12) return 'nd';
  if (n % 10 === 3 && n % 100 !== 13) return 'rd';
  return 'th';
}

const styles = StyleSheet.create({
  scroll: {
    gap: 22,
    paddingHorizontal: groomingSpacing.gutter,
    paddingTop: 18,
    paddingBottom: 20,
  },
  pillsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  clinicCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  clinicName: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 14.5,
    color: groomingColors.text,
  },
  clinicSubtitle: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 12,
    color: groomingColors.textTertiary,
    marginTop: 2,
  },
  changeLink: {
    fontFamily: 'InstrumentSans_500Medium',
    fontSize: 13,
    color: groomingColors.accent,
  },
  block: {
    gap: 8,
  },
  dayGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  slotGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  footnote: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 12,
    lineHeight: 17,
    color: groomingColors.textTertiary,
  },
});
