import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { CardShell } from '../components/CardShell';
import { CtaFooter } from '../components/CtaFooter';
import { Divider } from '../components/Divider';
import { ImgPlaceholder } from '../components/ImgPlaceholder';
import { Label } from '../components/Label';
import { NavBar } from '../components/NavBar';
import { Screen } from '../components/Screen';
import { CLINIC, COLOGNE_OPTIONS, getCatalogueItem, getProduct, getService, PET } from '../data';
import { useGroomingFlow } from '../GroomingFlowContext';
import type { GroomingNav } from '../navigation';
import { addMinutesToClock } from '../time';
import { groomingColors, groomingSpacing } from '../theme';

type Props = {
  nav: GroomingNav;
};

/** 06 — review & pay: line items, price breakdown, note, payment method. */
export function ReviewScreen({ nav }: Props) {
  const flow = useGroomingFlow();
  const selection = flow.selection;
  const item = selection ? getCatalogueItem(selection.itemId) : undefined;
  if (!selection || !item) return null;

  const servicesTotal = selection.serviceIds.reduce((sum, id) => sum + (getService(id)?.price ?? 0), 0);
  const productsTotal = selection.productIds.reduce((sum, id) => sum + (getProduct(id)?.price ?? 0), 0);
  const packageAndServicesTotal = item.price + servicesTotal;
  const total = packageAndServicesTotal + productsTotal;

  const cologneName = COLOGNE_OPTIONS.find((c) => c.id === selection.cologneId)?.name;
  const serviceNames = selection.serviceIds.map((id) => getService(id)?.name).filter(Boolean) as string[];
  const detailParts = [...serviceNames];
  if (cologneName && selection.cologneId !== 'none') detailParts.push(cologneName);

  const endTime = flow.selectedSlot ? addMinutesToClock(flow.selectedSlot, item.durationMinutes) : null;
  const scheduleLabel =
    flow.bookingDateTimeLabel && endTime
      ? `${flow.bookingDateTimeLabel} – ${endTime} · ${CLINIC.groomer}`
      : 'Pick a date & time';

  return (
    <Screen>
      <NavBar title="Review" subtitle={`${PET.name}'s grooming`} onBack={() => nav.goBack()} showBasket={false} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <CardShell>
          <View style={styles.itemRow}>
            <ImgPlaceholder label="img" style={styles.thumb} />
            <View style={styles.itemText}>
              <View style={styles.itemTitleRow}>
                <Text style={styles.itemTitle}>{item.name}</Text>
                <Text style={styles.itemPrice}>₹{item.price.toLocaleString('en-IN')}</Text>
              </View>
              <Text style={styles.small}>{scheduleLabel}</Text>
              {detailParts.length ? <Text style={styles.small}>{detailParts.join(' · ')}</Text> : null}
            </View>
          </View>
          {selection.productIds.map((id) => {
            const product = getProduct(id);
            if (!product) return null;
            return (
              <React.Fragment key={id}>
                <Divider />
                <View style={styles.itemRow}>
                  <ImgPlaceholder label="img" style={styles.thumb} />
                  <View style={styles.itemText}>
                    <View style={styles.itemTitleRow}>
                      <Text style={styles.productTitle}>{product.name}</Text>
                      <Text style={styles.productPrice}>₹{product.price}</Text>
                    </View>
                    <Text style={styles.small}>
                      Collect at pickup ·{' '}
                      <Text style={styles.removeLink} onPress={() => flow.removeProduct(id)}>
                        remove
                      </Text>
                    </Text>
                  </View>
                </View>
              </React.Fragment>
            );
          })}
        </CardShell>

        <View style={styles.breakdown}>
          <View style={styles.breakdownRow}>
            <Text style={styles.body}>Package & services</Text>
            <Text style={styles.bodyStrong}>₹{packageAndServicesTotal.toLocaleString('en-IN')}</Text>
          </View>
          <View style={styles.breakdownRow}>
            <Text style={styles.body}>Products</Text>
            <Text style={styles.bodyStrong}>₹{productsTotal.toLocaleString('en-IN')}</Text>
          </View>
          <Divider />
          <View style={styles.breakdownRow}>
            <Text style={styles.itemTitle}>Total</Text>
            <Text style={styles.total}>₹{total.toLocaleString('en-IN')}</Text>
          </View>
        </View>

        <View style={styles.block}>
          <Label>NOTE FOR THE GROOMER</Label>
          <CardShell muted style={styles.noteCard}>
            <TextInput
              value={flow.noteForGroomer}
              onChangeText={flow.setNoteForGroomer}
              placeholder="Anything the groomer should know?"
              placeholderTextColor={groomingColors.textMuted}
              multiline
              style={styles.noteInput}
            />
          </CardShell>
        </View>

        <View style={styles.block}>
          <Label>PAYMENT</Label>
          <View style={styles.paymentRow}>
            <PaymentOption
              label="Pay now"
              selected={flow.paymentMethod === 'now'}
              onPress={() => flow.setPaymentMethod('now')}
            />
            <PaymentOption
              label="Pay at clinic"
              selected={flow.paymentMethod === 'clinic'}
              onPress={() => flow.setPaymentMethod('clinic')}
            />
          </View>
        </View>
      </ScrollView>
      <CtaFooter
        label={`Confirm for ${PET.name}`}
        suffix={`₹${total.toLocaleString('en-IN')}`}
        onPress={() => {
          flow.confirmBooking();
          nav.navigate({ screen: 'confirmed' });
        }}
      />
    </Screen>
  );
}

function PaymentOption({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={[styles.paymentOption, selected && styles.paymentOptionOn]}
    >
      <Text style={[styles.paymentLabel, selected && styles.paymentLabelOn]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  scroll: {
    gap: 18,
    paddingHorizontal: groomingSpacing.gutter,
    paddingTop: 14,
    paddingBottom: 20,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    padding: 14,
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: 12,
  },
  itemText: {
    flex: 1,
    minWidth: 0,
    gap: 6,
  },
  itemTitleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 12,
  },
  itemTitle: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 15.5,
    color: groomingColors.text,
  },
  itemPrice: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 15,
    color: groomingColors.text,
    fontVariant: ['tabular-nums'],
  },
  productTitle: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 14.5,
    color: groomingColors.text,
  },
  productPrice: {
    fontFamily: 'InstrumentSans_600SemiBold',
    fontSize: 14,
    color: groomingColors.text,
    fontVariant: ['tabular-nums'],
  },
  small: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 12,
    color: groomingColors.textTertiary,
  },
  removeLink: {
    color: groomingColors.accent,
    fontFamily: 'InstrumentSans_500Medium',
  },
  breakdown: {
    gap: 8,
  },
  breakdownRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  body: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 13.5,
    color: groomingColors.textSecondary,
  },
  bodyStrong: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 13.5,
    color: groomingColors.text,
  },
  total: {
    fontFamily: 'InstrumentSans_700Bold',
    fontSize: 22,
    color: groomingColors.text,
    fontVariant: ['tabular-nums'],
  },
  block: {
    gap: 8,
  },
  noteCard: {
    height: 64,
  },
  noteInput: {
    flex: 1,
    padding: 14,
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 13.5,
    color: groomingColors.text,
  },
  paymentRow: {
    flexDirection: 'row',
    gap: 10,
  },
  paymentOption: {
    flex: 1,
    height: 48,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: groomingColors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  paymentOptionOn: {
    backgroundColor: groomingColors.ink,
    borderColor: groomingColors.ink,
  },
  paymentLabel: {
    fontFamily: 'InstrumentSans_400Regular',
    fontSize: 13.5,
    color: groomingColors.text,
  },
  paymentLabelOn: {
    fontFamily: 'InstrumentSans_600SemiBold',
    color: '#ffffff',
  },
});
