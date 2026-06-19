import React from 'react';
import {StyleSheet, View} from 'react-native';

import {TabBar} from '../components/nav/TabBar';
import {DiningMenuScreen} from '../screens/DiningMenuScreen';
import {HotelVenuesScreen} from '../screens/HotelVenuesScreen';
import {LoaderScreen} from '../screens/LoaderScreen';
import {LocationDetailScreen} from '../screens/LocationDetailScreen';
import {NearbyLocationsScreen} from '../screens/NearbyLocationsScreen';
import {OnboardingScreen} from '../screens/OnboardingScreen';
import {OrderConfirmationScreen} from '../screens/OrderConfirmationScreen';
import {OrderReviewScreen} from '../screens/OrderReviewScreen';
import {PassScreen} from '../screens/PassScreen';
import {RoomClimateScreen} from '../screens/RoomClimateScreen';
import {SettingsScreen} from '../screens/SettingsScreen';
import {VenueDetailScreen} from '../screens/VenueDetailScreen';
import {useAppNavigation} from './NavigationContext';
import {colors} from '../constants/theme';

function NearbyTabContent() {
  const {nearbyStack} = useAppNavigation();
  const topScreen = nearbyStack[nearbyStack.length - 1];

  if (topScreen?.name === 'LocationDetail') {
    return <LocationDetailScreen locationId={topScreen.locationId} />;
  }

  return <NearbyLocationsScreen />;
}

function ServicesTabContent() {
  const {servicesStack} = useAppNavigation();
  const topScreen = servicesStack[servicesStack.length - 1];

  if (topScreen?.name === 'VenueDetail') {
    return <VenueDetailScreen venueId={topScreen.venueId} />;
  }

  return <HotelVenuesScreen />;
}

function DiningTabContent() {
  const {diningStack} = useAppNavigation();
  const topScreen = diningStack[diningStack.length - 1];

  switch (topScreen?.name) {
    case 'OrderReview':
      return <OrderReviewScreen />;
    case 'OrderConfirmation':
      return <OrderConfirmationScreen />;
    default:
      return <DiningMenuScreen />;
  }
}

function TabContent() {
  const {activeTab} = useAppNavigation();

  switch (activeTab) {
    case 'PassTab':
      return <PassScreen />;
    case 'DiningTab':
      return <DiningTabContent />;
    case 'EventsTab':
      return <NearbyTabContent />;
    case 'ServicesTab':
      return <ServicesTabContent />;
    case 'ClimateTab':
      return <RoomClimateScreen />;
    case 'AssistTab':
      return <SettingsScreen />;
    default:
      return <PassScreen />;
  }
}

function MainShell() {
  const {activeTab, selectTab} = useAppNavigation();

  return (
    <View style={styles.AppShellFacetChassis}>
      <View style={styles.AppShellContent}>
        <TabContent />
      </View>
      <TabBar activeTab={activeTab} onSelectTab={selectTab} />
    </View>
  );
}

export function AppShell() {
  const {phase, finishLoader, finishOnboarding} = useAppNavigation();

  if (phase === 'Loader') {
    return <LoaderScreen onComplete={finishLoader} />;
  }

  if (phase === 'Onboarding') {
    return <OnboardingScreen onComplete={finishOnboarding} />;
  }

  return <MainShell />;
}

const styles = StyleSheet.create({
  AppShellFacetChassis: {
    backgroundColor: colors.nearbySurface,
    flex: 1,
  },
  AppShellContent: {
    flex: 1,
  },
});
