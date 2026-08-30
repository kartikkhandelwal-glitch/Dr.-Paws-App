import React, { createContext, useContext, useMemo, useState } from 'react';

import {
  CALENDAR_DAYS,
  DEFAULT_CHECKED_SERVICE_IDS,
  DEFAULT_COLOGNE_ID,
  getCatalogueItem,
  getProduct,
  getService,
} from './data';

function dayLabelFor(date: number): string {
  const day = CALENDAR_DAYS.find((d) => d.date === date);
  const weekday = day ? day.dayLabel[0] + day.dayLabel.slice(1).toLowerCase() : '';
  return weekday;
}

export type FlowTab = 'grooming' | 'veterinary';
export type DeliveryMode = 'clinic' | 'home';
export type PaymentMethod = 'now' | 'clinic';

export type CommittedSelection = {
  itemId: string;
  serviceIds: string[];
  cologneId: string;
  productIds: string[];
};

type FlowState = {
  activeTab: FlowTab;
  selection: CommittedSelection | null;
  selectedDate: number | null;
  selectedSlot: string | null;
  deliveryMode: DeliveryMode;
  paymentMethod: PaymentMethod;
  noteForGroomer: string;
  confirmed: boolean;
};

const initialState: FlowState = {
  activeTab: 'grooming',
  selection: null,
  selectedDate: null,
  selectedSlot: null,
  deliveryMode: 'clinic',
  paymentMethod: 'now',
  noteForGroomer: '',
  confirmed: false,
};

type FlowContextValue = FlowState & {
  setActiveTab: (tab: FlowTab) => void;
  commitSelection: (selection: CommittedSelection) => void;
  setDate: (date: number) => void;
  setSlot: (slot: string) => void;
  setDeliveryMode: (mode: DeliveryMode) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  setNoteForGroomer: (note: string) => void;
  removeProduct: (productId: string) => void;
  confirmBooking: () => void;
  basketTotal: number;
  bookingDateTimeLabel: string | null;
};

const GroomingFlowContext = createContext<FlowContextValue | null>(null);

export function GroomingFlowProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<FlowState>(initialState);

  const value = useMemo<FlowContextValue>(() => {
    const item = state.selection ? getCatalogueItem(state.selection.itemId) : undefined;
    const servicesTotal =
      state.selection?.serviceIds.reduce((sum, id) => sum + (getService(id)?.price ?? 0), 0) ?? 0;
    const productsTotal =
      state.selection?.productIds.reduce((sum, id) => sum + (getProduct(id)?.price ?? 0), 0) ?? 0;
    const basketTotal = item ? item.price + servicesTotal + productsTotal : 0;

    const bookingDateTimeLabel =
      state.selectedDate != null && state.selectedSlot
        ? `${dayLabelFor(state.selectedDate)} ${state.selectedDate} Aug, ${state.selectedSlot}`
        : null;

    return {
      ...state,
      basketTotal,
      bookingDateTimeLabel,
      setActiveTab: (tab) => setState((s) => ({ ...s, activeTab: tab })),
      commitSelection: (selection) =>
        setState((s) => ({ ...s, selection, selectedDate: null, selectedSlot: null, confirmed: false })),
      setDate: (date) => setState((s) => ({ ...s, selectedDate: date })),
      setSlot: (slot) => setState((s) => ({ ...s, selectedSlot: slot })),
      setDeliveryMode: (mode) => setState((s) => ({ ...s, deliveryMode: mode })),
      setPaymentMethod: (method) => setState((s) => ({ ...s, paymentMethod: method })),
      setNoteForGroomer: (note) => setState((s) => ({ ...s, noteForGroomer: note })),
      removeProduct: (productId) =>
        setState((s) =>
          s.selection
            ? { ...s, selection: { ...s.selection, productIds: s.selection.productIds.filter((p) => p !== productId) } }
            : s,
        ),
      confirmBooking: () => setState((s) => ({ ...s, confirmed: true })),
    };
  }, [state]);

  return <GroomingFlowContext.Provider value={value}>{children}</GroomingFlowContext.Provider>;
}

export function useGroomingFlow(): FlowContextValue {
  const ctx = useContext(GroomingFlowContext);
  if (!ctx) throw new Error('useGroomingFlow must be used within a GroomingFlowProvider');
  return ctx;
}

export { DEFAULT_CHECKED_SERVICE_IDS, DEFAULT_COLOGNE_ID };
