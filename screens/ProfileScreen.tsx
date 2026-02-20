import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Dimensions,
    Image,
} from 'react-native';
import {
    ChevronRight,
    User,
    Phone,
    Folder,
    Bell,
    Star,
    RotateCcw,
    Trash2,
    Share2,
    LogOut,
    Camera,
    Flame,
    Home,
    ClipboardList,
    TestTube2,
} from 'lucide-react-native';

const { width: SCREEN_W } = Dimensions.get('window');

const BLUE = '#007AFF';
const WHITE = '#FFFFFF';
const BG_COLOR = '#F8F9FA';
const TEXT_DARK = '#000000';
const TEXT_MUTED = '#888888';

export default function ProfileScreen({
    userName = 'Maya',
    onBack,
    onNavigateToHome,
    onNavigateToStreak,
    onNavigateToNotifications,
}: {
    userName?: string;
    onBack: () => void;
    onNavigateToHome: () => void;
    onNavigateToStreak: () => void;
    onNavigateToNotifications: () => void;
}) {
    const menuItems = [
        { id: 'personal', title: 'Personal Information', icon: <User size={22} color={BLUE} /> },
        { id: 'emergency', title: 'Emergency Contact', icon: <Phone size={22} color={BLUE} /> },
        { id: 'records', title: 'My Records', icon: <Folder size={22} color={BLUE} /> },
        { id: 'alarm', title: 'Alarm Sound', icon: <Bell size={22} color={BLUE} /> },
        { id: 'rate', title: 'Rate App', icon: <Star size={22} color={BLUE} /> },
        { id: 'reset', title: 'Reset All Reminders', icon: <RotateCcw size={22} color={BLUE} /> },
        { id: 'delete', title: 'Delete Account', icon: <Trash2 size={22} color={BLUE} /> },
        { id: 'share', title: 'Share Medibot', icon: <Share2 size={22} color={BLUE} /> },
    ];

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
                        <Text style={styles.headerTitle}>Profile</Text>
                        <View style={styles.headerActions}>
                            <TouchableOpacity style={styles.headerIconBtn} onPress={onNavigateToStreak}>
                                <Flame size={20} color="#FF9500" fill="#FF9500" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.headerIconBtn} onPress={onNavigateToNotifications}>
                                <Bell size={24} color={BLUE} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* Profile Photo Section */}
                <View style={styles.profilePhotoContainer}>
                    <View style={styles.avatarWrap}>
                        <View style={styles.avatarInner}>
                            <User size={60} color={BLUE} />
                        </View>
                        <TouchableOpacity style={styles.cameraBtn}>
                            <Camera size={16} color={WHITE} />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.nameText}>{userName}</Text>
                    <Text style={styles.emailText}>{userName.toLowerCase()}@gmail.com</Text>
                </View>

                {/* Info Cards List */}
                <View style={styles.menuList}>
                    {menuItems.map((item) => (
                        <TouchableOpacity key={item.id} style={styles.menuItem}>
                            <View style={styles.menuItemLeft}>
                                <View style={styles.menuIconWrap}>
                                    {item.icon}
                                </View>
                                <Text style={styles.menuItemText}>{item.title}</Text>
                            </View>
                            <ChevronRight size={20} color={BLUE} />
                        </TouchableOpacity>
                    ))}

                    <TouchableOpacity style={[styles.menuItem, styles.logoutItem]}>
                        <View style={styles.menuItemLeft}>
                            <Text style={styles.logoutText}>Logout</Text>
                        </View>
                        <LogOut size={22} color={BLUE} />
                    </TouchableOpacity>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Bottom Navigation */}
            <View style={styles.bottomNavContainer}>
                <View style={styles.bottomNav}>
                    <TouchableOpacity style={styles.navItem} onPress={onNavigateToHome}>
                        <Home size={24} color="#BDC3C7" />
                        <Text style={styles.navText}>Home</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.navItem}>
                        <ClipboardList size={24} color="#BDC3C7" />
                        <Text style={styles.navText}>Tracker</Text>
                    </TouchableOpacity>

                    <View style={styles.navCenterSpace} />

                    <TouchableOpacity style={styles.navItem}>
                        <TestTube2 size={24} color="#BDC3C7" />
                        <Text style={styles.navText}>Blood</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.navItem}>
                        <User size={24} color={BLUE} />
                        <Text style={styles.navTextActive}>Profile</Text>
                    </TouchableOpacity>
                </View>

                {/* Center FAB - Camera Placeholder (Match HomeScreen) */}
                <View style={styles.centerFab}>
                    <View style={styles.centerFabInner}>
                        <Camera size={32} color={WHITE} />
                    </View>
                </View>
            </View>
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
        height: 140,
        backgroundColor: BLUE,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        paddingTop: 50,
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
        width: 180,
        height: 180,
        borderRadius: 90,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    circle2: {
        position: 'absolute',
        bottom: -20,
        right: -30,
        width: 130,
        height: 130,
        borderRadius: 65,
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 28,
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
    profilePhotoContainer: {
        alignItems: 'center',
        marginTop: -50,
        marginBottom: 20,
    },
    avatarWrap: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: BG_COLOR,
        padding: 5,
        position: 'relative',
    },
    avatarInner: {
        flex: 1,
        borderRadius: 55,
        backgroundColor: WHITE,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    cameraBtn: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: BLUE,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: WHITE,
    },
    nameText: {
        fontSize: 22,
        fontWeight: '700',
        color: TEXT_DARK,
        marginTop: 10,
    },
    emailText: {
        fontSize: 14,
        color: TEXT_MUTED,
        marginTop: 4,
    },
    menuList: {
        paddingHorizontal: 20,
        gap: 12,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: WHITE,
        padding: 16,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
    },
    menuItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    },
    menuIconWrap: {
        width: 24,
        alignItems: 'center',
    },
    menuItemText: {
        fontSize: 16,
        fontWeight: '600',
        color: TEXT_DARK,
    },
    logoutItem: {
        marginTop: 10,
    },
    logoutText: {
        fontSize: 16,
        fontWeight: '600',
        color: TEXT_DARK,
    },
    bottomNavContainer: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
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
