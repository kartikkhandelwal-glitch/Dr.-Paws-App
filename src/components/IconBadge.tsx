import React from 'react';
import { StyleSheet, View } from 'react-native';
import { radii } from '../theme/tokens';

type Props = {
  backgroundColor: string;
  size?: number;
  children: React.ReactNode;
};

/** Circular icon container used for avatars and badges. */
export function IconBadge({ backgroundColor, size = 40, children }: Props) {
  return (
    <View
      style={[
        styles.base,
        {
          backgroundColor,
          width: size,
          height: size,
          borderRadius: radii.full,
        },
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
