import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    Image,
    StatusBar,
    SafeAreaView,
    Modal,
    Pressable,
    TextInput,
} from 'react-native';
import { ArrowLeft, Search, Filter, Pill, Droplet, Calendar, X, ChevronLeft, ChevronRight } from 'lucide-react-native';
import { MedicalRecord } from '../App';

const BLUE = '#007AFF';
const WHITE = '#FFFFFF';
const BG_COLOR = '#F8F9FA';
const TEXT_DARK = '#000000';
const TEXT_MUTED = '#888888';

interface MyRecordsScreenProps {
    records: MedicalRecord[];
    onBack: () => void;
}

export default function MyRecordsScreen({ records, onBack }: MyRecordsScreenProps) {
    const [filter, setFilter] = useState<'All' | 'Prescriptions' | 'Blood Analysis'>('All');
    const [showFilterModal, setShowFilterModal] = useState(false);
    const [selectedMember, setSelectedMember] = useState<'Maya (You)' | 'Diya (Mother)' | null>(null);
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [appliedMember, setAppliedMember] = useState<'Maya (You)' | 'Diya (Mother)' | null>(null);
    const [appliedFromDate, setAppliedFromDate] = useState('');
    const [appliedToDate, setAppliedToDate] = useState('');

    // Date Picker State
    const [showCalendar, setShowCalendar] = useState(false);
    const [pickingDateType, setPickingDateType] = useState<'from' | 'to' | null>(null);

    const filteredRecords = records.filter(record => {
        // Tab Filter
        if (filter === 'Prescriptions' && record.type !== 'prescription') return false;
        if (filter === 'Blood Analysis' && record.type !== 'blood_report') return false;

        // Member Filter
        if (appliedMember && record.patientName !== appliedMember) return false;

        // Date Range Filter (Basic implementation for mock dates like "12 Feb 2026")
        if (appliedFromDate || appliedToDate) {
            const recordDate = new Date(record.date);
            if (appliedFromDate) {
                const from = new Date(appliedFromDate);
                if (recordDate < from) return false;
            }
            if (appliedToDate) {
                const to = new Date(appliedToDate);
                if (recordDate > to) return false;
            }
        }

        return true;
    });

    const handleDateSelect = (date: string) => {
        if (pickingDateType === 'from') setFromDate(date);
        else if (pickingDateType === 'to') setToDate(date);
        setShowCalendar(false);
        setPickingDateType(null);
    };

    const prescriptionCount = records.filter(r => r.type === 'prescription').length;
    const bloodCount = records.filter(r => r.type === 'blood_report').length;

    const renderItem = ({ item }: { item: MedicalRecord }) => (
        <TouchableOpacity style={styles.card}>
            <Image source={{ uri: item.imageUri }} style={styles.recordImage} />
            <View style={styles.cardContent}>
                <View>
                    <Text style={styles.label}>Patient</Text>
                    <Text style={styles.patientName}>{item.patientName}</Text>
                    <Text style={[styles.label, { marginTop: 10 }]}>Uploaded Date</Text>
                    <Text style={styles.dateText}>{item.date}</Text>
                </View>
                <View style={styles.iconCircle}>
                    {item.type === 'prescription' ? (
                        <Pill size={20} color={BLUE} />
                    ) : (
                        <Droplet size={20} color={BLUE} />
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );

    const EmptyState = () => (
        <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>you can see uploaded prescriptions and reports here</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.root}>
            <StatusBar barStyle="dark-content" backgroundColor={WHITE} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={onBack} style={styles.headerBtn}>
                    <ArrowLeft size={24} color={TEXT_DARK} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Records</Text>
                <View style={styles.headerActions}>
                    <TouchableOpacity
                        style={styles.headerBtn}
                        onPress={() => setShowFilterModal(true)}
                    >
                        <Filter size={22} color={BLUE} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.headerBtn}>
                        <Search size={22} color={BLUE} />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Tabs */}
            {records.length > 0 && (
                <View style={styles.tabsContainer}>
                    <TouchableOpacity
                        style={[styles.tab, filter === 'All' && styles.tabActive]}
                        onPress={() => setFilter('All')}
                    >
                        <Text style={[styles.tabText, filter === 'All' && styles.tabTextActive]}>
                            All ({records.length})
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, filter === 'Prescriptions' && styles.tabActive]}
                        onPress={() => setFilter('Prescriptions')}
                    >
                        <Text style={[styles.tabText, filter === 'Prescriptions' && styles.tabTextActive]}>
                            Prescriptions ({prescriptionCount})
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, filter === 'Blood Analysis' && styles.tabActive]}
                        onPress={() => setFilter('Blood Analysis')}
                    >
                        <Text style={[styles.tabText, filter === 'Blood Analysis' && styles.tabTextActive]}>
                            Blood Analysis ({bloodCount})
                        </Text>
                    </TouchableOpacity>
                </View>
            )}

            {/* List */}
            <FlatList
                data={filteredRecords}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={EmptyState}
                showsVerticalScrollIndicator={false}
            />

            {/* Filter Modal */}
            <Modal
                visible={showFilterModal}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowFilterModal(false)}
            >
                <Pressable
                    style={styles.modalOverlay}
                    onPress={() => setShowFilterModal(false)}
                >
                    <View style={styles.filterSheet}>
                        <Pressable style={styles.filterContent} onPress={(e) => e.stopPropagation()}>
                            <View style={styles.sheetHeader}>
                                <Text style={styles.sheetTitle}>Filters</Text>
                            </View>

                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>Members</Text>
                                <View style={styles.chipsRow}>
                                    <TouchableOpacity
                                        style={[styles.chip, selectedMember === 'Maya (You)' && styles.chipActive]}
                                        onPress={() => setSelectedMember(selectedMember === 'Maya (You)' ? null : 'Maya (You)')}
                                    >
                                        <Text style={[styles.chipText, selectedMember === 'Maya (You)' && styles.chipTextActive]}>Maya (You)</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={[styles.chip, selectedMember === 'Diya (Mother)' && styles.chipActive]}
                                        onPress={() => setSelectedMember(selectedMember === 'Diya (Mother)' ? null : 'Diya (Mother)')}
                                    >
                                        <Text style={[styles.chipText, selectedMember === 'Diya (Mother)' && styles.chipTextActive]}>Diya (Mother)</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>

                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>Date Range</Text>
                                <View style={styles.dateInputsRow}>
                                    <TouchableOpacity
                                        style={styles.dateInputWrap}
                                        onPress={() => {
                                            setPickingDateType('from');
                                            setShowCalendar(true);
                                        }}
                                    >
                                        <Text style={styles.dateLabel}>From</Text>
                                        <View style={styles.dateInputInner}>
                                            <Text style={[styles.dateInputText, !fromDate && styles.placeholderText]}>
                                                {fromDate || 'Date'}
                                            </Text>
                                            <Calendar size={20} color={BLUE} />
                                        </View>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={styles.dateInputWrap}
                                        onPress={() => {
                                            setPickingDateType('to');
                                            setShowCalendar(true);
                                        }}
                                    >
                                        <Text style={styles.dateLabel}>To</Text>
                                        <View style={styles.dateInputInner}>
                                            <Text style={[styles.dateInputText, !toDate && styles.placeholderText]}>
                                                {toDate || 'Date'}
                                            </Text>
                                            <Calendar size={20} color={BLUE} />
                                        </View>
                                    </TouchableOpacity>
                                </View>
                            </View>

                            <View style={styles.modalButtons}>
                                <TouchableOpacity
                                    style={styles.btnCancel}
                                    onPress={() => {
                                        setFromDate('');
                                        setToDate('');
                                        setShowFilterModal(false);
                                    }}
                                >
                                    <Text style={styles.btnCancelText}>Cancel</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={styles.btnApply}
                                    onPress={() => {
                                        setAppliedMember(selectedMember);
                                        setAppliedFromDate(fromDate);
                                        setAppliedToDate(toDate);
                                        setShowFilterModal(false);
                                    }}
                                >
                                    <Text style={styles.btnApplyText}>Apply Filter</Text>
                                </TouchableOpacity>
                            </View>
                        </Pressable>
                    </View>
                </Pressable>
            </Modal>

            {/* Custom Calendar Modal */}
            <Modal
                visible={showCalendar}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowCalendar(false)}
            >
                <Pressable
                    style={styles.modalOverlay}
                    onPress={() => setShowCalendar(false)}
                >
                    <View style={styles.calendarModalContent}>
                        <CustomCalendar
                            selectedDate={pickingDateType === 'from' ? fromDate : toDate}
                            onSelectDate={handleDateSelect}
                            onCancel={() => setShowCalendar(false)}
                        />
                    </View>
                </Pressable>
            </Modal>
        </SafeAreaView>
    );
}

/* ──────────────────────────── Custom Calendar ──────────────────────────── */
function CustomCalendar({ selectedDate, onSelectDate, onCancel }: { selectedDate?: string, onSelectDate: (d: string) => void, onCancel: () => void }) {
    const today = new Date();
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());
    const [currentYear, setCurrentYear] = useState(today.getFullYear());

    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const days = ["S", "M", "T", "W", "T", "F", "S"];

    const getDaysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (month: number, year: number) => new Date(year, month, 1).getDay();

    const totalDays = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);

    const prevMonth = () => {
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(currentYear - 1);
        } else {
            setCurrentMonth(currentMonth - 1);
        }
    };

    const nextMonth = () => {
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + 1);
        }
    };

    const renderDays = () => {
        const grid = [];
        // Empty cells for first day offset
        for (let i = 0; i < firstDay; i++) {
            grid.push(<View key={`empty-${i}`} style={cal.dayCell} />);
        }

        const isSelected = (day: number) => {
            if (!selectedDate) return false;
            const parts = selectedDate.split(' ');
            if (parts.length !== 3) return false;
            const selD = parseInt(parts[0]);
            const selM = parts[1];
            const selY = parseInt(parts[2]);
            return day === selD && months[currentMonth].startsWith(selM) && currentYear === selY;
        };

        // Actual days
        for (let d = 1; d <= totalDays; d++) {
            const selected = isSelected(d);
            grid.push(
                <TouchableOpacity
                    key={d}
                    style={[cal.dayCell, selected && cal.dayCellSelected]}
                    onPress={() => {
                        const formatted = `${d} ${months[currentMonth].substring(0, 3)} ${currentYear}`;
                        onSelectDate(formatted);
                    }}
                >
                    <Text style={[cal.dayText, selected && cal.dayTextSelected]}>{d}</Text>
                </TouchableOpacity>
            );
        }
        return grid;
    };

    return (
        <View style={cal.container}>
            <View style={cal.header}>
                <TouchableOpacity onPress={prevMonth} style={cal.navBtn}>
                    <ChevronLeft size={20} color={TEXT_DARK} />
                </TouchableOpacity>
                <Text style={cal.monthYear}>{months[currentMonth]} {currentYear}</Text>
                <TouchableOpacity onPress={nextMonth} style={cal.navBtn}>
                    <ChevronRight size={20} color={TEXT_DARK} />
                </TouchableOpacity>
            </View>
            <View style={cal.daysRow}>
                {days.map(d => <Text key={d} style={cal.dayLabel}>{d}</Text>)}
            </View>
            <View style={cal.grid}>
                {renderDays()}
            </View>
            <TouchableOpacity style={cal.cancelBtn} onPress={onCancel}>
                <Text style={cal.cancelBtnText}>Close</Text>
            </TouchableOpacity>
        </View>
    );
}

const cal = StyleSheet.create({
    container: {
        backgroundColor: WHITE,
        borderRadius: 20,
        padding: 20,
        width: 300,
        alignSelf: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 10,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    monthYear: {
        fontSize: 16,
        fontWeight: '700',
        color: TEXT_DARK,
    },
    navBtn: {
        padding: 5,
    },
    daysRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 10,
    },
    dayLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: TEXT_MUTED,
        width: 35,
        textAlign: 'center',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    dayCell: {
        width: 35,
        height: 35,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 2,
    },
    dayText: {
        fontSize: 14,
        color: TEXT_DARK,
    },
    dayCellSelected: {
        backgroundColor: BLUE,
        borderRadius: 17.5,
    },
    dayTextSelected: {
        color: WHITE,
        fontWeight: '700',
    },
    cancelBtn: {
        marginTop: 20,
        alignItems: 'center',
        paddingVertical: 10,
    },
    cancelBtnText: {
        color: BLUE,
        fontWeight: '700',
        fontSize: 16,
    },
});

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: BG_COLOR,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: WHITE,
    },
    headerBtn: {
        padding: 5,
    },
    headerTitle: {
        flex: 1,
        fontSize: 20,
        fontWeight: '700',
        color: TEXT_DARK,
        marginLeft: 15,
    },
    headerActions: {
        flexDirection: 'row',
        gap: 15,
    },
    tabsContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: WHITE,
        gap: 10,
    },
    tab: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 10,
        backgroundColor: WHITE,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    tabActive: {
        backgroundColor: WHITE,
        borderColor: BLUE,
        borderWidth: 1.5,
    },
    tabText: {
        fontSize: 14,
        color: TEXT_MUTED,
        fontWeight: '500',
    },
    tabTextActive: {
        color: BLUE,
        fontWeight: '700',
    },
    listContent: {
        padding: 20,
        paddingBottom: 40,
    },
    card: {
        backgroundColor: WHITE,
        borderRadius: 25,
        marginBottom: 20,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    recordImage: {
        width: '100%',
        height: 200,
        resizeMode: 'cover',
    },
    cardContent: {
        padding: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    label: {
        fontSize: 14,
        color: TEXT_MUTED,
    },
    patientName: {
        fontSize: 18,
        fontWeight: '700',
        color: TEXT_DARK,
        marginTop: 4,
    },
    dateText: {
        fontSize: 16,
        fontWeight: '600',
        color: TEXT_DARK,
        marginTop: 4,
    },
    iconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#F0F7FF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyContainer: {
        flex: 1,
        marginTop: 100,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 40,
    },
    emptyText: {
        fontSize: 18,
        color: TEXT_MUTED,
        textAlign: 'center',
        lineHeight: 28,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center', // Changed to center for calendar
    },
    calendarModalContent: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    filterSheet: {
        backgroundColor: WHITE,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        paddingBottom: 40,
        position: 'absolute',
        bottom: 0,
        width: '100%',
    },
    filterContent: {
        padding: 24,
    },
    sheetHeader: {
        alignItems: 'center',
        marginBottom: 20,
    },
    sheetTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: TEXT_DARK,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: TEXT_DARK,
        marginBottom: 16,
    },
    chipsRow: {
        flexDirection: 'row',
        gap: 12,
    },
    chip: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        backgroundColor: WHITE,
    },
    chipActive: {
        borderColor: BLUE,
        backgroundColor: '#F0F7FF',
    },
    chipText: {
        fontSize: 15,
        color: TEXT_DARK,
        fontWeight: '500',
    },
    chipTextActive: {
        color: BLUE,
        fontWeight: '600',
    },
    dateInputsRow: {
        flexDirection: 'row',
        gap: 20,
    },
    dateInputWrap: {
        flex: 1,
    },
    dateLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: TEXT_DARK,
        marginBottom: 8,
    },
    dateInputInner: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F2F2F2',
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 50,
    },
    dateInputText: {
        flex: 1,
        fontSize: 16,
        color: TEXT_DARK,
    },
    placeholderText: {
        color: '#AAA',
    },
    modalButtons: {
        flexDirection: 'row',
        gap: 15,
        marginTop: 10,
    },
    btnCancel: {
        flex: 1,
        height: 56,
        borderRadius: 20,
        backgroundColor: '#F2F2F2',
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnCancelText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#888',
    },
    btnApply: {
        flex: 1,
        height: 56,
        borderRadius: 20,
        backgroundColor: BLUE,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnApplyText: {
        fontSize: 18,
        fontWeight: '700',
        color: WHITE,
    },
});
