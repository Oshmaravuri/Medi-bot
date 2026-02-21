import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    Dimensions,
    Image,
    Modal,
    Pressable,
    TextInput,
    Alert,
} from 'react-native';
import {
    launchCamera,
    launchImageLibrary,
    ImagePickerResponse,
} from 'react-native-image-picker';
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
    Image as ImageIcon,
    Pencil,
} from 'lucide-react-native';

const { width: SCREEN_W } = Dimensions.get('window');

const BLUE = '#007AFF';
const WHITE = '#FFFFFF';
const BG_COLOR = '#F8F9FA';
const TEXT_DARK = '#000000';
const TEXT_MUTED = '#888888';

export default function ProfileScreen({
    userName = 'Maya',
    emergencyName = '',
    emergencyRelationship = '',
    emergencyEmail = '',
    onBack,
    onNavigateToHome,
    onNavigateToStreak,
    onNavigateToNotifications,
    onNavigateToPersonalInfo,
    onSaveEmergency,
    onLogout,
    onDeleteAccount,
    onNavigateToRecords,
}: {
    userName?: string;
    emergencyName?: string;
    emergencyRelationship?: string;
    emergencyEmail?: string;
    onBack: () => void;
    onNavigateToHome: () => void;
    onNavigateToStreak: () => void;
    onNavigateToNotifications: () => void;
    onNavigateToPersonalInfo: () => void;
    onSaveEmergency: (name: string, rel: string, email: string) => void;
    onLogout: () => void;
    onDeleteAccount: () => void;
    onNavigateToRecords: () => void;
}) {
    const [showPhotoOptions, setShowPhotoOptions] = useState(false);
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showAlarmModal, setShowAlarmModal] = useState(false);
    const [showRateModal, setShowRateModal] = useState(false);
    const [selectedAlarm, setSelectedAlarm] = useState<'default' | 'device'>('default');
    const [selectedAudioName, setSelectedAudioName] = useState<string | null>(null);
    const [userRating, setUserRating] = useState(0);
    const [profileImage, setProfileImage] = useState<string | null>(null);

    // Emergency Contact State
    const [showEmergencyModal, setShowEmergencyModal] = useState(false);
    const [contactName, setContactName] = useState(emergencyName);
    const [relationship, setRelationship] = useState(emergencyRelationship);
    const [contactEmail, setContactEmail] = useState(emergencyEmail);

    const handleCamera = async () => {
        const result: ImagePickerResponse = await launchCamera({
            mediaType: 'photo',
            quality: 0.8,
        });

        if (result.assets && result.assets.length > 0) {
            setProfileImage(result.assets[0].uri || null);
        }
        setShowPhotoOptions(false);
    };

    const handleGallery = async () => {
        const result: ImagePickerResponse = await launchImageLibrary({
            mediaType: 'photo',
            quality: 0.8,
        });

        if (result.assets && result.assets.length > 0) {
            setProfileImage(result.assets[0].uri || null);
        }
        setShowPhotoOptions(false);
    };

    const handleRemove = () => {
        setProfileImage(null);
        setShowPhotoOptions(false);
    };

    const handleChooseAudio = async () => {
        setSelectedAlarm('device');
        Alert.alert('Coming Soon', 'Audio file selection from device will be enabled in a future update once a compatible library is ready.');
    };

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
                            {profileImage ? (
                                <Image source={{ uri: profileImage }} style={styles.profileImg} />
                            ) : (
                                <User size={60} color={BLUE} />
                            )}
                        </View>
                        <TouchableOpacity
                            style={styles.cameraBtn}
                            onPress={() => setShowPhotoOptions(true)}
                        >
                            {profileImage ? (
                                <Pencil size={16} color={WHITE} />
                            ) : (
                                <Camera size={16} color={WHITE} />
                            )}
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.nameText}>{userName}</Text>
                    <Text style={styles.emailText}>{userName.toLowerCase()}@gmail.com</Text>
                </View>

                {/* Info Cards List */}
                <View style={styles.menuList}>
                    {menuItems.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.menuItem}
                            onPress={() => {
                                if (item.id === 'personal') {
                                    onNavigateToPersonalInfo();
                                } else if (item.id === 'emergency') {
                                    setShowEmergencyModal(true);
                                } else if (item.id === 'records') {
                                    onNavigateToRecords();
                                } else if (item.id === 'delete') {
                                    setShowDeleteModal(true);
                                } else if (item.id === 'alarm') {
                                    setShowAlarmModal(true);
                                } else if (item.id === 'rate') {
                                    setUserRating(0);
                                    setShowRateModal(true);
                                }
                            }}
                        >
                            <View style={styles.menuItemLeft}>
                                <View style={styles.menuIconWrap}>
                                    {item.icon}
                                </View>
                                <Text style={styles.menuItemText}>{item.title}</Text>
                            </View>
                            <ChevronRight size={20} color={BLUE} />
                        </TouchableOpacity>
                    ))}

                    <TouchableOpacity
                        style={[styles.menuItem, styles.logoutItem]}
                        onPress={() => setShowLogoutModal(true)}
                    >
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

            {/* Logout Confirmation Modal */}
            <Modal
                visible={showLogoutModal}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowLogoutModal(false)}
            >
                <View style={styles.centeredBackdrop}>
                    <View style={styles.logoutModalContent}>
                        <Text style={styles.logoutModalTitle}>Logout</Text>
                        <Text style={styles.logoutModalDesc}>Are you sure you want to logout?</Text>
                        <View style={styles.logoutModalButtons}>
                            <TouchableOpacity
                                style={styles.logoutModalBtnCancel}
                                onPress={() => setShowLogoutModal(false)}
                            >
                                <Text style={styles.logoutModalCancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.logoutModalBtnConfirm}
                                onPress={() => {
                                    setShowLogoutModal(false);
                                    onLogout();
                                }}
                            >
                                <Text style={styles.logoutModalConfirmText}>Logout</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Delete Account Confirmation Modal */}
            <Modal
                visible={showDeleteModal}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowDeleteModal(false)}
            >
                <View style={styles.centeredBackdrop}>
                    <View style={styles.logoutModalContent}>
                        <Text style={styles.logoutModalTitle}>Delete Account</Text>
                        <Text style={styles.logoutModalDesc}>
                            Are you absolutely sure? This will permanently delete your profile, medical history, and all uploaded scans. This action cannot be undone.
                        </Text>
                        <View style={styles.logoutModalButtons}>
                            <TouchableOpacity
                                style={styles.logoutModalBtnCancel}
                                onPress={() => setShowDeleteModal(false)}
                            >
                                <Text style={styles.logoutModalCancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.logoutModalBtnConfirm}
                                onPress={() => {
                                    setShowDeleteModal(false);
                                    onDeleteAccount();
                                }}
                            >
                                <Text style={styles.logoutModalConfirmText}>Delete my account</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Alarm Sound Modal */}
            <Modal
                visible={showAlarmModal}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowAlarmModal(false)}
            >
                <Pressable
                    style={styles.modalOverlay}
                    onPress={() => setShowAlarmModal(false)}
                >
                    <View style={styles.alarmSheet}>
                        <View style={styles.alarmSheetContent}>
                            <View style={styles.sheetHandle} />
                            <Text style={styles.alarmTitle}>Alarm Sound</Text>

                            <View style={styles.alarmOptions}>
                                <TouchableOpacity
                                    style={styles.alarmOption}
                                    onPress={() => setSelectedAlarm('default')}
                                >
                                    <View style={styles.radioOuter}>
                                        {selectedAlarm === 'default' && <View style={styles.radioInner} />}
                                    </View>
                                    <Text style={styles.alarmOptionText}>Default Music</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={styles.alarmOption}
                                    onPress={handleChooseAudio}
                                >
                                    <View style={styles.radioOuter}>
                                        {selectedAlarm === 'device' && <View style={styles.radioInner} />}
                                    </View>
                                    <View>
                                        <Text style={styles.alarmOptionText}>Choose from device</Text>
                                        {selectedAudioName && (
                                            <Text style={styles.selectedFileName} numberOfLines={1}>
                                                {selectedAudioName}
                                            </Text>
                                        )}
                                    </View>
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity
                                style={styles.saveAlarmBtn}
                                onPress={() => {
                                    setShowAlarmModal(false);
                                    Alert.alert('Success', 'Alarm sound updated successfully!');
                                }}
                            >
                                <Text style={styles.saveAlarmBtnText}>Save Changes</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Pressable>
            </Modal>

            {/* Rate App Modal */}
            <Modal
                visible={showRateModal}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowRateModal(false)}
            >
                <View style={styles.centeredBackdrop}>
                    <View style={styles.logoutModalContent}>
                        <Text style={styles.logoutModalTitle}>Rate Medibot</Text>
                        <Text style={styles.logoutModalDesc}>How was your experience?</Text>

                        <View style={styles.starsContainer}>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <TouchableOpacity
                                    key={star}
                                    onPress={() => setUserRating(star)}
                                    style={styles.starBtn}
                                >
                                    <Star
                                        size={32}
                                        color={star <= userRating ? "#FFD700" : "#BDC3C7"}
                                        fill={star <= userRating ? "#FFD700" : "transparent"}
                                    />
                                </TouchableOpacity>
                            ))}
                        </View>

                        <View style={styles.logoutModalButtons}>
                            <TouchableOpacity
                                style={styles.logoutModalBtnCancel}
                                onPress={() => setShowRateModal(false)}
                            >
                                <Text style={styles.logoutModalCancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.logoutModalBtnConfirm}
                                onPress={() => {
                                    if (userRating === 0) {
                                        Alert.alert('Selection Required', 'Please select a rating before submitting.');
                                        return;
                                    }
                                    setShowRateModal(false);
                                    Alert.alert('Success', 'Thank you for your rating!');
                                    setUserRating(0);
                                }}
                            >
                                <Text style={styles.logoutModalConfirmText}>Submit</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Photo Options Bottom Sheet */}
            <Modal
                visible={showPhotoOptions}
                transparent
                animationType="fade"
                onRequestClose={() => setShowPhotoOptions(false)}
            >
                <Pressable
                    style={styles.modalOverlay}
                    onPress={() => setShowPhotoOptions(false)}
                >
                    <View style={styles.sheetContainer}>
                        <View style={styles.sheetContent}>
                            <View style={styles.sheetHandle} />
                            <Text style={styles.sheetTitle}>Profile Photo</Text>

                            <View style={styles.optionsRow}>
                                <TouchableOpacity style={styles.optionItem} onPress={handleCamera}>
                                    <View style={styles.optionIconContainer}>
                                        <Camera size={24} color={BLUE} />
                                    </View>
                                    <Text style={styles.optionLabel}>Camera</Text>
                                </TouchableOpacity>

                                <TouchableOpacity style={styles.optionItem} onPress={handleGallery}>
                                    <View style={styles.optionIconContainer}>
                                        <ImageIcon size={24} color={BLUE} />
                                    </View>
                                    <Text style={styles.optionLabel}>Gallery</Text>
                                </TouchableOpacity>

                                <TouchableOpacity style={styles.optionItem} onPress={handleRemove}>
                                    <View style={styles.optionIconContainer}>
                                        <Trash2 size={24} color={BLUE} />
                                    </View>
                                    <Text style={styles.optionLabel}>Remove</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Pressable>
            </Modal>

            {/* Emergency Contact Modal */}
            <Modal
                visible={showEmergencyModal}
                transparent
                animationType="slide"
                onRequestClose={() => setShowEmergencyModal(false)}
            >
                <View style={styles.emergencyModalOverlay}>
                    <View style={styles.emergencySheet}>
                        <View style={styles.emergencySheetContent}>
                            <Text style={styles.emergencyTitle}>Emergency Contact</Text>

                            {/* Name Field */}
                            <View style={styles.emergencyInputContainer}>
                                <View style={styles.emergencyLabelWrapper}>
                                    <Text style={styles.emergencyLabel}>Contact Name</Text>
                                </View>
                                <View style={styles.emergencyInputWrapper}>
                                    <TextInput
                                        style={styles.emergencyInput}
                                        value={contactName}
                                        onChangeText={setContactName}
                                        placeholder="eg.:diya"
                                        placeholderTextColor="#AAA"
                                    />
                                </View>
                            </View>

                            {/* Relationship Field */}
                            <View style={styles.emergencyInputContainer}>
                                <View style={styles.emergencyLabelWrapper}>
                                    <Text style={styles.emergencyLabel}>Relationship</Text>
                                </View>
                                <View style={styles.emergencyInputWrapper}>
                                    <TextInput
                                        style={styles.emergencyInput}
                                        value={relationship}
                                        onChangeText={setRelationship}
                                        placeholder="eg: mother"
                                        placeholderTextColor="#AAA"
                                    />
                                </View>
                            </View>

                            {/* Email Field */}
                            <View style={styles.emergencyInputContainer}>
                                <View style={styles.emergencyLabelWrapper}>
                                    <Text style={styles.emergencyLabel}>Email Address</Text>
                                </View>
                                <View style={styles.emergencyInputWrapper}>
                                    <TextInput
                                        style={styles.emergencyInput}
                                        value={contactEmail}
                                        onChangeText={setContactEmail}
                                        keyboardType="email-address"
                                        placeholder="eg: diya@gmail.com"
                                        placeholderTextColor="#AAA"
                                    />
                                </View>
                            </View>

                            <TouchableOpacity
                                style={styles.saveContactBtn}
                                onPress={() => {
                                    onSaveEmergency(contactName, relationship, contactEmail);
                                    setShowEmergencyModal(false);
                                }}
                            >
                                <Text style={styles.saveContactBtnText}>Save Contact</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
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
        overflow: 'hidden',
    },
    profileImg: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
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
        color: '#FF3B30', // Red for logout
    },
    // Logout Modal Styles
    logoutModalContent: {
        width: '90%',
        backgroundColor: WHITE,
        borderRadius: 25,
        padding: 20,
        alignItems: 'center',
    },
    logoutModalTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: TEXT_DARK,
        marginBottom: 10,
    },
    logoutModalDesc: {
        fontSize: 16,
        color: '#888',
        textAlign: 'center',
        marginBottom: 20,
    },
    starsContainer: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 30,
    },
    starBtn: {
        padding: 5,
    },
    logoutModalButtons: {
        flexDirection: 'row',
        width: '100%',
        gap: 15,
    },
    logoutModalBtnCancel: {
        flex: 1,
        minHeight: 50,
        paddingVertical: 12,
        backgroundColor: '#F2F2F2',
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoutModalBtnConfirm: {
        flex: 1,
        minHeight: 50,
        paddingVertical: 12,
        backgroundColor: BLUE,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoutModalCancelText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#888',
        textAlign: 'center',
    },
    logoutModalConfirmText: {
        fontSize: 14,
        fontWeight: '600',
        color: WHITE,
        textAlign: 'center',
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
    centeredBackdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    sheetContainer: {
        backgroundColor: WHITE,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        paddingBottom: 40,
    },
    sheetContent: {
        paddingTop: 12,
        paddingHorizontal: 20,
    },
    sheetHandle: {
        width: 40,
        height: 5,
        backgroundColor: '#E0E0E0',
        borderRadius: 2.5,
        alignSelf: 'center',
        marginBottom: 20,
    },
    sheetTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: TEXT_DARK,
        textAlign: 'center',
        marginBottom: 30,
    },
    optionsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
    },
    optionItem: {
        alignItems: 'center',
        width: 90,
    },
    optionIconContainer: {
        width: 70,
        height: 70,
        borderRadius: 16,
        backgroundColor: WHITE,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#F0F0F0',
        marginBottom: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    optionLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: TEXT_DARK,
    },
    // Emergency Modal Styles
    emergencyModalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    emergencySheet: {
        backgroundColor: WHITE,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        paddingBottom: 40,
    },
    emergencySheetContent: {
        paddingTop: 30,
        paddingHorizontal: 25,
    },
    emergencyTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: TEXT_DARK,
        textAlign: 'center',
        marginBottom: 30,
    },
    emergencyInputContainer: {
        position: 'relative',
        marginBottom: 20,
    },
    emergencyLabelWrapper: {
        position: 'absolute',
        top: -10,
        left: 15,
        backgroundColor: WHITE,
        paddingHorizontal: 5,
        zIndex: 1,
    },
    emergencyLabel: {
        fontSize: 12,
        color: TEXT_MUTED,
    },
    emergencyInputWrapper: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        paddingHorizontal: 15,
        paddingVertical: 12,
    },
    emergencyInput: {
        fontSize: 16,
        color: TEXT_DARK,
        padding: 0,
    },
    saveContactBtn: {
        backgroundColor: BLUE,
        borderRadius: 15,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },
    saveContactBtnText: {
        color: WHITE,
        fontSize: 18,
        fontWeight: '600',
    },
    // Alarm Modal Styles
    alarmSheet: {
        backgroundColor: WHITE,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        paddingBottom: 40,
    },
    alarmSheetContent: {
        paddingTop: 12,
        paddingHorizontal: 25,
    },
    alarmTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: TEXT_DARK,
        textAlign: 'center',
        marginBottom: 35,
        marginTop: 10,
    },
    alarmOptions: {
        gap: 30,
        marginBottom: 40,
    },
    alarmOption: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    },
    radioOuter: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: BLUE,
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioInner: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: BLUE,
    },
    alarmOptionText: {
        fontSize: 18,
        fontWeight: '500',
        color: TEXT_DARK,
    },
    selectedFileName: {
        fontSize: 14,
        color: BLUE,
        marginTop: 4,
        maxWidth: 200,
    },
    saveAlarmBtn: {
        backgroundColor: BLUE,
        borderRadius: 15,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
    },
    saveAlarmBtnText: {
        color: WHITE,
        fontSize: 18,
        fontWeight: '600',
    },
});
