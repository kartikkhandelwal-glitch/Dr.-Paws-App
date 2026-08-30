import React, { useEffect, useState } from 'react';
import { BackHandler } from 'react-native';

import { AddSheet } from './components/AddSheet';
import { GroomingFlowProvider, useGroomingFlow } from './GroomingFlowContext';
import type { GroomingNav, GroomingRoute } from './navigation';
import { CatalogueScreen } from './screens/CatalogueScreen';
import { ConfirmedScreen } from './screens/ConfirmedScreen';
import { DateTimeScreen } from './screens/DateTimeScreen';
import { MedicatedDetailScreen } from './screens/MedicatedDetailScreen';
import { PackageDetailScreen } from './screens/PackageDetailScreen';
import { ReviewScreen } from './screens/ReviewScreen';
import { ServicePickerScreen } from './screens/ServicePickerScreen';

type Props = {
  onExit: () => void;
};

/** Entry point for the grooming booking flow — mounted full-screen from Home. Owns its own lightweight internal stack; the flow is self-contained enough that pulling in a full navigation library wasn't worth it. */
export function GroomingFlowScreen({ onExit }: Props) {
  return (
    <GroomingFlowProvider>
      <GroomingFlowInner onExit={onExit} />
    </GroomingFlowProvider>
  );
}

function GroomingFlowInner({ onExit }: Props) {
  const flow = useGroomingFlow();
  const [stack, setStack] = useState<GroomingRoute[]>([{ screen: 'service-picker' }]);
  const [addSheetItemId, setAddSheetItemId] = useState<string | null>(null);

  const goBack = () =>
    setStack((s) => {
      if (s.length > 1) return s.slice(0, -1);
      onExit();
      return s;
    });

  const nav: GroomingNav = {
    navigate: (route) => setStack((s) => [...s, route]),
    goBack,
    openAddSheet: (itemId) => setAddSheetItemId(itemId),
    exitFlow: onExit,
  };

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (addSheetItemId != null) {
        setAddSheetItemId(null);
        return true;
      }
      goBack();
      return true;
    });
    return () => sub.remove();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [addSheetItemId, stack]);

  const current = stack[stack.length - 1];

  return (
    <>
      {renderScreen(current, nav)}
      <AddSheet
        visible={addSheetItemId != null}
        itemId={addSheetItemId}
        onClose={() => setAddSheetItemId(null)}
        onSubmit={(selection) => {
          flow.commitSelection(selection);
          setAddSheetItemId(null);
          setStack((s) => [...s, { screen: 'date-time' }]);
        }}
      />
    </>
  );
}

function renderScreen(route: GroomingRoute, nav: GroomingNav) {
  switch (route.screen) {
    case 'service-picker':
      return <ServicePickerScreen nav={nav} />;
    case 'catalogue':
      return <CatalogueScreen nav={nav} />;
    case 'package-detail':
      return <PackageDetailScreen nav={nav} itemId={route.itemId} />;
    case 'medicated-detail':
      return <MedicatedDetailScreen nav={nav} />;
    case 'date-time':
      return <DateTimeScreen nav={nav} />;
    case 'review':
      return <ReviewScreen nav={nav} />;
    case 'confirmed':
      return <ConfirmedScreen nav={nav} />;
    default:
      return null;
  }
}
