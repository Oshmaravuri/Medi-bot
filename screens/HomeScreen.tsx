import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Dimensions,
    Modal,
    TouchableWithoutFeedback,
    Alert,
} from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import {
    User,
    Flame,
    Bell,
    Clock,
    ShieldCheck,
    Droplet,
    Calculator,
    MessageSquare,
    Home,
    ClipboardList,
    TestTube2,
    Camera,
    Image as ImageIcon,
    Folder
} from 'lucide-react-native';

const { width: SCREEN_W } = Dimensions.get('window');

const BLUE = '#007AFF'; // Vibrant system blue
const LIGHT_BLUE = '#E3F2FD';
const WHITE = '#FFFFFF';
const BG_COLOR = '#F8F9FA';
const TEXT_DARK = '#000000';
const TEXT_MUTED = '#888888';

export default function HomeScreen({
    userName = 'Maya',
    onNavigateToBmi,
    onNavigateToNotifications,
    onNavigateToStreak,
    onNavigateToProfile,
    onNavigateToChat,
    onAddRecord,
}: {
    userName?: string;
    onNavigateToBmi?: () => void;
    onNavigateToNotifications?: () => void;
    onNavigateToStreak?: () => void;
    onNavigateToProfile?: () => void;
    onNavigateToChat?: () => void;
    onAddRecord?: (type: 'prescription' | 'blood_report', uri: string) => void;
}) {
    const [isUploadModalVisible, setUploadModalVisible] = useState(false);

    const handleCamera = async () => {
        setUploadModalVisible(false);
        const result = await launchCamera({
            mediaType: 'photo',
            quality: 1,
            saveToPhotos: true,
        });

        if (result.didCancel) return;
        if (result.errorCode) {
            Alert.alert('Error', result.errorMessage || 'Unknown error');
            return;
        }
        if (result.assets && result.assets.length > 0 && result.assets[0].uri) {
            console.log('Camera Photo:', result.assets[0].uri);
            onAddRecord?.('prescription', result.assets[0].uri);
            Alert.alert('Success', 'Prescription uploaded successfully!');
        }
    };

    const handleGallery = async () => {
        setUploadModalVisible(false);
        const result = await launchImageLibrary({
            mediaType: 'photo',
            quality: 1,
            selectionLimit: 1,
        });

        if (result.didCancel) return;
        if (result.errorCode) {
            Alert.alert('Error', result.errorMessage || 'Unknown error');
            return;
        }
        if (result.assets && result.assets.length > 0 && result.assets[0].uri) {
            console.log('Gallery Photo:', result.assets[0].uri);
            onAddRecord?.('prescription', result.assets[0].uri);
            Alert.alert('Success', 'Prescription uploaded successfully!');
        }
    };

    const handleFiles = async () => {
        setUploadModalVisible(false);
        const result = await launchImageLibrary({
            mediaType: 'mixed',
            quality: 1,
            selectionLimit: 1,
        });

        if (result.didCancel) return;
        if (result.errorCode) {
            Alert.alert('Error', result.errorMessage || 'Unknown error');
            return;
        }
        if (result.assets && result.assets.length > 0 && result.assets[0].uri) {
            console.log('Selected File:', result.assets[0].uri);
            onAddRecord?.('prescription', result.assets[0].uri);
            Alert.alert('Success', 'Prescription uploaded successfully!');
        }
    };

    return (
        <View style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor={BLUE} />

            <ScrollView
                style={styles.container}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header Section */}
                <View style={styles.header}>
                    <View style={styles.headerBgCircles}>
                        <View style={styles.circle1} />
                        <View style={styles.circle2} />
                    </View>

                    <View style={styles.headerContent}>
                        <View style={styles.profileRow}>
                            <View style={styles.avatarWrap}>
                                <User size={28} color={BLUE} />
                            </View>
                            <Text style={styles.greeting}>Hi {userName}</Text>
                        </View>

                        <View style={styles.headerActions}>
                            <TouchableOpacity style={styles.headerIconBtn} onPress={onNavigateToStreak}>
                                <Flame size={20} color="#FF9500" fill="#FF9500" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.iconCircle} onPress={onNavigateToNotifications}>
                                <Bell size={24} color={BLUE} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* Scan Prescription Card */}
                <View style={styles.scanCard}>
                    <View style={styles.scanCardText}>
                        <Text style={styles.scanCardTitle}>Scan your first Prescription</Text>
                        <Text style={styles.scanCardSub}>AI will read and organize your medicines</Text>
                        <TouchableOpacity style={styles.scanBtn} onPress={() => setUploadModalVisible(true)}>
                            <Text style={styles.scanBtnText}>Scan Prescription</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.scanCardIllustration}>
                        {/* Decorative Pills */}
                        <View style={[styles.pill, styles.pill1]} />
                        <View style={[styles.pill, styles.pill2]} />
                        <View style={[styles.pill, styles.pill3]} />
                    </View>
                </View>

                {/* Quick Actions Grid */}
                <View style={styles.grid}>
                    {/* Set Medication Reminders - Blue Card */}
                    <TouchableOpacity style={[styles.gridCard, styles.cardBlue]}>
                        <View style={styles.cardHeader}>
                            <Clock size={32} color={WHITE} />
                        </View>
                        <Text style={styles.cardTitleWhite}>Set Medication Reminders</Text>
                        <View style={styles.cardArrowWrapWhite}>
                            <Text style={styles.cardArrow}>↗</Text>
                        </View>
                    </TouchableOpacity>

                    {/* Prescription Safety Check */}
                    <TouchableOpacity style={styles.gridCard}>
                        <View style={styles.cardHeader}>
                            <View style={styles.iconCircle}>
                                <ShieldCheck size={24} color={BLUE} />
                            </View>
                        </View>
                        <Text style={styles.cardTitle}>Prescription Safety Check</Text>
                        <View style={styles.cardArrowWrap}>
                            <Text style={styles.cardArrowBlue}>↗</Text>
                        </View>
                    </TouchableOpacity>

                    {/* Blood Test Analysis */}
                    <TouchableOpacity style={styles.gridCard} onPress={() => setUploadModalVisible(true)}>
                        <View style={styles.cardHeader}>
                            <View style={styles.iconCircle}>
                                <Droplet size={24} color={BLUE} />
                            </View>
                        </View>
                        <Text style={styles.cardTitle}>Blood Test Analysis</Text>
                        <View style={styles.cardArrowWrap}>
                            <Text style={styles.cardArrowBlue}>↗</Text>
                        </View>
                    </TouchableOpacity>

                    {/* BMI Calculator */}
                    <TouchableOpacity style={styles.gridCard} onPress={onNavigateToBmi}>
                        <View style={styles.cardHeader}>
                            <View style={styles.iconCircle}>
                                <Calculator size={24} color={BLUE} />
                            </View>
                        </View>
                        <Text style={styles.cardTitle}>BMI Calculator</Text>
                        <View style={styles.cardArrowWrap}>
                            <Text style={styles.cardArrowBlue}>↗</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Extra Spacing for Bottom Nav */}
                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Chat Floating Button */}
            <TouchableOpacity
                style={styles.chatFab}
                onPress={onNavigateToChat}
            >
                <MessageSquare size={24} color={WHITE} />
            </TouchableOpacity>

            {/* Bottom Navigation */}
            <View style={styles.bottomNavContainer}>
                <View style={styles.bottomNav}>
                    <TouchableOpacity style={styles.navItem}>
                        <Home size={24} color={BLUE} />
                        <Text style={styles.navTextActive}>Home</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.navItem}>
                        <ClipboardList size={24} color="#BDC3C7" />
                        <Text style={styles.navText}>Tracker</Text>
                    </TouchableOpacity>

                    {/* Centered Camera Button */}
                    <View style={styles.navCenterSpace} />

                    <TouchableOpacity style={styles.navItem}>
                        <TestTube2 size={24} color="#BDC3C7" />
                        <Text style={styles.navText}>Blood</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.navItem} onPress={onNavigateToProfile}>
                        <User size={24} color="#BDC3C7" />
                        <Text style={styles.navText}>Profile</Text>
                    </TouchableOpacity>
                </View>

                {/* Center FAB - Camera */}
                <TouchableOpacity style={styles.centerFab} onPress={() => setUploadModalVisible(true)}>
                    <View style={styles.centerFabInner}>
                        <Camera size={32} color={WHITE} />
                    </View>
                </TouchableOpacity>
            </View>

            {/* Upload Options Modal */}
            <Modal
                visible={isUploadModalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setUploadModalVisible(false)}
            >
                <TouchableWithoutFeedback onPress={() => setUploadModalVisible(false)}>
                    <View style={modalStyles.backdrop}>
                        <TouchableWithoutFeedback>
                            <View style={modalStyles.content}>
                                <Text style={modalStyles.title}>How would you like to add your prescription?</Text>

                                <View style={modalStyles.optionsRow}>
                                    <TouchableOpacity style={modalStyles.optionCard} onPress={handleCamera}>
                                        <View style={modalStyles.iconCircle}>
                                            <Camera size={30} color={BLUE} />
                                        </View>
                                        <Text style={modalStyles.optionText}>Camera</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity style={modalStyles.optionCard} onPress={handleGallery}>
                                        <View style={modalStyles.iconCircle}>
                                            <ImageIcon size={30} color={BLUE} />
                                        </View>
                                        <Text style={modalStyles.optionText}>Gallery</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity style={modalStyles.optionCard} onPress={handleFiles}>
                                        <View style={modalStyles.iconCircle}>
                                            <Folder size={30} color={BLUE} />
                                        </View>
                                        <Text style={modalStyles.optionText}>Files</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </TouchableWithoutFeedback>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: BG_COLOR,
    },
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 20,
    },
    header: {
        height: 150,
        backgroundColor: BLUE,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        paddingTop: 45,
        paddingHorizontal: 20,
        overflow: 'hidden',
    },
    headerBgCircles: {
        ...StyleSheet.absoluteFillObject,
    },
    circle1: {
        position: 'absolute',
        top: -50,
        left: -50,
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    circle2: {
        position: 'absolute',
        bottom: -20,
        right: -30,
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    profileRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarWrap: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: WHITE,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    greeting: {
        fontSize: 24,
        fontWeight: '700',
        color: WHITE,
    },
    headerActions: {
        flexDirection: 'row',
        gap: 12,
    },
    headerIconBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: WHITE,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    scanCard: {
        marginTop: -25,
        marginHorizontal: 20,
        backgroundColor: WHITE,
        borderRadius: 20,
        padding: 15,
        flexDirection: 'row',
        borderWidth: 1,
        borderColor: '#E3F2FD',
        shadowColor: BLUE,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 15,
        elevation: 8,
    },
    scanCardText: {
        flex: 1.2,
    },
    scanCardTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: TEXT_DARK,
        marginBottom: 6,
    },
    scanCardSub: {
        fontSize: 13,
        color: TEXT_MUTED,
        lineHeight: 18,
        marginBottom: 15,
    },
    scanBtn: {
        backgroundColor: BLUE,
        paddingVertical: 10,
        paddingHorizontal: 18,
        borderRadius: 12,
        alignSelf: 'flex-start',
    },
    scanBtnText: {
        color: WHITE,
        fontWeight: '700',
        fontSize: 13,
    },
    scanCardIllustration: {
        flex: 0.8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    pill: {
        width: 60,
        height: 25,
        borderRadius: 12,
        position: 'absolute',
    },
    pill1: {
        backgroundColor: '#448AFF',
        transform: [{ rotate: '-45deg' }],
        top: 10,
        right: 0,
    },
    pill2: {
        backgroundColor: '#E3F2FD',
        transform: [{ rotate: '30deg' }],
        bottom: 20,
        left: 0,
    },
    pill3: {
        backgroundColor: BLUE,
        width: 40,
        height: 18,
        transform: [{ rotate: '15deg' }],
        top: 40,
        left: 20,
    },
    grid: {
        padding: 20,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 15,
    },
    gridCard: {
        width: (SCREEN_W - 55) / 2,
        backgroundColor: WHITE,
        borderRadius: 20,
        padding: 14,
        minHeight: 140,
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 4,
    },
    cardBlue: {
        backgroundColor: BLUE,
    },
    cardHeader: {
        flexDirection: 'row',
        marginBottom: 10,
    },
    iconCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: LIGHT_BLUE,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: TEXT_DARK,
        lineHeight: 20,
    },
    cardTitleWhite: {
        fontSize: 15,
        fontWeight: '700',
        color: WHITE,
        lineHeight: 20,
    },
    cardArrowWrap: {
        alignSelf: 'flex-end',
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: '#F0F4F8',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardArrowWrapWhite: {
        alignSelf: 'flex-end',
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardArrow: {
        fontSize: 16,
        color: WHITE,
        fontWeight: 'bold',
    },
    cardArrowBlue: {
        fontSize: 16,
        color: BLUE,
        fontWeight: 'bold',
    },
    chatFab: {
        position: 'absolute',
        bottom: 90,
        right: 20,
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: BLUE,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: BLUE,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 8,
    },
    bottomNavContainer: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        backgroundColor: 'transparent',
    },
    bottomNav: {
        flexDirection: 'row',
        height: 80,
        backgroundColor: WHITE,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 10,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -10 },
        shadowOpacity: 0.05,
        shadowRadius: 20,
        elevation: 20,
    },
    navItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    navCenterSpace: {
        width: 80,
    },
    navText: {
        fontSize: 11,
        color: '#BDC3C7',
        marginTop: 4,
    },
    navTextActive: {
        fontSize: 11,
        color: BLUE,
        fontWeight: '700',
        marginTop: 4,
    },
    centerFab: {
        position: 'absolute',
        top: -30,
        alignSelf: 'center',
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: BG_COLOR,
        padding: 5,
    },
    centerFabInner: {
        flex: 1,
        borderRadius: 35,
        backgroundColor: BLUE,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: BLUE,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 10,
    },
});

const modalStyles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    content: {
        backgroundColor: WHITE,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        paddingTop: 30,
        paddingHorizontal: 20,
        paddingBottom: 50,
        alignItems: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: TEXT_DARK,
        textAlign: 'center',
        marginBottom: 30,
        lineHeight: 28,
        paddingHorizontal: 20,
    },
    optionsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        gap: 15,
    },
    optionCard: {
        flex: 1,
        backgroundColor: WHITE,
        borderRadius: 15,
        padding: 15,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#eee',
        // Minimal shadow for cleaner look
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    iconCircle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#F5F9FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    optionText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#555',
    }
});
