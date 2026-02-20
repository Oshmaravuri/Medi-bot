import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import React, { useEffect, useState } from 'react';
import SplashScreen from './screens/SplashScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import AuthScreen from './screens/AuthScreen';
import OtpScreen from './screens/OtpScreen';
import HomeScreen from './screens/HomeScreen';
import BmiScreen from './screens/BmiScreen';
import NotificationScreen from './screens/NotificationScreen';
import DailyStreakScreen from './screens/DailyStreakScreen';
import ProfileScreen from './screens/ProfileScreen';

type Screen = 'splash' | 'onboarding' | 'auth' | 'otp' | 'main';
type InnerScreen = 'home' | 'bmi' | 'notifications' | 'streak' | 'profile';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [screen, setScreen] = useState<Screen>('splash');
  const [inner, setInner] = useState<InnerScreen>('home');
  const [userName, setUserName] = useState('Maya');

  useEffect(() => {
    // Show splash for 3 seconds, then move to onboarding
    const timer = setTimeout(() => setScreen('onboarding'), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Helper to render the appropriate content based on screen state
  const renderContent = () => {
    if (screen === 'splash') return <SplashScreen />;
    if (screen === 'onboarding') return <OnboardingScreen onDone={() => setScreen('auth')} />;
    if (screen === 'auth') {
      return (
        <AuthScreen
          onSignIn={() => setScreen('main')}
          onSignUp={(name) => {
            if (name) setUserName(name);
            setScreen('otp');
          }}
        />
      );
    }
    if (screen === 'otp') return <OtpScreen onConfirm={() => setScreen('main')} />;

    // Main App Screens
    if (screen === 'main') {
      if (inner === 'bmi') return <BmiScreen onBack={() => setInner('home')} />;
      if (inner === 'notifications') return <NotificationScreen onBack={() => setInner('home')} />;
      if (inner === 'streak') return <DailyStreakScreen onBack={() => setInner('home')} />;

      if (inner === 'profile') {
        return (
          <ProfileScreen
            userName={userName}
            onBack={() => setInner('home')}
            onNavigateToHome={() => setInner('home')}
            onNavigateToStreak={() => setInner('streak')}
            onNavigateToNotifications={() => setInner('notifications')}
          />
        );
      }

      return (
        <HomeScreen
          userName={userName}
          onNavigateToBmi={() => setInner('bmi')}
          onNavigateToNotifications={() => setInner('notifications')}
          onNavigateToStreak={() => setInner('streak')}
          onNavigateToProfile={() => setInner('profile')}
        />
      );
    }

    return null;
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={styles.container}>
        {renderContent()}
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
