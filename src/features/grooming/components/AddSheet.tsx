import React, { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  ALL_SERVICES,
  COLOGNE_OPTIONS,
  DEFAULT_CHECKED_SERVICE_IDS,
  DEFAULT_COLOGNE_ID,
  getCatalogueItem,
  getService,
  PET,
  RECOMMENDED_PRODUCTS,
  TOP_SERVICE_IDS,
  type GroomingService,
} from '../data';
import type { CommittedSelection } from '../GroomingFlowContext';
import { groomingColors, groomingSpacing } from '../theme';
import { CtaFooter } from './CtaFooter';
import { Divider } from './Divider';
import { ImgPlaceholder } from './ImgPlaceholder';
import { Label } from './Label';
import { Pill } from './Pill';

type Props = {
  visible: boolean;
  itemId: string | null;
  onClose: () => void;
  onSubmit: (selection: CommittedSelection) => void;
};

const COAT_AND_CUT_IDS = [
  'dematting',
  'de-shedding',
  'hair-shaping',
  'hair-cut',
  'face-shaping',
  'hair-highlights',
  'oil-massage',
];
const HYGIENE_IDS = ['anal-gland-expression', 'nail-trimming', 'sanitary-trims', 'ear-cleaning', 'teeth-brushing'];

/** 04 / 04b — the same bottom sheet, opened on Add, never a separate screen. */
export function AddSheet({ visible, itemId, onClose, onSubmit }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [serviceFilter, setServiceFilter] = useState<'all' | 'coat' | 'hygiene'>('all');
  const [serviceIds, setServiceIds] = useState<string[]>(DEFAULT_CHECKED_SERVICE_IDS);
  const [cologneId, setCologneId] = useState(DEFAULT_COLOGNE_ID);
  const [productIds, setProductIds] = useState<string[]>([]);

  useEffect(() => {
    if (visible) {
      setExpanded(false);
      setServiceFilter('all');
      setServiceIds(DEFAULT_CHECKED_SERVICE_IDS);
      setCologneId(DEFAULT_COLOGNE_ID);
      setProductIds([]);
    }
  }, [visible, itemId]);

  const item = itemId ? getCatalogueItem(itemId) : undefined;
  if (!item) return null;

  const servicesTotal = serviceIds.reduce((sum, id) => sum + (getService(id)?.price ?? 0), 0);
  const productsTotal = productIds.reduce((sum, id) => {
    const p = RECOMMENDED_PRODUCTS.find((pr) => pr.id === id);
    return sum + (p?.price ?? 0);
  }, 0);
  const total = item.price + servicesTotal + productsTotal;

  const toggleService = (id: string) => {
    const service = getService(id);
    if (!service?.available) return;
    setServiceIds((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));
  };

  const toggleProduct = (id: string) => {
    setProductIds((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
  };

  const submit = (opts?: { skip?: boolean }) => {
    if (opts?.skip) {
      onSubmit({ itemId: item.id, serviceIds: [], cologneId: DEFAULT_COLOGNE_ID, productIds: [] });
    } else {
      onSubmit({ itemId: item.id, serviceIds, cologneId, productIds });
    }
  };

  const visibleServices = expanded
    ? ALL_SERVICES.filter((s) =>
        serviceFilter === 'all'
          ? true
          : serviceFilter === 'coat'
            ? COAT_AND_CUT_IDS.includes(s.id)
            : HYGIENE_IDS.includes(s.id),
      )
    : ALL_SERVICES.filter((s) => TOP_SERVICE_IDS.includes(s.id));

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} accessibilityRole="button" accessibilityLabel="Dismiss" />
      <View style={styles.sheet}>
        <View style={styles.header}>
          <View style={styles.grabber} />
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>{expanded ? 'All grooming services' : `Anything else for ${PET.name}?`}</Text>
            <Pressable onPress={expanded ? () => setExpanded(false) : () => submit({ skip: true })} hitSlop={8}>
              <Text style={styles.headerAction}>{expanded ? 'Close' : 'Skip'}</Text>
            </Pressable>
          </View>
          <Text style={styles.subtitle}>
            {item.name} · ₹{item.price.toLocaleString('en-IN')} · {item.durationLabel}
          </Text>
        </View>

        {expanded ? (
          <View style={styles.filterRow}>
            <Pill label="All" selected={serviceFilter === 'all'} onPress={() => setServiceFilter('all')} />
            <Pill label="Coat & cut" selected={serviceFilter === 'coat'} onPress={() => setServiceFilter('coat')} />
            <Pill label="Hygiene" selected={serviceFilter === 'hygiene'} onPress={() => setServiceFilter('hygiene')} />
          </View>
        ) : null}

        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent} showsVerticalScrollIndicator={false}>
          {visibleServices.map((service, i) => (
            <React.Fragment key={service.id}>
              <ServiceRow service={service} checked={serviceIds.includes(service.id)} onToggle={() => toggleService(service.id)} />
              {i < visibleServices.length - 1 ? <Divider /> : null}
            </React.Fragment>
          ))}

          {!expanded ? (
            <>
              <Divider />
              <Pressable style={styles.seeAllRow} onPress={() => setExpanded(true)}>
                <Text style={styles.seeAllLabel}>See all 12 services ›</Text>
              </Pressable>
            </>
          ) : null}

          <Divider />
          <View style={styles.section}>
            <Label>COLOGNE — INCLUDED, PICK ONE</Label>
            {expanded ? <Text style={styles.body14}>For cologne and finishing, we use Hydra fragrances.</Text> : null}
            <View style={styles.pillsRow}>
              {COLOGNE_OPTIONS.map((c) => (
                <Pill key={c.id} label={c.name} selected={cologneId === c.id} onPress={() => setCologneId(c.id)} />
              ))}
            </View>
          </View>

          {!expanded ? (
            <>
              <Divider />
              <View style={styles.section}>
                <Label>RITU RECOMMENDS FOR JOE</Label>
                <Text style={styles.body14}>Take home at pickup, nothing is added until you tap Add.</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.carousel}>
                  {RECOMMENDED_PRODUCTS.map((p) => {
                    const added = productIds.includes(p.id);
                    return (
                      <View key={p.id} style={styles.productCard}>
                        <ImgPlaceholder label="product" style={styles.productImage} />
                        <Text style={styles.productName}>{p.name}</Text>
                        <Text style={styles.productNote}>{p.note}</Text>
                        <View style={styles.productFooter}>
                          <Text style={styles.productPrice}>₹{p.price}</Text>
                          <Pill label={added ? 'Added' : 'Add'} selected={added} onPress={() => toggleProduct(p.id)} />
                        </View>
                      </View>
                    );
                  })}
                </ScrollView>
              </View>
            </>
          ) : null}
        </ScrollView>

        <CtaFooter
          label="Add & choose time"
          suffix={`₹${total.toLocaleString('en-IN')}`}
          onPress={() => submit()}
        />
      </View>
    </Modal>
  );
}

function ServiceRow({
  service,
  checked,
  onToggle,
}: {
  service: GroomingService;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <Pressable
      style={[styles.serviceRow, !service.available && styles.serviceRowDisabled]}
      onPress={onToggle}
      disabled={!service.available}
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled: !service.available }}
    >
      <View style={[styles.checkbox, checked && styles.checkboxOn, !service.available && styles.checkboxDashed]}>
        {checked ? <Text style={styles.checkboxMark}>✓</Text> : null}
      </View>
      <View style={styles.serviceText}>
        <Text style={styles.serviceName}>{service.name}</Text>
        {service.note ? <Text style={styles.serviceNote}>{service.note}</Text> : null}
      </View>
      <Text style={styles.servicePrice}>₹{service.price}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: groomingColors.overlay,
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    maxHeight: '78%',
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
  },
  header: {
    gap: 8,
    paddingHorizontal: groomingSpacing.gutter,
    paddingTop: 12,
    paddingBottom: 14,
  },
  grabber: {
    width: 38,
    height: 4,
    borderRadius: 99,
    backgroundColor: groomingColors.borderStrong,
    alignSelf: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontFamily: 'InstrumentSans_700Bold',
    fontSize: 17,
    color: groomingColors.text,
  },
  headerAction: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 12,
    color: groomingColors.textTertiary,
  },
  subtitle: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 12,
    color: groomingColors.textTertiary,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: groomingSpacing.gutter,
    paddingTop: 4,
    paddingBottom: 8,
  },
  body: {
    flexGrow: 0,
  },
  bodyContent: {
    paddingHorizontal: groomingSpacing.gutter,
    paddingBottom: 4,
  },
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  serviceRowDisabled: {
    opacity: 0.55,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.3,
    borderColor: groomingColors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxOn: {
    backgroundColor: groomingColors.ink,
    borderColor: groomingColors.ink,
  },
  checkboxDashed: {
    borderStyle: 'dashed',
  },
  checkboxMark: {
    color: '#ffffff',
    fontSize: 12,
  },
  serviceText: {
    flex: 1,
    minWidth: 0,
  },
  serviceName: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 14.5,
    color: groomingColors.text,
  },
  serviceNote: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 12,
    color: groomingColors.textTertiary,
  },
  servicePrice: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 14,
    color: groomingColors.text,
    fontVariant: ['tabular-nums'],
  },
  seeAllRow: {
    paddingVertical: 12,
  },
  seeAllLabel: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 13,
    color: groomingColors.accent,
  },
  section: {
    gap: 8,
    paddingTop: 14,
    paddingBottom: 6,
  },
  body14: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 13.5,
    lineHeight: 20,
    color: groomingColors.textSecondary,
  },
  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  carousel: {
    gap: 10,
    paddingVertical: 2,
  },
  productCard: {
    width: 132,
    padding: 10,
    borderWidth: 1,
    borderColor: groomingColors.border,
    borderRadius: 16,
    backgroundColor: groomingColors.cardBg,
    gap: 6,
  },
  productImage: {
    height: 78,
    borderRadius: 9,
  },
  productName: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 13,
    color: groomingColors.text,
  },
  productNote: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 12,
    color: groomingColors.textTertiary,
  },
  productFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  productPrice: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 13.5,
    color: groomingColors.text,
    fontVariant: ['tabular-nums'],
  },
});
