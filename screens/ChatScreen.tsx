import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    TextInput,
    SafeAreaView,
    StatusBar,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { ArrowLeft, Send, Bot } from 'lucide-react-native';

const BLUE = '#007AFF';
const YELLOW = '#FFF9C4';
const WHITE = '#FFFFFF';
const BG_COLOR = '#F5F7FA';
const TEXT_DARK = '#333333';
const TEXT_MUTED = '#888888';

interface Message {
    id: string;
    text: string;
    sender: 'bot' | 'user';
    timestamp: string;
}

export default function ChatScreen({ onBack }: { onBack: () => void }) {
    const [inputText, setInputText] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            sender: 'bot',
            text: "Hello! I'm MediBot, your AI health assistant. I can help interpret medical terms, explain lab results, or provide general wellness tips. How can I help you today?",
            timestamp: '7:26',
        },
        {
            id: '2',
            sender: 'user',
            text: "Hi...",
            timestamp: '7:27',
        },
        {
            id: '3',
            sender: 'bot',
            text: "Hello! I'm MediBot, your medical AI assistant. I have access to your uploaded medical records, including your blood test results and prescriptions from February 3, 2026.\n\nHow can I help you today? Whether you have questions about your recent lab results, your medications like Ultrafon-plus or Pregul, or general health concerns, I'm here to assist.",
            timestamp: '7:28',
        }
    ]);

    const flatListRef = useRef<FlatList>(null);

    const handleSend = () => {
        if (!inputText.trim()) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            text: inputText,
            sender: 'user',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        setMessages(prev => [...prev, newMessage]);
        setInputText('');

        // Mock bot response
        setTimeout(() => {
            const botResponse: Message = {
                id: (Date.now() + 1).toString(),
                text: "I understand. Let me look into that for you. Is there anything specific from your records you'd like to discuss?",
                sender: 'bot',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };
            setMessages(prev => [...prev, botResponse]);
        }, 1000);
    };

    const renderMessage = ({ item }: { item: Message }) => {
        const isBot = item.sender === 'bot';
        return (
            <View style={[styles.messageRow, isBot ? styles.botRow : styles.userRow]}>
                {isBot && (
                    <View style={styles.botAvatar}>
                        <Bot size={20} color={WHITE} />
                    </View>
                )}
                <View style={[styles.bubble, isBot ? styles.botBubble : styles.userBubble]}>
                    <Text style={[styles.messageText, isBot ? styles.botText : styles.userText]}>
                        {item.text}
                    </Text>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.root}>
            <StatusBar barStyle="light-content" backgroundColor={BLUE} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={onBack} style={styles.headerBtn}>
                    <ArrowLeft size={24} color={WHITE} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>MediBot AI Assistant</Text>
                <View style={{ width: 44 }} />
            </View>

            {/* Warning Bar */}
            <View style={styles.warningBar}>
                <Text style={styles.warningText}>
                    MediBot is an AI. Medical advice should be verified by a doctor.
                </Text>
            </View>

            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <FlatList
                    ref={flatListRef}
                    data={messages}
                    renderItem={renderMessage}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.chatList}
                    onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
                />

                {/* Input Area */}
                <View style={styles.inputArea}>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="Ask a health question..."
                            placeholderTextColor={TEXT_MUTED}
                            value={inputText}
                            onChangeText={setInputText}
                        />
                    </View>
                    <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
                        <Send size={24} color={WHITE} />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: BG_COLOR,
    },
    header: {
        height: 56,
        backgroundColor: BLUE,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
    },
    headerBtn: {
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: WHITE,
        textAlign: 'center',
    },
    warningBar: {
        backgroundColor: YELLOW,
        paddingVertical: 8,
        paddingHorizontal: 20,
        alignItems: 'center',
    },
    warningText: {
        color: '#F9A825',
        fontSize: 12,
        fontWeight: '700',
        fontStyle: 'italic',
        textAlign: 'center',
        lineHeight: 18,
    },
    chatList: {
        padding: 12,
        paddingBottom: 20,
    },
    messageRow: {
        flexDirection: 'row',
        marginBottom: 12,
        maxWidth: '85%',
    },
    botRow: {
        alignSelf: 'flex-start',
    },
    userRow: {
        alignSelf: 'flex-end',
    },
    botAvatar: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: BLUE,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
        marginTop: -5,
    },
    bubble: {
        borderRadius: 18,
        paddingHorizontal: 14,
        paddingVertical: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    botBubble: {
        backgroundColor: WHITE,
        borderTopLeftRadius: 0,
    },
    userBubble: {
        backgroundColor: BLUE,
        borderBottomRightRadius: 0,
    },
    messageText: {
        fontSize: 14,
        lineHeight: 20,
    },
    botText: {
        color: TEXT_DARK,
    },
    userText: {
        color: WHITE,
    },
    inputArea: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingVertical: 10,
        backgroundColor: WHITE,
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
    },
    inputContainer: {
        flex: 1,
        backgroundColor: '#F0F0F0',
        borderRadius: 15,
        paddingHorizontal: 15,
        marginRight: 10,
        height: 50,
        justifyContent: 'center',
    },
    input: {
        fontSize: 16,
        color: TEXT_DARK,
    },
    sendBtn: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: BLUE,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: BLUE,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 5,
    },
});
