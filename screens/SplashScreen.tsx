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

        {/* The main loop that enters the person */}
        <View style={logo.mainLoop} />
      </View>

      {/* ─── PERSON FIGURE (Right) ─── */}
      <View style={logo.personRoot}>
        {/* Head */}
        <View style={logo.personHead} />
        {/* Body with the stethoscope integrated into it */}
        <View style={logo.personBody}>
          {/* Stethoscope chest piece (circular) on the body */}
          <View style={logo.stethEntryTube} />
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
const LOGO_SIZE = 140;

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
    marginTop: 15,
    fontSize: 52,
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
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  /* ── Stethoscope ── */
  stethRoot: {
    width: 65,
    height: 100,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginRight: -12,
    zIndex: 2,
  },
  hooksWrap: {
    width: 54,
    height: 34,
    flexDirection: 'row',
    justifyContent: 'space-between',
    position: 'relative',
  },
  earpieceNode: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: WHITE,
  },
  hooksArc: {
    position: 'absolute',
    top: 6,
    left: 4,
    width: 46,
    height: 34,
    borderWidth: 5,
    borderColor: WHITE,
    borderTopWidth: 0,
    borderBottomLeftRadius: 23,
    borderBottomRightRadius: 23,
  },
  yTube: {
    width: 5,
    height: 12,
    backgroundColor: WHITE,
    marginTop: 6,
  },
  mainLoop: {
    width: 60,
    height: 50,
    borderWidth: 5,
    borderColor: WHITE,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    borderBottomRightRadius: 32,
    marginTop: -5,
    marginLeft: -40, // curves into the person's side
  },

  /* ── Person ── */
  personRoot: {
    width: 70,
    height: 110,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  personHead: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: WHITE,
    marginBottom: 8,
  },
  personBody: {
    width: 58,
    height: 64,
    backgroundColor: WHITE,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    position: 'relative',
    overflow: 'hidden',
  },
  stethEntryTube: {
    position: 'absolute',
    top: 18,
    right: 14,
    width: 5,
    height: 25,
    backgroundColor: BLUE,
    borderRadius: 2,
  },
  chestPieceOuter: {
    position: 'absolute',
    top: 38,
    right: 9,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: BLUE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chestPieceInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: WHITE,
  },
});


