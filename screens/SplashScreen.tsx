import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  StatusBar,
} from 'react-native';

/**
 * MediBot Splash Screen
 * Displays a bright blue screen with the MediBot logo (person + stethoscope)
 * and the app name "MediBot" centered on screen.
 */
export default function SplashScreen() {
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.7);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#1A9AE8" barStyle="light-content" />
      <Animated.View
        style={[
          styles.logoWrapper,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        {/* ── MediBot Logo: stethoscope + person figure ── */}
        <MediBotLogo />

        {/* ── App Name ── */}
        <Text style={styles.appName}>MediBot</Text>
      </Animated.View>
    </View>
  );
}

/**
 * Refined MediBot Logo Component
 * Recreates the stethoscope and person figure precisely from the image.
 */
function MediBotLogo() {
  return (
    <View style={logo.container}>
      {/* ─── STETHOSCOPE (Left) ─── */}
      <View style={logo.stethRoot}>
        {/* Upper hooks/earpieces */}
        <View style={logo.hooksWrap}>
          <View style={logo.earpieceNode} />
          <View style={logo.earpieceNode} />
          {/* Connecting arc for the hooks */}
          <View style={logo.hooksArc} />
        </View>

        {/* Junction tube */}
        <View style={logo.yTube} />

        {/* The main loop that curves under the person */}
        <View style={logo.mainLoop} />
      </View>

      {/* ─── PERSON FIGURE (Right) ─── */}
      <View style={logo.personRoot}>
        {/* Head */}
        <View style={logo.personHead} />
        {/* Body */}
        <View style={logo.personBody}>
          {/* Stethoscope chest piece integrated from below - curving upwards */}
          <View style={logo.stethEntryCurve} />
          <View style={logo.chestPieceOuter}>
            <View style={logo.chestPieceInner} />
          </View>
        </View>
      </View>
    </View>
  );
}

/* ─── Styles ─── */

const BLUE = '#1A9AE8';
const WHITE = '#FFFFFF';
const LOGO_SIZE = 150;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BLUE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoWrapper: {
    alignItems: 'center',
  },
  appName: {
    marginTop: 30,
    fontSize: 54,
    fontWeight: '700',
    color: WHITE,
    letterSpacing: -0.5,
  },
});

const logo = StyleSheet.create({
  container: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingBottom: 25,
  },

  /* ── Stethoscope ── */
  stethRoot: {
    width: 60,
    height: 110,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginRight: -10,
    zIndex: 2,
  },
  hooksWrap: {
    width: 46,
    height: 28,
    flexDirection: 'row',
    justifyContent: 'space-between',
    position: 'relative',
  },
  earpieceNode: {
    width: 11,
    height: 11,
    borderRadius: 5.5,
    backgroundColor: WHITE,
  },
  hooksArc: {
    position: 'absolute',
    top: 5,
    left: 4,
    width: 38,
    height: 28,
    borderWidth: 6,
    borderColor: WHITE,
    borderTopWidth: 0,
    borderBottomLeftRadius: 19,
    borderBottomRightRadius: 19,
  },
  yTube: {
    width: 6,
    height: 14,
    backgroundColor: WHITE,
    marginTop: 4,
  },
  mainLoop: {
    width: 85,
    height: 65,
    borderWidth: 6,
    borderColor: WHITE,
    borderTopWidth: 0,
    borderLeftWidth: 6,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    marginTop: -5,
    marginLeft: 15, // Extend towards person
  },

  /* ── Person ── */
  personRoot: {
    width: 80,
    height: 120,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  personHead: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: WHITE,
    marginBottom: 8,
  },
  personBody: {
    width: 60,
    height: 60,
    backgroundColor: WHITE,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    position: 'relative',
    overflow: 'hidden',
  },
  stethEntryCurve: {
    position: 'absolute',
    bottom: -15,
    right: 18,
    width: 30,
    height: 50,
    borderWidth: 6,
    borderColor: BLUE,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    borderBottomRightRadius: 15,
  },
  chestPieceOuter: {
    position: 'absolute',
    bottom: 24,
    right: 15,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: BLUE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chestPieceInner: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: WHITE,
  },
});


