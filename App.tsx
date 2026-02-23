import { StatusBar, StyleSheet, useColorScheme, View, InteractionManager } from 'react-native';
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
import PersonalInformationScreen from './screens/PersonalInformationScreen';
import MyRecordsScreen from './screens/MyRecordsScreen';
import ChatScreen from './screens/ChatScreen';
import BloodTestResultsScreen from './screens/BloodTestResultsScreen';

type Screen = 'splash' | 'onboarding' | 'auth' | 'otp' | 'main';
type InnerScreen = 'home' | 'bmi' | 'notifications' | 'streak' | 'profile' | 'personal_info' | 'my_records' | 'chat' | 'blood_results';

export interface MedicalRecord {
  id: string;
  type: 'prescription' | 'blood_report';
  patientName: string;
  date: string;
  imageUri: string;
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [screen, setScreen] = useState<Screen>('splash');
  const [inner, setInner] = useState<InnerScreen>('home');
  const [userName, setUserName] = useState('Maya');
  const [userEmail, setUserEmail] = useState('maya@gmail.com');
  const [userAge, setUserAge] = useState('29');

  // Emergency Contact State
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyRelationship, setEmergencyRelationship] = useState('');
  const [emergencyEmail, setEmergencyEmail] = useState('');

  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [hasBloodResults, setHasBloodResults] = useState(false);

  const onAddRecord = (type: 'prescription' | 'blood_report', imageUri: string) => {
    const newRecord: MedicalRecord = {
      id: Date.now().toString(),
      type,
      patientName: `${userName} (You)`,
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      imageUri,
    };
    setRecords(prev => [newRecord, ...prev]);
  };

  useEffect(() => {
    // Show splash for 3 seconds, then move to onboarding
    const timer = setTimeout(() => setScreen('onboarding'), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Helper to render the appropriate content based on screen state
  const renderContent = () => {
    if (screen === 'splash') return <SplashScreen />;
    if (screen === 'onboarding') {
      return (
        <OnboardingScreen
          onDone={() => {
            InteractionManager.runAfterInteractions(() => {
              setScreen('auth');
            });
          }}
        />
      );
    }
    if (screen === 'auth') {
      return (
        <AuthScreen
          onSignIn={() => setScreen('main')}
          onSignUp={(name, email, age) => {
            if (name) setUserName(name);
            if (email) setUserEmail(email);
            if (age) setUserAge(age);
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
            emergencyName={emergencyName}
            emergencyRelationship={emergencyRelationship}
            emergencyEmail={emergencyEmail}
            onBack={() => setInner('home')}
            onNavigateToHome={() => setInner('home')}
            onNavigateToStreak={() => setInner('streak')}
            onNavigateToNotifications={() => setInner('notifications')}
            onNavigateToPersonalInfo={() => setInner('personal_info')}
            onSaveEmergency={(name, rel, email) => {
              setEmergencyName(name);
              setEmergencyRelationship(rel);
              setEmergencyEmail(email);
            }}
            onLogout={() => {
              setScreen('auth');
              setInner('home');
              setUserName('Maya');
              setUserEmail('maya@gmail.com');
              setUserAge('29');
              setEmergencyName('');
              setEmergencyRelationship('');
              setEmergencyEmail('');
            }}
            onDeleteAccount={() => {
              setScreen('auth');
              setInner('home');
              setUserName('Maya');
              setUserEmail('maya@gmail.com');
              setUserAge('29');
              setEmergencyName('');
              setEmergencyRelationship('');
              setEmergencyEmail('');
              setRecords([]);
            }}
            onNavigateToRecords={() => setInner('my_records')}
          />
        );
      }

      if (inner === 'my_records') {
        return (
          <MyRecordsScreen
            records={records}
            onBack={() => setInner('profile')}
          />
        );
      }

      if (inner === 'personal_info') {
        return (
          <PersonalInformationScreen
            userName={userName}
            userEmail={userEmail}
            userAge={userAge}
            onBack={() => setInner('profile')}
            onSave={(name: string, email: string, age: string) => {
              setUserName(name);
              setUserEmail(email);
              setUserAge(age);
              setInner('profile');
            }}
          />
        );
      }

      if (inner === 'blood_results') {
        return (
          <BloodTestResultsScreen
            onBack={() => setInner('home')}
            hasResults={hasBloodResults}
          />
        );
      }

      if (inner === 'chat') {
        return (
          <ChatScreen
            onBack={() => setInner('home')}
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
          onNavigateToChat={() => setInner('chat')}
          onNavigateToBloodResults={() => setInner('blood_results')}
          onAnalysisComplete={() => setHasBloodResults(true)}
          onAddRecord={onAddRecord}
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
