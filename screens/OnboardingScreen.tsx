import React, { useRef, useState, memo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    Dimensions,
    StatusBar,
    Animated,
} from 'react-native';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
const BLUE = '#1A9AE8';
const WHITE = '#FFFFFF';



/* ──────────────────────────── Main Component ──────────────────────────── */
interface Props {
    onDone: () => void;
}

export default function OnboardingScreen({ onDone }: Props) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const flatRef = useRef<FlatList>(null);

    const goTo = (index: number) => {
        flatRef.current?.scrollToIndex({ index, animated: true });
        setCurrentIndex(index);
    };

    const handleNext = () => {
        if (currentIndex < slides.length - 1) {
            const nextIndex = currentIndex + 1;
            flatRef.current?.scrollToIndex({ index: nextIndex, animated: true });
            setCurrentIndex(nextIndex);
        } else {
            onDone();
        }
    };

    const handleBack = () => {
        if (currentIndex > 0) goTo(currentIndex - 1);
    };

    const isFirst = currentIndex === 0;
    const isLast = currentIndex === slides.length - 1;

    return (
        <View style={styles.root}>
            <StatusBar backgroundColor={BLUE} barStyle="light-content" />

            {/* Skip button: Visible until the last slide (as requested) */}
            {!isLast && (
                <TouchableOpacity style={styles.skipBtn} onPress={onDone}>
                    <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>
            )}

            {/* Slides */}
            <FlatList
                ref={flatRef}
                data={slides}
                keyExtractor={item => item.key}
                horizontal
                pagingEnabled
                scrollEnabled={false}
                showsHorizontalScrollIndicator={false}
                renderItem={({ item }) => (
                    <SlideItem title={item.title} description={item.description} Illustration={item.Illustration} />
                )}
            />

            {/* Bottom controls */}
            <View style={styles.footer}>
                {/* Dot indicators */}
                <View style={styles.dots}>
                    {slides.map((_, i) => (
                        <View
                            key={i}
                            style={[styles.dot, i === currentIndex && styles.dotActive]}
                        />
                    ))}
                </View>

                {/* Navigation buttons */}
                <View style={styles.btnRow}>
                    {!isFirst && (
                        <TouchableOpacity style={styles.backBtn} onPress={handleBack}>
                            <Text style={styles.backArrow}>←</Text>
                        </TouchableOpacity>
                    )}
                    <TouchableOpacity
                        style={[styles.nextBtn, isFirst && styles.nextBtnFull]}
                        onPress={handleNext}
                    >
                        <Text style={styles.nextText}>
                            {isLast ? 'Get Started' : 'Next'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

/* ──────────────────────────── Slide Item ──────────────────────────── */
function SlideItem({
    title,
    description,
    Illustration,
}: {
    title: string;
    description: string;
    Illustration: React.FC;
}) {
    return (
        <View style={slide.container}>
            {/* Blue illustration area */}
            <View style={slide.top}>
                <View style={slide.illWrapper}>
                    <Illustration />
                </View>
            </View>

            {/* White text area */}
            <View style={slide.bottom}>
                <Text style={slide.title}>{title}</Text>
                <Text style={slide.desc}>{description}</Text>
            </View>
        </View>
    );
}

/* ──────────────────────── Illustrations ──────────────────────── */

/** Slide 1 – Scan & Organize: phone + document + heart */
const ScanIllustration = memo(function ScanIllustration() {
    return (
        <View style={ill.root}>
            {/* Soft Glow Background */}
            <View style={ill.glow} />

            {/* Main: person holding a phone */}
            <View style={ill.mainContent}>
                {/* Floating Prescription Document */}
                <View style={ill.docCard}>
                    <View style={ill.docHeader} />
                    <View style={ill.docLine} />
                    <View style={[ill.docLine, { width: 50, opacity: 0.6 }]} />
                    <View style={[ill.docLine, { width: 40, opacity: 0.4 }]} />
                </View>

                {/* Person Silhouette */}
                <View style={ill.p1Wrap}>
                    <View style={ill.personHead} />
                    <View style={ill.personBody} />
                    {/* Phone in hand with "Scanning" glow */}
                    <View style={ill.phone}>
                        <View style={ill.phoneScreen} />
                        <View style={ill.scanLine} />
                    </View>
                </View>
            </View>

            {/* Floating Icons */}
            <View style={[ill.floating, { top: -20, left: -40 }]}>
                <Text style={{ fontSize: 40 }}>📄</Text>
            </View>
            <View style={[ill.floating, { bottom: 20, right: -30 }]}>
                <Text style={{ fontSize: 32 }}>❤️</Text>
            </View>
        </View>
    );
});

/** Slide 2 – Track and Get Reminded: calendar + person sitting */
const TrackIllustration = memo(function TrackIllustration() {
    return (
        <View style={ill.root}>
            <View style={ill.glow} />

            {/* Calendar card with realistic shadow */}
            <View style={ill.calendar}>
                <View style={ill.calHeader}>
                    <Text style={ill.calTitle}>MARCH 2026</Text>
                </View>
                <View style={ill.calGrid}>
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                        <Text key={i} style={ill.calDay}>{d}</Text>
                    ))}
                    {Array.from({ length: 28 }, (_, i) => (
                        <View key={i} style={[ill.calCell, i === 12 && ill.calHighlight]}>
                            <Text style={[ill.calNum, i === 12 && ill.calNumHl]}>{i + 1}</Text>
                        </View>
                    ))}
                </View>
            </View>

            {/* Floating Reminders */}
            <View style={[ill.floating, { top: 0, right: -40 }]}>
                <View style={ill.reminderSmall}>
                    <Text style={{ fontSize: 18 }}>💊</Text>
                </View>
            </View>
            <View style={[ill.floating, { bottom: 0, left: -40 }]}>
                <View style={ill.reminderSmall}>
                    <Text style={{ fontSize: 18 }}>⏰</Text>
                </View>
            </View>
        </View>
    );
});

/** Slide 3 – Instant Results: report + magnifier + person */
const ResultsIllustration = memo(function ResultsIllustration() {
    return (
        <View style={ill.root}>
            <View style={ill.glow} />

            {/* Analysis Dashboard */}
            <View style={ill.reportDoc}>
                <View style={ill.reportHeader}>
                    <View style={ill.headerDot} />
                    <View style={ill.headerLine} />
                </View>

                {/* Bar chart representing health metrics */}
                <View style={ill.barChart}>
                    {[40, 70, 55, 85].map((h, i) => (
                        <View key={i} style={[ill.bar, { height: h }]} />
                    ))}
                </View>

                {/* Prediction line */}
                <View style={ill.trendLine}>
                    <View style={ill.docLine} />
                    <Text style={ill.aiBadge}>AI ANALYSIS</Text>
                </View>
            </View>

            {/* Magnifier detailing the results */}
            <View style={ill.magnifierWrap}>
                <View style={ill.magnifierCircle}>
                    <View style={ill.magInside} />
                </View>
                <View style={ill.magnifierHandle} />
            </View>
        </View>
    );
});

/* ──────────────────────────── Data ──────────────────────────── */
const slides = [
    {
        key: '1',
        title: 'Scan & Organize',
        description:
            'Easily scan your prescriptions and blood test reports using your camera',
        Illustration: ScanIllustration,
    },
    {
        key: '2',
        title: 'Track and Get Reminded',
        description:
            'Set medication reminders and track your adherence with streak tracking',
        Illustration: TrackIllustration,
    },
    {
        key: '3',
        title: 'Instant Results',
        description:
            'Get immediate analysis of your prescriptions and reports based on AI',
        Illustration: ResultsIllustration,
    },
];

/* ──────────────────────────── Styles ──────────────────────────── */
const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: WHITE,
    },
    skipBtn: {
        position: 'absolute',
        top: 48,
        right: 24,
        zIndex: 10,
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    skipText: {
        color: WHITE,
        fontSize: 15,
        fontWeight: '600',
    },
    footer: {
        paddingHorizontal: 24,
        paddingBottom: 40,
        backgroundColor: WHITE,
    },
    dots: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 32,
        gap: 10,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#E0E0E0',
    },
    dotActive: {
        backgroundColor: BLUE,
        width: 24,
    },
    btnRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    backBtn: {
        width: 56,
        height: 56,
        borderRadius: 28,
        borderWidth: 1.5,
        borderColor: '#E0E0E0',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: WHITE,
    },
    backArrow: {
        fontSize: 24,
        color: '#666',
        fontWeight: '300',
    },
    nextBtn: {
        flex: 1,
        height: 56,
        backgroundColor: BLUE,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: BLUE,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    nextBtnFull: {
        flex: 1,
    },
    nextText: {
        color: WHITE,
        fontSize: 18,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
});

const slide = StyleSheet.create({
    container: {
        width: SCREEN_W,
        flex: 1,
    },
    top: {
        backgroundColor: BLUE,
        height: SCREEN_H * 0.55,
        borderBottomLeftRadius: 60,
        borderBottomRightRadius: 60,
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingBottom: 40,
    },
    illWrapper: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    bottom: {
        flex: 1,
        paddingHorizontal: 40,
        paddingTop: 48,
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#121212',
        textAlign: 'center',
        marginBottom: 16,
    },
    desc: {
        fontSize: 16,
        color: '#555',
        textAlign: 'center',
        lineHeight: 26,
        fontWeight: '400',
    },
});

/* Illustration inner styles */
const ill = StyleSheet.create({
    root: {
        width: 200,
        height: 200,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    glow: {
        position: 'absolute',
        width: 240,
        height: 240,
        borderRadius: 120,
        backgroundColor: 'rgba(255,255,255,0.15)',
    },
    mainContent: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: 15,
    },
    floating: {
        position: 'absolute',
        zIndex: 5,
    },
    /* Scan Slide */
    docCard: {
        width: 80,
        height: 110,
        backgroundColor: WHITE,
        borderRadius: 12,
        padding: 12,
        gap: 8,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 10,
        transform: [{ rotate: '-10deg' }],
    },
    docHeader: {
        height: 10,
        width: 30,
        backgroundColor: BLUE,
        borderRadius: 2,
    },
    docLine: {
        height: 4,
        width: 55,
        backgroundColor: '#E8F1F9',
        borderRadius: 2,
    },
    p1Wrap: {
        alignItems: 'center',
    },
    personHead: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#FFE5D9',
        marginBottom: 5,
    },
    personBody: {
        width: 44,
        height: 60,
        borderTopLeftRadius: 22,
        borderTopRightRadius: 22,
        borderBottomLeftRadius: 8,
        borderBottomRightRadius: 8,
        backgroundColor: WHITE,
    },
    phone: {
        position: 'absolute',
        bottom: 10,
        right: -20,
        width: 26,
        height: 46,
        backgroundColor: '#1A1A1A',
        borderRadius: 6,
        padding: 3,
        overflow: 'hidden',
    },
    phoneScreen: {
        flex: 1,
        backgroundColor: '#4dabf7',
        borderRadius: 3,
    },
    scanLine: {
        position: 'absolute',
        top: 20,
        left: 0,
        right: 0,
        height: 2,
        backgroundColor: WHITE,
        opacity: 0.8,
    },
    /* Track Slide */
    calendar: {
        width: 180,
        backgroundColor: WHITE,
        borderRadius: 20,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 15,
        elevation: 12,
    },
    calHeader: {
        backgroundColor: '#F8F9FA',
        paddingVertical: 10,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
    },
    calTitle: {
        fontSize: 10,
        fontWeight: '800',
        color: '#333',
        letterSpacing: 1.5,
    },
    calGrid: {
        padding: 12,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 4,
    },
    calDay: {
        width: 20,
        textAlign: 'center',
        fontSize: 9,
        fontWeight: '700',
        color: '#BBB',
        marginBottom: 4,
    },
    calCell: {
        width: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
    },
    calHighlight: {
        backgroundColor: BLUE,
    },
    calNum: {
        fontSize: 10,
        color: '#444',
    },
    calNumHl: {
        color: WHITE,
        fontWeight: '800',
    },
    reminderSmall: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: WHITE,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
    },
    /* Results Slide */
    reportDoc: {
        width: 150,
        backgroundColor: WHITE,
        borderRadius: 16,
        padding: 16,
        gap: 12,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 15,
    },
    reportHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    headerDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#40C057',
    },
    headerLine: {
        height: 8,
        flex: 1,
        backgroundColor: '#F1F3F5',
        borderRadius: 4,
    },
    barChart: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        height: 60,
        paddingHorizontal: 10,
    },
    bar: {
        width: 18,
        backgroundColor: BLUE,
        borderRadius: 4,
        opacity: 0.9,
    },
    trendLine: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 4,
    },
    aiBadge: {
        fontSize: 9,
        fontWeight: '800',
        color: BLUE,
        backgroundColor: '#E7F5FF',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    magnifierWrap: {
        position: 'absolute',
        bottom: -20,
        right: -10,
        alignItems: 'center',
    },
    magnifierCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 4,
        borderColor: WHITE,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    magInside: {
        width: 15,
        height: 15,
        borderRadius: 7.5,
        backgroundColor: WHITE,
        opacity: 0.6,
    },
    magnifierHandle: {
        width: 6,
        height: 20,
        backgroundColor: WHITE,
        borderRadius: 3,
        transform: [{ rotate: '45deg' }],
        marginTop: -8,
        marginLeft: 25,
    },
});

