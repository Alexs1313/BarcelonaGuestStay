import React from 'react';

import {AppProvider} from '../context/AppContext';
import {AppShell} from './AppShell';
import {NavigationProvider} from './NavigationContext';

export function AppNavigator() {
  return (
    <AppProvider>
      <NavigationProvider>
        <AppShell />
      </NavigationProvider>
    </AppProvider>
  );
}
