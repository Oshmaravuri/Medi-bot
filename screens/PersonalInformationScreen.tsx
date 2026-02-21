import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    ScrollView,
    StatusBar,
    SafeAreaView,
} from 'react-native';
import { ArrowLeft, Pencil } from 'lucide-react-native';

const BLUE = '#007AFF';
const WHITE = '#FFFFFF';
const BG_COLOR = '#F8F9FA';
const TEXT_DARK = '#000000';
const TEXT_MUTED = '#888888';
const BORDER_COLOR = '#E0E0E0';

interface PersonalInformationScreenProps {
    userName: string;
    userEmail: string;
    userAge: string;
    onBack: () => void;
    onSave: (name: string, email: string, age: string) => void;
}

export default function PersonalInformationScreen({
    userName,
    userEmail,
    userAge,
    onBack,
    onSave,
}: PersonalInformationScreenProps) {
    const [fullName, setFullName] = useState(userName);
    const [email, setEmail] = useState(userEmail);
    const [age, setAge] = useState(userAge);

    const nameInputRef = useRef<TextInput>(null);
    const ageInputRef = useRef<TextInput>(null);

    const handleSave = () => {
        onSave(fullName, email, age);
    };

    return (
        <SafeAreaView style={styles.root}>
            <StatusBar barStyle="dark-content" backgroundColor={WHITE} />

            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <TouchableOpacity onPress={onBack} style={styles.backBtn}>
                        <ArrowLeft size={24} color={TEXT_DARK} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Personal Information</Text>
                </View>
                <TouchableOpacity onPress={handleSave}>
                    <Text style={styles.saveBtnText}>Save</Text>
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Full Name Field */}
                <View style={styles.inputContainer}>
                    <View style={styles.labelWrapper}>
                        <Text style={styles.labelText}>Full Name</Text>
                    </View>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            ref={nameInputRef}
                            style={styles.input}
                            value={fullName}
                            onChangeText={setFullName}
                        />
                        <TouchableOpacity onPress={() => nameInputRef.current?.focus()}>
                            <Pencil size={20} color={BLUE} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Email Address Field */}
                <View style={styles.inputContainer}>
                    <View style={styles.labelWrapper}>
                        <Text style={styles.labelText}>Email Address</Text>
                    </View>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            editable={false} // Match image, no edit icon usually means read-only or just display
                        />
                    </View>
                </View>

                {/* Age Field */}
                <View style={styles.inputContainer}>
                    <View style={styles.labelWrapper}>
                        <Text style={styles.labelText}>Age</Text>
                    </View>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            ref={ageInputRef}
                            style={styles.input}
                            value={age}
                            onChangeText={setAge}
                            keyboardType="numeric"
                        />
                        <TouchableOpacity onPress={() => ageInputRef.current?.focus()}>
                            <Pencil size={20} color={BLUE} />
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: BG_COLOR,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: BG_COLOR,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    backBtn: {
        marginRight: 16,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: TEXT_DARK,
    },
    saveBtnText: {
        fontSize: 18,
        fontWeight: '600',
        color: BLUE,
    },
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
        gap: 25,
    },
    inputContainer: {
        position: 'relative',
        marginBottom: 10,
    },
    labelWrapper: {
        position: 'absolute',
        top: -10,
        left: 15,
        backgroundColor: BG_COLOR,
        paddingHorizontal: 8,
        zIndex: 1,
    },
    labelText: {
        fontSize: 12,
        color: TEXT_MUTED,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: BORDER_COLOR,
        borderRadius: 8,
        paddingHorizontal: 15,
        paddingVertical: 12,
        backgroundColor: 'transparent',
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: TEXT_DARK,
        padding: 0,
    },
});
