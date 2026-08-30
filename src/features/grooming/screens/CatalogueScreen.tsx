import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { CardShell } from '../components/CardShell';
import { CtaFooter } from '../components/CtaFooter';
import { ImgPlaceholder } from '../components/ImgPlaceholder';
import { NavBar } from '../components/NavBar';
import { Pill } from '../components/Pill';
import { Screen } from '../components/Screen';
import { TabBar } from '../components/TabBar';
import { Tag } from '../components/Tag';
import { CATALOGUE_ITEMS, CLINIC, PET, VETERINARY_DOCTORS, type CatalogueItem } from '../data';
import { useGroomingFlow } from '../GroomingFlowContext';
import type { GroomingNav } from '../navigation';
import { groomingColors, groomingSpacing } from '../theme';

type Props = {
  nav: GroomingNav;
};

type Filter = 'all' | 'regular' | 'medicated' | 'ritual';

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'regular', label: 'Regular' },
  { key: 'medicated', label: 'Medicated' },
  { key: 'ritual', label: 'Coat rituals' },
];

/** 02 (grooming) / 02b (veterinary) — single catalogue screen, tab-switched. */
export function CatalogueScreen({ nav }: Props) {
  const flow = useGroomingFlow();
  const [filter, setFilter] = useState<Filter>('all');

  const items = useMemo(
    () => (filter === 'all' ? CATALOGUE_ITEMS : CATALOGUE_ITEMS.filter((i) => i.type === filter)),
    [filter],
  );

  const selectedItem = flow.selection
    ? CATALOGUE_ITEMS.find((i) => i.id === flow.selection?.itemId)
    : undefined;

  return (
    <Screen>
      <NavBar
        title={`Book for ${PET.name}`}
        subtitle={CLINIC.name}
        onBack={() => nav.goBack()}
        basketTotal={flow.basketTotal}
      />
      <TabBar active={flow.activeTab} onChange={flow.setActiveTab} groomingKept={!!flow.selection} />

      {flow.activeTab === 'grooming' ? (
        <>
          <View style={styles.pillsRow}>
            {FILTERS.map((f) => (
              <Pill key={f.key} label={f.label} selected={filter === f.key} onPress={() => setFilter(f.key)} />
            ))}
          </View>
          <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
            {items.map((item, idx) => (
              <React.Fragment key={item.id}>
                {item.type === 'ritual' && (idx === 0 || items[idx - 1].type !== 'ritual') ? (
                  <Text style={styles.ritualLabel}>₹1,499 EACH · CHOOSE BY WHAT THE COAT NEEDS</Text>
                ) : null}
                <CatalogueCard item={item} onAdd={() => nav.openAddSheet(item.id)} onDetail={() => {
                  if (item.type === 'medicated') nav.navigate({ screen: 'medicated-detail' });
                  else if (item.type === 'ritual') nav.navigate({ screen: 'package-detail', itemId: item.id });
                }} />
              </React.Fragment>
            ))}
          </ScrollView>
          {selectedItem ? (
            <CtaFooter
              label={selectedItem.name}
              suffix={`Continue ₹${flow.basketTotal.toLocaleString('en-IN')}`}
              onPress={() => nav.navigate({ screen: 'date-time' })}
            />
          ) : null}
        </>
      ) : (
        <VeterinaryTab groomingSelection={selectedItem} onResume={() => {
          flow.setActiveTab('grooming');
          nav.navigate({ screen: 'date-time' });
        }} />
      )}
    </Screen>
  );
}

function CatalogueCard({
  item,
  onAdd,
  onDetail,
}: {
  item: CatalogueItem;
  onAdd: () => void;
  onDetail: () => void;
}) {
  const showDetailLink = item.type !== 'regular';
  return (
    <CardShell padded>
      <View style={styles.cardRow}>
        <ImgPlaceholder label="img" style={styles.thumb} />
        <View style={styles.cardBody}>
          <View style={styles.cardTitleRow}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardPrice}>₹{item.price.toLocaleString('en-IN')}</Text>
          </View>
          <Text style={styles.cardDesc} numberOfLines={2}>
            {item.type === 'regular' || item.type === 'medicated'
              ? `${item.description} · ${item.durationLabel}`
              : item.description}
          </Text>
          {item.tag ? <Tag label={item.tag} quiet /> : null}
          <View style={styles.cardActions}>
            <Pill label="Add" strong onPress={onAdd} />
            {showDetailLink ? (
              <Pressable onPress={onDetail} hitSlop={8}>
                <Text style={styles.detailLink}>What&apos;s in it ›</Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      </View>
    </CardShell>
  );
}

function VeterinaryTab({
  groomingSelection,
  onResume,
}: {
  groomingSelection?: CatalogueItem;
  onResume: () => void;
}) {
  const [filter, setFilter] = useState('all');
  return (
    <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
      {groomingSelection ? (
        <Pressable style={styles.savedStrip} onPress={onResume} accessibilityRole="button">
          <View style={styles.savedText}>
            <Text style={styles.savedTitle}>
              {groomingSelection.name} kept for {PET.name}
            </Text>
            <Text style={styles.savedSubtitle}>not booked yet</Text>
          </View>
          <Text style={styles.resumeLink}>Resume</Text>
        </Pressable>
      ) : null}
      <View style={styles.pillsRow}>
        <Pill label="All" selected={filter === 'all'} onPress={() => setFilter('all')} />
        <Pill label="Dermatology" selected={filter === 'dermatology'} onPress={() => setFilter('dermatology')} />
        <Pill label="Dental" selected={filter === 'dental'} onPress={() => setFilter('dental')} />
      </View>
      {VETERINARY_DOCTORS.map((doc) => (
        <CardShell key={doc.id} padded>
          {'tags' in doc && doc.tags ? (
            <View style={styles.cardRow}>
              <ImgPlaceholder label="img" style={[styles.thumb, styles.avatarThumb]} />
              <View style={styles.cardBody}>
                <View style={styles.cardTitleRow}>
                  <Text style={styles.cardTitle}>{doc.name}</Text>
                  <Text style={styles.cardPrice}>₹{doc.price}</Text>
                </View>
                <View style={styles.tagRow}>
                  {doc.tags.map((t) => (
                    <Tag key={t} label={t} quiet />
                  ))}
                </View>
                <Text style={styles.cardDesc}>{doc.subtitle}</Text>
              </View>
            </View>
          ) : (
            <View style={styles.betweenRow}>
              <View>
                <Text style={styles.cardTitle}>{doc.name}</Text>
                <Text style={styles.cardDesc}>{doc.subtitle}</Text>
              </View>
              <Text style={styles.cardPrice}>₹{doc.price}</Text>
            </View>
          )}
        </CardShell>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: groomingSpacing.gutter,
    paddingTop: 16,
  },
  scroll: {
    gap: 14,
    paddingHorizontal: groomingSpacing.gutter,
    paddingTop: 16,
    paddingBottom: 20,
  },
  ritualLabel: {
    fontFamily: 'InstrumentSans_700Bold',
    fontSize: 11,
    letterSpacing: 0.9,
    color: groomingColors.textMuted,
    paddingTop: 4,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: 12,
  },
  avatarThumb: {
    width: 52,
    height: 52,
    borderRadius: 26,
  },
  cardBody: {
    flex: 1,
    minWidth: 0,
    gap: 8,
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
  tagRow: {
    flexDirection: 'row',
    gap: 8,
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  detailLink: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 12,
    color: groomingColors.accent,
  },
  savedStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: groomingColors.accentBorder,
    backgroundColor: groomingColors.accentBg,
    borderRadius: 12,
  },
  savedText: {
    flex: 1,
    gap: 2,
  },
  savedTitle: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 13.5,
    color: groomingColors.text,
  },
  savedSubtitle: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 12,
    color: groomingColors.textTertiary,
  },
  resumeLink: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 13,
    color: groomingColors.accent,
  },
  betweenRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
