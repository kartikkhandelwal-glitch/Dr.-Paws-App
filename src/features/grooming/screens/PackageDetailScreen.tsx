import Feather from '@expo/vector-icons/Feather';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BasketPill } from '../components/BasketPill';
import { CtaFooter } from '../components/CtaFooter';
import { Divider } from '../components/Divider';
import { ImgPlaceholder } from '../components/ImgPlaceholder';
import { Label } from '../components/Label';
import { Pill } from '../components/Pill';
import { Screen } from '../components/Screen';
import { Tag } from '../components/Tag';
import { getCatalogueItem, RITUAL_ITEMS } from '../data';
import { useGroomingFlow } from '../GroomingFlowContext';
import type { GroomingNav } from '../navigation';
import { groomingColors, groomingSpacing } from '../theme';

type Props = {
  nav: GroomingNav;
  itemId: string;
};

/** 03 — ritual package detail, reachable only via "What's in it". Sibling packages swap in place. */
export function PackageDetailScreen({ nav, itemId }: Props) {
  const flow = useGroomingFlow();
  const [currentId, setCurrentId] = useState(itemId);
  const item = getCatalogueItem(currentId) ?? RITUAL_ITEMS[0];
  const siblings = RITUAL_ITEMS.filter((r) => r.id !== item.id);

  return (
    <Screen topInset={false}>
      <View style={styles.hero}>
        <ImgPlaceholder label="coat before / after" style={StyleSheet.absoluteFill} />
        <HeroOverlay onBack={() => nav.goBack()} basketTotal={flow.basketTotal} />
      </View>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.headBlock}>
          <View style={styles.titleRow}>
            <Text style={styles.h2}>{item.name}</Text>
            <Text style={styles.h2}>₹{item.price.toLocaleString('en-IN')}</Text>
          </View>
          <Text style={styles.body}>{item.description}</Text>
          <View style={styles.metaRow}>
            <View style={styles.meta}>
              <View style={styles.dot} />
              <Text style={styles.metaText}>{item.durationLabel}</Text>
            </View>
            <Tag label="Premium package" />
          </View>
        </View>
        <Divider />
        <View style={styles.productsBlock}>
          <Label>WHAT WE USE, IN ORDER</Label>
          {item.products?.map((p, i) => (
            <View key={p.id} style={styles.productRow}>
              <Text style={styles.productIndex}>{i + 1}</Text>
              <Text style={styles.productName}>{p.name}</Text>
            </View>
          ))}
        </View>
        <Divider />
        <View style={styles.siblingsBlock}>
          <Label>OTHER PACKAGES, SAME PRICE</Label>
          <View style={styles.pillsRow}>
            {siblings.map((s) => (
              <Pill key={s.id} label={s.name} onPress={() => setCurrentId(s.id)} />
            ))}
          </View>
        </View>
      </ScrollView>
      <CtaFooter label="Add package" suffix={`₹${item.price.toLocaleString('en-IN')}`} onPress={() => nav.openAddSheet(item.id)} />
    </Screen>
  );
}

function HeroOverlay({ onBack, basketTotal }: { onBack: () => void; basketTotal: number }) {
  return (
    <View style={styles.heroOverlay}>
      <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Back" style={styles.heroBack}>
        <Feather name="chevron-left" size={18} color={groomingColors.textSecondary} />
      </Pressable>
      <View style={styles.heroBasket}>
        <BasketPill total={basketTotal} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    height: 200,
    backgroundColor: groomingColors.imgPlaceholderBg,
  },
  heroOverlay: {
    position: 'absolute',
    left: groomingSpacing.gutter,
    right: groomingSpacing.gutter,
    top: 52,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroBack: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBasket: {
    backgroundColor: '#ffffff',
    borderRadius: 999,
  },
  scroll: {
    gap: 18,
    paddingHorizontal: groomingSpacing.gutter,
    paddingTop: 18,
    paddingBottom: 20,
  },
  headBlock: {
    gap: 8,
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
  body: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 13.5,
    lineHeight: 20,
    color: groomingColors.textSecondary,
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
  productsBlock: {
    gap: 16,
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
  },
  productIndex: {
    width: 14,
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 12,
    color: groomingColors.textTertiary,
    fontVariant: ['tabular-nums'],
  },
  productName: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 14.5,
    color: groomingColors.text,
  },
  siblingsBlock: {
    gap: 8,
  },
  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
