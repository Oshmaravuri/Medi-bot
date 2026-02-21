import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StatusBar,
    Alert,
} from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';

const BLUE = '#1A9AE8';
const WHITE = '#FFFFFF';
const LIGHT_GRAY = '#F5F5F5';
const BORDER_COLOR = '#E0E0E0';
const TEXT_COLOR = '#333';
const LABEL_COLOR = '#888';

export default function AuthScreen({ onSignIn, onSignUp }: { onSignIn: () => void, onSignUp: (name: string, email: string, age: string) => void }) {
    const [showPassword, setShowPassword] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [age, setAge] = useState('');

    const validateEmail = (email: string) => {
        const re = /\S+@\S+\.\S+/;
        return re.test(email);
    };

    const handleSignUp = () => {
        if (!name.trim() || !email.trim() || !password.trim() || !age.trim()) {
            Alert.alert('Error', 'Please fill in all details');
            return;
        }

        if (!validateEmail(email)) {
            Alert.alert('Error', 'Please enter a valid email address');
            return;
        }

        if (password.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters');
            return;
        }

        const ageNum = parseInt(age);
        if (isNaN(ageNum) || ageNum <= 0) {
            Alert.alert('Error', 'Please enter a valid age');
            return;
        }

        onSignUp(name, email, age);
    };

    const handleSignIn = () => {
        // Since we are simulating, we just navigate to home if fields are not empty
        if (!email.trim() || !password.trim()) {
            Alert.alert('Error', 'Please enter email and password');
            return;
        }
        if (!validateEmail(email)) {
            Alert.alert('Error', 'Please enter a valid email address');
            return;
        }
        onSignIn();
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.root}
        >
            <StatusBar barStyle="dark-content" backgroundColor={WHITE} />
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Header Logo section */}
                <View style={styles.header}>
                    <LogoHorizontal />
                </View>

                <View style={styles.form}>
                    {/* Full Name */}
                    <View style={styles.inputContainer}>
                        <View style={styles.labelWrapper}>
                            <Text style={styles.label}>Full Name</Text>
                        </View>
                        <TextInput
                            style={styles.input}
                            placeholder="Maya"
                            placeholderTextColor="#AAA"
                            value={name}
                            onChangeText={setName}
                        />
                    </View>

                    {/* Email Address */}
                    <View style={styles.inputContainer}>
                        <View style={styles.labelWrapper}>
                            <Text style={styles.label}>Email Address</Text>
                        </View>
                        <TextInput
                            style={styles.input}
                            placeholder="maya@gmail.com"
                            placeholderTextColor="#AAA"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={email}
                            onChangeText={setEmail}
                        />
                    </View>

                    {/* Password */}
                    <View style={styles.inputContainer}>
                        <View style={styles.labelWrapper}>
                            <Text style={styles.label}>Password</Text>
                        </View>
                        <View style={styles.passwordWrapper}>
                            <TextInput
                                style={[styles.input, { flex: 1, borderTopWidth: 0, borderLeftWidth: 0, borderRightWidth: 0, borderBottomWidth: 0, marginTop: 0 }]}
                                placeholder="••••••••"
                                placeholderTextColor="#AAA"
                                secureTextEntry={!showPassword}
                                value={password}
                                onChangeText={setPassword}
                            />
                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
                                {showPassword ? <Eye size={24} color={BLUE} /> : <EyeOff size={24} color={BLUE} />}
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Age */}
                    <View style={styles.inputContainer}>
                        <View style={styles.labelWrapper}>
                            <Text style={styles.label}>Age</Text>
                        </View>
                        <TextInput
                            style={styles.input}
                            placeholder="29"
                            placeholderTextColor="#AAA"
                            keyboardType="numeric"
                            value={age}
                            onChangeText={setAge}
                        />
                    </View>

                    {/* Sign Up Button */}
                    <TouchableOpacity style={styles.signUpBtn} onPress={handleSignUp}>
                        <Text style={styles.signUpText}>Sign Up</Text>
                    </TouchableOpacity>

                    {/* Sign In Link */}
                    <View style={styles.row}>
                        <Text style={styles.footerText}>Already have an account? </Text>
                        <TouchableOpacity onPress={handleSignIn}>
                            <Text style={styles.signInLink}>Sign In</Text>
                        </TouchableOpacity>
                    </View>

                    {/* OR Separator */}
                    <View style={styles.separatorContainer}>
                        <View style={styles.line} />
                        <Text style={styles.orText}>or</Text>
                        <View style={styles.line} />
                    </View>

                    {/* Social Icons */}
                    <View style={styles.socialRow}>
                        <TouchableOpacity style={styles.socialBtn}>
                            <View style={styles.googleIcon}>
                                <Text style={styles.googleG}>G</Text>
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.socialBtn}>
                            <View style={[styles.googleIcon, { backgroundColor: '#1877F2' }]}>
                                <Text style={[styles.googleG, { color: WHITE }]}>f</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

/** Horizontal Logo component */
function LogoHorizontal() {
    return (
        <View style={lgo.container}>
            <View style={lgo.iconBox}>
                {/* Simplified small logo from our splash version */}
                <View style={lgo.blueCircle}>
                    <Text style={lgo.stethoscopeIcon}>🩺</Text>
                </View>
            </View>
            <Text style={lgo.text}>MediBot</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: WHITE,
    },
    scrollContent: {
        paddingHorizontal: 25,
        paddingTop: 60,
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: 50,
    },
    form: {
        width: '100%',
    },
    inputContainer: {
        marginBottom: 25,
        borderWidth: 1,
        borderColor: BORDER_COLOR,
        borderRadius: 8,
        paddingHorizontal: 15,
        height: 60,
        justifyContent: 'center',
        position: 'relative',
    },
    labelWrapper: {
        position: 'absolute',
        top: -10,
        left: 15,
        backgroundColor: WHITE,
        paddingHorizontal: 5,
        zIndex: 1,
    },
    label: {
        fontSize: 12,
        color: LABEL_COLOR,
    },
    input: {
        fontSize: 16,
        color: TEXT_COLOR,
        marginTop: 5,
        padding: 0,
    },
    passwordWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    eyeBtn: {
        padding: 5,
    },
    eyeIcon: {
        fontSize: 20,
        color: LABEL_COLOR,
    },
    signUpBtn: {
        height: 55,
        backgroundColor: BLUE,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 15,
        marginBottom: 20,
        shadowColor: BLUE,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 4,
    },
    signUpText: {
        color: WHITE,
        fontSize: 18,
        fontWeight: '700',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 30,
    },
    footerText: {
        color: '#666',
        fontSize: 14,
    },
    signInLink: {
        color: BLUE,
        fontSize: 14,
        fontWeight: '700',
        textDecorationLine: 'underline',
    },
    separatorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: '#333',
    },
    orText: {
        paddingHorizontal: 15,
        color: '#333',
        fontWeight: '600',
    },
    socialRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
    },
    socialBtn: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: BORDER_COLOR,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: WHITE,
    },
    googleIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    googleG: {
        fontSize: 22,
        fontWeight: '900',
        color: BLUE,
    },
});

const lgo = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconBox: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: BLUE,
        alignItems: 'center',
        justifyContent: 'center',
    },
    blueCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: WHITE,
        alignItems: 'center',
        justifyContent: 'center',
    },
    stethoscopeIcon: {
        fontSize: 30,
    },
    text: {
        fontSize: 42,
        fontWeight: '700',
        color: BLUE,
    },
});
