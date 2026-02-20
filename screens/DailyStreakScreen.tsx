import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Modal,
    FlatList,
} from 'react-native';
import { ArrowLeft, Trophy, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react-native';

const BLUE = '#1A9AE8';
const WHITE = '#FFFFFF';
const BG = '#F2F2F2';
const TEXT_DARK = '#1A1A2E';
const TEXT_MUTED = '#888888';

const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

export default function DailyStreakScreen({ onBack }: { onBack: () => void }) {
    const [currentDate, setCurrentDate] = useState(new Date(2026, 1, 1));
    const [streak, setStreak] = useState(0);
    const [showMonthPicker, setShowMonthPicker] = useState(false);
    const [showYearPicker, setShowYearPicker] = useState(false);

    const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    const years = Array.from({ length: 11 }, (_, i) => 2020 + i);

    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();

    // Logic to generate calendar days
    const getCalendarDays = () => {
        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const daysArr = [];

        // Padding for previous month
        for (let i = 0; i < firstDayOfMonth; i++) {
            daysArr.push({ day: '', type: 'empty' });
        }

        // Current month days
        for (let i = 1; i <= daysInMonth; i++) {
            daysArr.push({ day: i.toString(), type: 'date' });
        }

        // Padding for next month to fill the grid (6 rows * 7 days = 42 cells)
        const totalCells = daysArr.length > 35 ? 42 : 35;
        const nextMonthPadding = totalCells - daysArr.length;
        for (let i = 1; i <= nextMonthPadding; i++) {
            daysArr.push({ day: i.toString(), type: 'next-month' });
        }
        return daysArr;
    };

    const calendarDays = getCalendarDays();

    const handlePrevMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1));
    };

    return (
        <View style={styles.root}>
            <StatusBar barStyle="dark-content" backgroundColor={BG} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={onBack}>
                    <ArrowLeft size={24} color={TEXT_DARK} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Daily Streak</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Trophy Section */}
                <View style={styles.trophyContainer}>
                    <View style={styles.trophyCircle}>
                        <Trophy size={48} color="#FFCC00" fill="#FFCC00" />
                    </View>
                    <Text style={styles.yearText}>{year}</Text>
                    <Text style={styles.monthText}>{MONTHS[month]}</Text>
                </View>

                {/* Streak Pill */}
                <View style={styles.streakPill}>
                    <Text style={styles.streakText}>🔥 {streak} day streak</Text>
                </View>

                {/* Calendar Card */}
                <View style={styles.calendarCard}>
                    {/* Calendar Header */}
                    <View style={styles.calendarHeader}>
                        <TouchableOpacity onPress={handlePrevMonth}>
                            <ChevronLeft size={24} color={BLUE} />
                        </TouchableOpacity>

                        <View style={styles.dateSelectors}>
                            <TouchableOpacity style={styles.selector} onPress={() => setShowMonthPicker(true)}>
                                <Text style={styles.selectorText}>{MONTHS[month]}</Text>
                                <ChevronDown size={16} color={TEXT_DARK} />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.selector} onPress={() => setShowYearPicker(true)}>
                                <Text style={styles.selectorText}>{year}</Text>
                                <ChevronDown size={16} color={TEXT_DARK} />
                            </TouchableOpacity>
                        </View>

                        <TouchableOpacity onPress={handleNextMonth}>
                            <ChevronRight size={24} color={BLUE} />
                        </TouchableOpacity>
                    </View>

                    {/* Month Picker Modal */}
                    <Modal visible={showMonthPicker} transparent animationType="fade">
                        <TouchableOpacity
                            style={styles.modalOverlay}
                            activeOpacity={1}
                            onPress={() => setShowMonthPicker(false)}
                        >
                            <View style={styles.pickerContent}>
                                <Text style={styles.pickerTitle}>Select Month</Text>
                                <FlatList
                                    data={MONTHS}
                                    keyExtractor={(item) => item}
                                    renderItem={({ item, index }) => (
                                        <TouchableOpacity
                                            style={[styles.pickerItem, month === index && styles.pickerItemActive]}
                                            onPress={() => {
                                                setCurrentDate(new Date(year, index, 1));
                                                setShowMonthPicker(false);
                                            }}
                                        >
                                            <Text style={[styles.pickerItemText, month === index && styles.pickerItemTextActive]}>
                                                {item}
                                            </Text>
                                        </TouchableOpacity>
                                    )}
                                />
                            </View>
                        </TouchableOpacity>
                    </Modal>

                    {/* Year Picker Modal */}
                    <Modal visible={showYearPicker} transparent animationType="fade">
                        <TouchableOpacity
                            style={styles.modalOverlay}
                            activeOpacity={1}
                            onPress={() => setShowYearPicker(false)}
                        >
                            <View style={styles.pickerContent}>
                                <Text style={styles.pickerTitle}>Select Year</Text>
                                <FlatList
                                    data={years}
                                    keyExtractor={(item) => item.toString()}
                                    renderItem={({ item }) => (
                                        <TouchableOpacity
                                            style={[styles.pickerItem, year === item && styles.pickerItemActive]}
                                            onPress={() => {
                                                setCurrentDate(new Date(item, month, 1));
                                                setShowYearPicker(false);
                                            }}
                                        >
                                            <Text style={[styles.pickerItemText, year === item && styles.pickerItemTextActive]}>
                                                {item}
                                            </Text>
                                        </TouchableOpacity>
                                    )}
                                />
                            </View>
                        </TouchableOpacity>
                    </Modal>

                    {/* Day Labels */}
                    <View style={styles.dayLabelsRow}>
                        {days.map(day => (
                            <Text key={day} style={styles.dayLabel}>{day}</Text>
                        ))}
                    </View>

                    {/* Calendar Grid */}
                    <View style={styles.grid}>
                        {calendarDays.map((item, index) => (
                            <View key={index} style={styles.gridCell}>
                                <Text style={[
                                    styles.dateText,
                                    item.type === 'next-month' && styles.nextMonthText
                                ]}>
                                    {item.day}
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>
            </ScrollView>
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
        alignItems: 'center',
        paddingBottom: 20,
    },
    trophyContainer: {
        alignItems: 'center',
        marginTop: 10,
    },
    trophyCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: WHITE,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        marginBottom: 8,
    },
    yearText: {
        fontSize: 16,
        color: TEXT_MUTED,
        fontWeight: '500',
    },
    monthText: {
        fontSize: 20,
        color: TEXT_DARK,
        fontWeight: '700',
        marginTop: 2,
    },
    streakPill: {
        backgroundColor: WHITE,
        borderRadius: 25,
        paddingHorizontal: 16,
        paddingVertical: 8,
        marginTop: 12,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    streakText: {
        fontSize: 16,
        fontWeight: '600',
        color: BLUE,
    },
    calendarCard: {
        backgroundColor: WHITE,
        borderRadius: 20,
        width: '90%',
        marginTop: 20,
        padding: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    calendarHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    dateSelectors: {
        flexDirection: 'row',
        gap: 10,
    },
    selector: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: WHITE,
        borderWidth: 1,
        borderColor: '#EEE',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 6,
        gap: 4,
    },
    selectorText: {
        fontSize: 14,
        fontWeight: '600',
        color: TEXT_DARK,
    },
    dayLabelsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 10,
    },
    dayLabel: {
        width: 36,
        textAlign: 'center',
        fontSize: 13,
        color: TEXT_MUTED,
        fontWeight: '500',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'flex-start',
    },
    gridCell: {
        width: '14.28%',
        height: 36,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 4,
    },
    dateText: {
        fontSize: 15,
        color: TEXT_DARK,
        fontWeight: '500',
    },
    nextMonthText: {
        color: '#DDD',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    pickerContent: {
        backgroundColor: WHITE,
        borderRadius: 20,
        width: '80%',
        maxHeight: '60%',
        padding: 20,
    },
    pickerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: TEXT_DARK,
        marginBottom: 16,
        textAlign: 'center',
    },
    pickerItem: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 10,
        marginBottom: 4,
    },
    pickerItemActive: {
        backgroundColor: '#F0F8FF',
    },
    pickerItemText: {
        fontSize: 16,
        color: TEXT_DARK,
        textAlign: 'center',
    },
    pickerItemTextActive: {
        color: BLUE,
        fontWeight: '700',
    },
});
