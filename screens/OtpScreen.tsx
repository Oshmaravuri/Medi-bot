import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    Dimensions,
    StatusBar,
    ScrollView,
    Alert,
} from 'react-native';
import { Check } from 'lucide-react-native';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
const BLUE = '#1A9AE8';
const WHITE = '#FFFFFF';
const LIGHT_GRAY = '#F5F5F5';
const BORDER_COLOR = '#E0E0E0';

export default function OtpScreen({ onConfirm }: { onConfirm: () => void }) {
    const [otp, setOtp] = useState(['', '', '', '']);
    const [timer, setTimer] = useState(60);
    const [canResend, setCanResend] = useState(false);
    const [focusedIndex, setFocusedIndex] = useState(0);
    const inputs = useRef<TextInput[]>([]);

    useEffect(() => {
        let interval: any;
        if (timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        } else {
            setCanResend(true);
        }
        return () => clearInterval(interval);
    }, [timer]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `0${mins}:${secs < 10 ? '0' : ''}${secs}s`;
    };

    const handleResend = () => {
        if (canResend) {
            setTimer(60);
            setCanResend(false);
            // Add actual resend logic here
        }
    };

    const handleOtpChange = (value: string, index: number) => {
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto focus next input
        if (value && index < 3) {
            inputs.current[index + 1].focus();
        }
    };

    const handleConfirm = () => {
        if (otp.some(digit => digit === '')) {
            Alert.alert('Error', 'Please enter all digits of the OTP');
            return;
        }
        onConfirm();
    };

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
            inputs.current[index - 1].focus();
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.root}
        >
            <StatusBar barStyle="light-content" backgroundColor={BLUE} />

            {/* Top illustration area */}
            <View style={styles.topArea}>
                <View style={styles.illustrationWrap}>
                    <View style={styles.glow} />
                    <VerificationIllustration />
                </View>
            </View>

            {/* Bottom white form area */}
            <View style={styles.bottomArea}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                >
                    <Text style={styles.title}>OTP Verification</Text>
                    <Text style={styles.description}>
                        We’ve sent a verification code to your email. Please enter it below to continue
                    </Text>

                    {/* OTP Inputs */}
                    <View style={styles.otpRow}>
                        {otp.map((digit, i) => (
                            <TextInput
                                key={i}
                                ref={(ref) => { inputs.current[i] = ref as TextInput; }}
                                style={[
                                    styles.otpBox,
                                    focusedIndex === i && styles.otpBoxFocused,
                                    digit !== '' && styles.otpBoxFilled
                                ]}
                                keyboardType="numeric"
                                maxLength={1}
                                value={digit}
                                onFocus={() => setFocusedIndex(i)}
                                onChangeText={(val) => handleOtpChange(val, i)}
                                onKeyPress={(e) => handleKeyPress(e, i)}
                                textAlign="center"
                                placeholderTextColor="#DDD"
                            />
                        ))}
                    </View>

                    {/* Confirm Button */}
                    <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
                        <Text style={styles.confirmText}>Confirm</Text>
                    </TouchableOpacity>

                    {/* Timer and Resend section */}
                    <View style={styles.resendContainer}>
                        <Text style={styles.timerText}>
                            Remaining time: <Text style={styles.timerValue}>{formatTime(timer)}</Text>
                        </Text>
                        <View style={styles.resendRow}>
                            <Text style={styles.noCodeText}>Didn't got the code? </Text>
                            <TouchableOpacity onPress={handleResend} disabled={!canResend}>
                                <Text style={[styles.resendText, !canResend && styles.resendDisabled]}>Resend</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </View>
        </KeyboardAvoidingView>
    );
}

/** Simple Illustration Component */
function VerificationIllustration() {
    return (
        <View style={ill.root}>
            {/* Main glass-morphism background */}
            <View style={ill.glassBg}>
                <View style={ill.glassReflect} />
            </View>

            {/* Person Figure - Simplified & Modern */}
            <View style={ill.personWrap}>
                <View style={ill.personHead} />
                <View style={ill.personBody}>
                    <View style={ill.shirtNeck} />
                </View>
            </View>

            {/* Floating Security Badge */}
            <View style={ill.badge}>
                <View style={ill.badgeInner}>
                    <Check size={20} color={WHITE} strokeWidth={3} />
                </View>
            </View>

            {/* Floating Device */}
            <View style={ill.device}>
                <View style={ill.deviceScreen} />
                <View style={ill.deviceButton} />
            </View>

            {/* Abstract Decorative Dots */}
            <View style={ill.decorRow}>
                {[1, 2, 3, 4].map(i => <View key={i} style={ill.decorDot} />)}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: BLUE,
    },
    topArea: {
        height: SCREEN_H * 0.35,
        justifyContent: 'center',
        alignItems: 'center',
    },
    illustrationWrap: {
        width: 250,
        height: 250,
        justifyContent: 'center',
        alignItems: 'center',
    },
    glow: {
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    bottomArea: {
        flex: 1,
        backgroundColor: WHITE,
        borderTopLeftRadius: 50,
        borderTopRightRadius: 50,
        overflow: 'hidden',
    },
    scrollContent: {
        paddingHorizontal: 30,
        paddingTop: 40,
        paddingBottom: 40,
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#000',
        marginBottom: 15,
    },
    description: {
        fontSize: 16,
        color: '#888',
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 20,
        paddingHorizontal: 10,
    },
    otpRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 15,
        marginBottom: 30,
    },
    otpBox: {
        width: 65,
        height: 75,
        backgroundColor: '#F5F5F5',
        borderRadius: 15,
        fontSize: 28,
        fontWeight: '700',
        color: '#333',
        borderWidth: 2,
        borderColor: 'transparent',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    otpBoxFocused: {
        borderColor: BLUE,
        backgroundColor: WHITE,
        shadowOpacity: 0.1,
        elevation: 4,
    },
    otpBoxFilled: {
        borderColor: '#E0E0E0',
    },
    confirmBtn: {
        width: '100%',
        height: 60,
        backgroundColor: BLUE,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        shadowColor: BLUE,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 8,
    },
    confirmText: {
        fontSize: 18,
        fontWeight: '700',
        color: WHITE,
    },
    resendContainer: {
        alignItems: 'center',
        marginTop: 10,
    },
    timerText: {
        fontSize: 14,
        color: '#888',
        marginBottom: 8,
    },
    timerValue: {
        color: '#5566AA', // Match the purple-ish blue from the image
        fontWeight: '700',
    },
    resendRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    noCodeText: {
        fontSize: 14,
        color: '#888',
    },
    resendText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#5566AA',
    },
    resendDisabled: {
        opacity: 0.5,
    },
});

const ill = StyleSheet.create({
    root: {
        width: 280,
        height: 220,
        justifyContent: 'center',
        alignItems: 'center',
    },
    glassBg: {
        width: 220,
        height: 140,
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
        position: 'absolute',
    },
    glassReflect: {
        width: '100%',
        height: '40%',
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    personWrap: {
        alignItems: 'center',
        marginTop: 20,
    },
    personHead: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#FFD8BE', // Flesh tone
        marginBottom: -5,
        zIndex: 2,
    },
    personBody: {
        width: 120,
        height: 70,
        backgroundColor: '#007AFF', // Clean blue
        borderTopLeftRadius: 60,
        borderTopRightRadius: 60,
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        overflow: 'hidden',
    },
    shirtNeck: {
        width: 40,
        height: 20,
        backgroundColor: 'rgba(0,0,0,0.1)',
        alignSelf: 'center',
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },
    badge: {
        position: 'absolute',
        top: 20,
        right: 15,
        width: 54,
        height: 54,
        borderRadius: 18,
        backgroundColor: '#4CD964', // Success green
        padding: 4,
        transform: [{ rotate: '12deg' }],
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 15,
        elevation: 10,
    },
    badgeInner: {
        flex: 1,
        borderRadius: 14,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkMark: {
        color: WHITE,
        fontSize: 24,
        fontWeight: '900',
    },
    device: {
        position: 'absolute',
        bottom: 40,
        left: 20,
        width: 32,
        height: 54,
        backgroundColor: '#1F1F1F',
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#3A3A3A',
        padding: 3,
        transform: [{ rotate: '-8deg' }],
    },
    deviceScreen: {
        flex: 1,
        backgroundColor: '#333',
        borderRadius: 4,
    },
    deviceButton: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#444',
        alignSelf: 'center',
        marginTop: 3,
    },
    decorRow: {
        position: 'absolute',
        top: 80,
        left: 50,
        flexDirection: 'row',
        gap: 8,
    },
    decorDot: {
        width: 12,
        height: 12,
        borderRadius: 4,
        backgroundColor: 'rgba(255,255,255,0.2)',
    }
});
