import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    ScrollView,
    StatusBar,
    Alert,
    Dimensions,
} from 'react-native';
import { ArrowLeft, Mars, Venus, Info, Users } from 'lucide-react-native';

const BLUE = '#1A9AE8';
const WHITE = '#FFFFFF';
const BG = '#F2F2F2';
const TEXT_DARK = '#1A1A2E';
const BORDER = '#E0E0E0';
const LABEL = '#999';
const SCREEN_W = Dimensions.get('window').width;

const HEALTH_TIPS: Record<string, string> = {
    Underweight: 'Consult with a healthcare provider for personalized advice on maintaining a healthy weight.',
    Normal: 'Great job! Maintain your healthy weight with a balanced diet and regular exercise.',
    Overweight: 'Consider a balanced diet and regular physical activity to reach a healthier weight.',
    Obese: 'We recommend consulting a healthcare provider for a personalized weight management plan.',
};

const getCategoryColor = (category: string) => {
    switch (category) {
        case 'Underweight': return BLUE;
        case 'Normal': return '#34C759';
        case 'Overweight': return '#FFCC00';
        case 'Obese': return '#FF3B30';
        default: return BLUE;
    }
};

/** Color bar: Blue | Green | Yellow | Red */
function BmiBar({ bmi }: { bmi: number }) {
    // The bar spans BMI 10 to 40 (range = 30)
    const MIN = 10;
    const MAX = 40;
    const RANGE = MAX - MIN;
    const barWidth = SCREEN_W - 72; // Padding adjustment

    const clampedBmi = Math.min(Math.max(bmi, MIN), MAX);
    const indicatorLeft = ((clampedBmi - MIN) / RANGE) * barWidth - 9;

    // Marker positions
    const pos185 = ((18.5 - MIN) / RANGE) * barWidth;
    const pos25 = ((25 - MIN) / RANGE) * barWidth;
    const pos30 = ((30 - MIN) / RANGE) * barWidth;

    return (
        <View style={barStyles.container}>
            {/* Segmented Bar */}
            <View style={barStyles.bar}>
                <View style={[barStyles.seg, { flex: 8.5, backgroundColor: BLUE, borderTopLeftRadius: 6, borderBottomLeftRadius: 6 }]} />
                <View style={[barStyles.seg, { flex: 6.5, backgroundColor: '#34C759' }]} />
                <View style={[barStyles.seg, { flex: 5, backgroundColor: '#FFCC00' }]} />
                <View style={[barStyles.seg, { flex: 10, backgroundColor: '#FF3B30', borderTopRightRadius: 6, borderBottomRightRadius: 6 }]} />

                {/* Indicator dot */}
                <View style={[barStyles.indicator, { left: indicatorLeft }]} />
            </View>

            {/* Labels */}
            <View style={barStyles.labels}>
                <Text style={[barStyles.labelText, { left: pos185 - 12 }]}>18.5</Text>
                <Text style={[barStyles.labelText, { left: pos25 - 12 }]}>25.0</Text>
                <Text style={[barStyles.labelText, { left: pos30 - 12 }]}>30.0</Text>
            </View>
        </View>
    );
}

export default function BmiScreen({ onBack }: { onBack: () => void }) {
    const [gender, setGender] = useState<'male' | 'female' | 'other' | null>(null);
    const [age, setAge] = useState('');
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [result, setResult] = useState<{ bmi: number; category: string } | null>(null);

    const calculateBmi = () => {
        if (!gender || !age || !height || !weight) {
            Alert.alert('Missing Info', 'Please fill all fields and select a gender.');
            return;
        }
        const h = parseFloat(height) / 100;
        const w = parseFloat(weight);

        if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) {
            Alert.alert('Invalid Input', 'Please enter valid height and weight values.');
            return;
        }

        const bmi = w / (h * h);
        let category = '';
        if (bmi < 18.5) category = 'Underweight';
        else if (bmi < 25) category = 'Normal';
        else if (bmi < 30) category = 'Overweight';
        else category = 'Obese';

        setResult({ bmi: Math.round(bmi * 10) / 10, category });
    };

    return (
        <View style={styles.root}>
            <StatusBar barStyle="dark-content" backgroundColor={BG} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={onBack}>
                    <ArrowLeft size={24} color={TEXT_DARK} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>BMI Calculator</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.card}>
                    {/* Gender Selection */}
                    <Text style={styles.fieldLabel}>Gender</Text>
                    <View style={styles.genderRow}>
                        <TouchableOpacity
                            style={[styles.genderCard, gender === 'male' && styles.genderCardActive]}
                            onPress={() => setGender('male')}
                        >
                            <Mars size={24} color={gender === 'male' ? BLUE : '#AAA'} />
                            <Text style={[styles.genderText, gender === 'male' && styles.genderTextActive]}>Male</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.genderCard, gender === 'female' && styles.genderCardActive]}
                            onPress={() => setGender('female')}
                        >
                            <Venus size={24} color={gender === 'female' ? BLUE : '#AAA'} />
                            <Text style={[styles.genderText, gender === 'female' && styles.genderTextActive]}>Female</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.genderCard, gender === 'other' && styles.genderCardActive]}
                            onPress={() => setGender('other')}
                        >
                            <Users size={24} color={gender === 'other' ? BLUE : '#AAA'} />
                            <Text style={[styles.genderText, gender === 'other' && styles.genderTextActive]}>Other</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Age Input */}
                    <View style={styles.inputWrap}>
                        <Text style={styles.inputLabel}>Age (years)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter your age (e.g. 25)"
                            placeholderTextColor={LABEL}
                            keyboardType="numeric"
                            value={age}
                            onChangeText={setAge}
                        />
                    </View>

                    {/* Height Input */}
                    <View style={styles.inputWrap}>
                        <Text style={styles.inputLabel}>Height (cm)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter your height (e.g. 175)"
                            placeholderTextColor={LABEL}
                            keyboardType="numeric"
                            value={height}
                            onChangeText={setHeight}
                        />
                    </View>

                    {/* Weight Input */}
                    <View style={styles.inputWrap}>
                        <Text style={styles.inputLabel}>Weight (kg)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter your weight (e.g. 55)"
                            placeholderTextColor={LABEL}
                            keyboardType="numeric"
                            value={weight}
                            onChangeText={setWeight}
                        />
                    </View>

                    {/* Calculate Button */}
                    <TouchableOpacity style={styles.calcBtn} onPress={calculateBmi}>
                        <Text style={styles.calcBtnText}>Calculate BMI</Text>
                    </TouchableOpacity>
                </View>

                {/* ── Result Section ── */}
                {result && (
                    <View style={styles.resultSection}>
                        <Text style={styles.bmiScoreTitle}>Your BMI Score</Text>
                        <Text style={styles.bmiValue}>{result.bmi}</Text>

                        <View style={styles.categoryPill}>
                            <Text style={[styles.categoryText, { color: getCategoryColor(result.category) }]}>
                                {result.category}
                            </Text>
                        </View>

                        <BmiBar bmi={result.bmi} />

                        <View style={styles.tipCard}>
                            <View style={styles.tipHeader}>
                                <Info size={18} color="#666" />
                                <Text style={styles.tipTitle}>Health Tip</Text>
                            </View>
                            <Text style={styles.tipText}>{HEALTH_TIPS[result.category]}</Text>
                        </View>
                    </View>
                )}

                <View style={{ height: 40 }} />
            </ScrollView>
        </View>
    );
}

const barStyles = StyleSheet.create({
    container: {
        marginTop: 20,
        marginBottom: 8,
        width: '100%',
    },
    bar: {
        flexDirection: 'row',
        height: 12,
        borderRadius: 6,
        overflow: 'visible',
        position: 'relative',
    },
    seg: {
        height: 12,
    },
    indicator: {
        position: 'absolute',
        top: -3,
        width: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: WHITE,
        borderWidth: 3,
        borderColor: '#333',
    },
    labels: {
        flexDirection: 'row',
        marginTop: 8,
        position: 'relative',
        height: 20,
    },
    labelText: {
        position: 'absolute',
        fontSize: 12,
        color: LABEL,
    },
});

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: BG,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingTop: 44,
        paddingBottom: 12,
        backgroundColor: BG,
    },
    backBtn: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: TEXT_DARK,
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 40,
    },
    card: {
        backgroundColor: WHITE,
        borderRadius: 20,
        padding: 20,
        width: '100%',
    },
    fieldLabel: {
        fontSize: 14,
        color: LABEL,
        marginBottom: 12,
    },
    genderRow: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 16,
    },
    genderCard: {
        flex: 1,
        height: 70,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: BORDER,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 4,
    },
    genderCardActive: {
        borderColor: BLUE,
        backgroundColor: '#F0F8FF',
    },
    genderText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#AAA',
    },
    genderTextActive: {
        color: TEXT_DARK,
    },
    inputWrap: {
        marginBottom: 12,
        borderWidth: 1,
        borderColor: BORDER,
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingTop: 6,
        paddingBottom: 2,
    },
    inputLabel: {
        fontSize: 12,
        color: LABEL,
        marginBottom: 2,
    },
    input: {
        fontSize: 16,
        color: TEXT_DARK,
        paddingVertical: 6,
        paddingHorizontal: 0,
    },
    calcBtn: {
        backgroundColor: BLUE,
        borderRadius: 30,
        height: 54,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,
    },
    calcBtnText: {
        color: WHITE,
        fontSize: 17,
        fontWeight: '700',
    },
    resultSection: {
        backgroundColor: WHITE,
        borderRadius: 20,
        padding: 24,
        marginTop: 16,
        alignItems: 'center',
        width: '100%',
    },
    bmiScoreTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: TEXT_DARK,
        marginBottom: 8,
    },
    bmiValue: {
        fontSize: 48,
        fontWeight: '800',
        color: BLUE,
        lineHeight: 56,
    },
    categoryPill: {
        backgroundColor: '#F0F0F0',
        borderRadius: 20,
        paddingHorizontal: 20,
        paddingVertical: 6,
        marginTop: 4,
        marginBottom: 2,
    },
    categoryText: {
        fontSize: 16,
        fontWeight: '700',
    },
    tipCard: {
        width: '100%',
        backgroundColor: '#F5F5F5',
        borderRadius: 14,
        padding: 16,
        marginTop: 20,
    },
    tipHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 8,
    },
    tipTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: TEXT_DARK,
    },
    tipText: {
        fontSize: 15,
        color: '#444',
        lineHeight: 22,
    },
});
