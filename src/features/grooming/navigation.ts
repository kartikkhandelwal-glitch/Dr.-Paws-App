export type GroomingRoute =
  | { screen: 'service-picker' }
  | { screen: 'catalogue' }
  | { screen: 'package-detail'; itemId: string }
  | { screen: 'medicated-detail' }
  | { screen: 'date-time' }
  | { screen: 'review' }
  | { screen: 'confirmed' };

export type GroomingNav = {
  navigate: (route: GroomingRoute) => void;
  goBack: () => void;
  openAddSheet: (itemId: string) => void;
  exitFlow: () => void;
};
