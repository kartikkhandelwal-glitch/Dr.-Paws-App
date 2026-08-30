import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { groomingColors } from '../theme';

/** Full-bleed white screen with the device's real status bar inset (the source design's fake "9:41" bar is presentational only). */
export function Screen({ children, topInset = true }: { children: React.ReactNode; topInset?: boolean }) {
  const insets = useSafeAreaInsets();
  return <View style={[styles.screen, topInset && { paddingTop: insets.top }]}>{children}</View>;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: groomingColors.bg,
  },
});
