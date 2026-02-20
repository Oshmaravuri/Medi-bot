import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    StatusBar,
} from 'react-native';
import { ArrowLeft, Pill, Droplets, BellOff } from 'lucide-react-native';

const BLUE = '#1A9AE8';
const WHITE = '#FFFFFF';
const BG = '#F2F2F2';
const TEXT_DARK = '#1A1A2E';
const TEXT_MUTED = '#888888';

interface Notification {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    time: string;
}

export default function NotificationScreen({ onBack }: { onBack: () => void }) {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    const clearAll = () => {
        setNotifications([]);
    };

    return (
        <View style={styles.root}>
            <StatusBar barStyle="dark-content" backgroundColor={BG} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={onBack}>
                    <ArrowLeft size={24} color={TEXT_DARK} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Notifications</Text>
                {notifications.length > 0 ? (
                    <TouchableOpacity style={styles.clearBtn} onPress={clearAll}>
                        <Text style={styles.clearBtnText}>Clear All</Text>
                    </TouchableOpacity>
                ) : (
                    <View style={{ width: 60 }} />
                )}
            </View>

            <ScrollView
                contentContainerStyle={[
                    styles.scrollContent,
                    notifications.length === 0 && styles.emptyScrollContent
                ]}
                showsVerticalScrollIndicator={false}
            >
                {notifications.length > 0 ? (
                    notifications.map((item) => (
                        <TouchableOpacity key={item.id} style={styles.card}>
                            <View style={styles.iconCircle}>
                                {item.icon}
                            </View>
                            <View style={styles.content}>
                                <View style={styles.titleRow}>
                                    <Text style={styles.title}>{item.title}</Text>
                                    <Text style={styles.time}>{item.time}</Text>
                                </View>
                                <Text style={styles.description}>{item.description}</Text>
                            </View>
                        </TouchableOpacity>
                    ))
                ) : (
                    <View style={styles.emptyContainer}>
                        <View style={styles.emptyIconCircle}>
                            <BellOff size={40} color={TEXT_MUTED} />
                        </View>
                        <Text style={styles.emptyTitle}>No notifications here</Text>
                        <Text style={styles.emptySubtitle}>We'll notify you when something important happens.</Text>
                    </View>
                )}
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
        flex: 1,
        textAlign: 'center',
    },
    clearBtn: {
        paddingHorizontal: 8,
    },
    clearBtnText: {
        fontSize: 14,
        fontWeight: '600',
        color: BLUE,
    },
    scrollContent: {
        padding: 16,
        flexGrow: 1,
    },
    emptyScrollContent: {
        justifyContent: 'center',
    },
    card: {
        backgroundColor: WHITE,
        borderRadius: 20,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    iconCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#F0F8FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    content: {
        flex: 1,
    },
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: TEXT_DARK,
    },
    time: {
        fontSize: 14,
        color: TEXT_MUTED,
    },
    description: {
        fontSize: 15,
        color: TEXT_MUTED,
    },
    emptyContainer: {
        alignItems: 'center',
        paddingHorizontal: 40,
        marginTop: -60, // Sight adjustment for centering in available space
    },
    emptyIconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#E8E8E8',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: TEXT_DARK,
        marginBottom: 8,
        textAlign: 'center',
    },
    emptySubtitle: {
        fontSize: 15,
        color: TEXT_MUTED,
        textAlign: 'center',
        lineHeight: 22,
    },
});
