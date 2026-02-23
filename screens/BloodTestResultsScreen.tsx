import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    StatusBar,
    TouchableOpacity,
} from 'react-native';
import {
    ArrowLeft,
    Share2,
    Sparkles,
    TestTube2,
} from 'lucide-react-native';

const BLUE = '#007AFF';
const WHITE = '#FFFFFF';
const BG = '#F2F4F7';
const TEXT_DARK = '#1A1A2E';
const TEXT_MUTED = '#888888';
const GREEN = '#34C759';
const RED = '#FF3B30';
const YELLOW = '#FF9500';

interface BloodParam {
    name: string;
    value: number;
    unit: string;
    refLow: number;
    refHigh: number;
}

const cbcParams: BloodParam[] = [
    { name: 'Haemoglobin (HB)', value: 12.5, unit: 'g/dL', refLow: 12.0, refHigh: 15.0 },
    { name: 'Packed Cell Volume (PCV)', value: 36, unit: '%', refLow: 36, refHigh: 46 },
    { name: 'RBC Count', value: 5.2, unit: 'mill/cumm', refLow: 3.8, refHigh: 4.8 },
    { name: 'MCV', value: 87.75, unit: 'fL', refLow: 83, refHigh: 101 },
    { name: 'MCH', value: 27.2, unit: 'pg', refLow: 27, refHigh: 32 },
    { name: 'MCHC', value: 33.8, unit: 'g/dL', refLow: 31.5, refHigh: 34.5 },
    { name: 'RDW', value: 13.6, unit: '%', refLow: 11.6, refHigh: 14.0 },
    { name: 'Total WBC Count', value: 9200, unit: '/cumm', refLow: 4000, refHigh: 10000 },
];

const wbcDiffParams: BloodParam[] = [
    { name: 'Neutrophils', value: 60, unit: '%', refLow: 50, refHigh: 62 },
    { name: 'Lymphocytes', value: 31, unit: '%', refLow: 20, refHigh: 40 },
    { name: 'Monocytes', value: 6, unit: '%', refLow: 0, refHigh: 10 },
    { name: 'Eosinophils', value: 2, unit: '%', refLow: 0, refHigh: 6 },
    { name: 'Basophils', value: 1, unit: '%', refLow: 0, refHigh: 2 },
];

const plateletParams: BloodParam[] = [
    { name: 'Platelet Count', value: 150000, unit: '/cumm', refLow: 150000, refHigh: 410000 },
    { name: 'MPV', value: 9.4, unit: 'fL', refLow: 6.5, refHigh: 12 },
];

function getStatus(param: BloodParam): 'normal' | 'low' | 'high' {
    if (param.value < param.refLow) return 'low';
    if (param.value > param.refHigh) return 'high';
    return 'normal';
}

function getStatusColor(status: 'normal' | 'low' | 'high'): string {
    if (status === 'low') return RED;
    if (status === 'high') return YELLOW;
    return GREEN;
}

function getBarPosition(param: BloodParam): number {
    const range = param.refHigh - param.refLow;
    const extendedLow = param.refLow - range * 0.5;
    const extendedHigh = param.refHigh + range * 0.5;
    const totalRange = extendedHigh - extendedLow;
    const clamped = Math.max(extendedLow, Math.min(extendedHigh, param.value));
    return ((clamped - extendedLow) / totalRange) * 100;
}

function formatValue(val: number): string {
    if (val >= 1000) return val.toLocaleString();
    if (Number.isInteger(val)) return val.toString();
    return val.toFixed(1);
}

function ParamRow({ param }: { param: BloodParam }) {
    const status = getStatus(param);
    const color = getStatusColor(status);
    const position = getBarPosition(param);
    const refRange = param.refLow >= 1000
        ? `${param.refLow.toLocaleString()} - ${param.refHigh.toLocaleString()}`
        : `${param.refLow} - ${param.refHigh}`;

    return (
        <View style={rowStyles.container}>
            <View style={rowStyles.topRow}>
                <Text style={rowStyles.name}>{param.name}</Text>
                <View style={rowStyles.valueContainer}>
                    <Text style={[rowStyles.value, { color }]}>
                        {formatValue(param.value)}
                    </Text>
                    <Text style={rowStyles.unit}> {param.unit}</Text>
                </View>
            </View>
            <Text style={rowStyles.range}>Range: {refRange} {param.unit}</Text>
            {/* Status Bar */}
            <View style={rowStyles.barContainer}>
                <View style={[rowStyles.barSegment, { backgroundColor: '#FFD6D6', flex: 1 }]} />
                <View style={[rowStyles.barSegment, { backgroundColor: '#FFEACC', flex: 0.5 }]} />
                <View style={[rowStyles.barSegment, { backgroundColor: '#D4EDDA', flex: 2 }]} />
                <View style={[rowStyles.barSegment, { backgroundColor: '#FFEACC', flex: 0.5 }]} />
                <View style={[rowStyles.barSegment, { backgroundColor: '#FFD6D6', flex: 1 }]} />
            </View>
            {/* Indicator */}
            <View style={[rowStyles.indicator, { left: `${position}%` }]}>
                <View style={[rowStyles.indicatorDot, { backgroundColor: color }]} />
            </View>
        </View>
    );
}

function SectionHeader({ title }: { title: string }) {
    return (
        <View style={sectionStyles.header}>
            <Text style={sectionStyles.title}>{title}</Text>
        </View>
    );
}

export default function BloodTestResultsScreen({ onBack, hasResults = false }: { onBack: () => void; hasResults?: boolean }) {
    return (
        <View style={styles.root}>
            <StatusBar barStyle="dark-content" backgroundColor={BG} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={onBack} style={styles.headerBtn}>
                    <ArrowLeft size={24} color={TEXT_DARK} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Blood test Lab Result</Text>
                <TouchableOpacity style={styles.headerBtn}>
                    <Share2 size={22} color={TEXT_DARK} />
                </TouchableOpacity>
            </View>

            {!hasResults ? (
                /* Empty State */
                <View style={styles.emptyContainer}>
                    <View style={styles.emptyIconWrap}>
                        <TestTube2 size={64} color="#C8D6E5" />
                    </View>
                    <Text style={styles.emptyTitle}>No Results Yet</Text>
                    <Text style={styles.emptySubtitle}>
                        Scan your blood test reports to see the analysis here
                    </Text>
                </View>
            ) : (
                /* Results */
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* AI Analysis Card */}
                    <View style={styles.aiCard}>
                        <View style={styles.aiCardHeader}>
                            <View style={styles.aiIconContainer}>
                                <Sparkles size={20} color={WHITE} />
                            </View>
                            <Text style={styles.aiLabel}>AI Analysis</Text>
                        </View>
                        <Text style={styles.aiText}>
                            Your overall blood counts are within the normal range for hemoglobin level
                            (12.5 g/dL) and a borderline RBC count which may indicate mild dehydration.
                            WBC and platelet counts are within healthy limits.
                            Other parameters including MCV, MCH, and MCHC are all within the expected ranges.
                            Differential count is normal with no concerning shifts in white blood cell populations.
                        </Text>
                    </View>

                    {/* CBC Section */}
                    <SectionHeader title="Complete Blood Count (CBC)" />
                    {cbcParams.map((p, i) => (
                        <ParamRow key={`cbc-${i}`} param={p} />
                    ))}

                    {/* WBC Differential Section */}
                    <SectionHeader title="White Blood Cell Differential" />
                    {wbcDiffParams.map((p, i) => (
                        <ParamRow key={`wbc-${i}`} param={p} />
                    ))}

                    {/* Platelet Section */}
                    <SectionHeader title="Platelet Parameters" />
                    {plateletParams.map((p, i) => (
                        <ParamRow key={`plt-${i}`} param={p} />
                    ))}

                    <View style={{ height: 40 }} />
                </ScrollView>
            )}
        </View>
    );
}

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
        paddingTop: 48,
        paddingBottom: 12,
        backgroundColor: BG,
    },
    headerBtn: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: TEXT_DARK,
    },
    /* Empty State */
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    emptyIconWrap: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#EDF2F7',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    emptyTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: TEXT_DARK,
        marginBottom: 10,
    },
    emptySubtitle: {
        fontSize: 15,
        color: TEXT_MUTED,
        textAlign: 'center',
        lineHeight: 22,
    },
    /* Results */
    scrollContent: {
        paddingHorizontal: 16,
        paddingTop: 8,
    },
    aiCard: {
        backgroundColor: '#1A8FE3',
        borderRadius: 16,
        padding: 18,
        marginBottom: 20,
    },
    aiCardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    aiIconContainer: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    aiLabel: {
        fontSize: 16,
        fontWeight: '700',
        color: WHITE,
    },
    aiText: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
        lineHeight: 22,
    },
});

const sectionStyles = StyleSheet.create({
    header: {
        paddingVertical: 12,
        paddingHorizontal: 4,
    },
    title: {
        fontSize: 17,
        fontWeight: '700',
        color: TEXT_DARK,
    },
});

const rowStyles = StyleSheet.create({
    container: {
        backgroundColor: WHITE,
        borderRadius: 14,
        padding: 16,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 4,
        elevation: 1,
        position: 'relative',
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    name: {
        fontSize: 15,
        fontWeight: '600',
        color: TEXT_DARK,
        flex: 1,
    },
    valueContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    value: {
        fontSize: 18,
        fontWeight: '700',
    },
    unit: {
        fontSize: 12,
        color: TEXT_MUTED,
    },
    range: {
        fontSize: 12,
        color: TEXT_MUTED,
        marginBottom: 10,
    },
    barContainer: {
        flexDirection: 'row',
        height: 8,
        borderRadius: 4,
        overflow: 'hidden',
    },
    barSegment: {
        height: '100%',
    },
    indicator: {
        position: 'absolute',
        bottom: 12,
        marginLeft: 12,
        transform: [{ translateX: -6 }],
    },
    indicatorDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: WHITE,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.3,
        shadowRadius: 2,
        elevation: 3,
    },
});
