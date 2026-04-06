import React, { useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ViewStyle,
  TextStyle,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Image,
  View, // Standard View
} from 'react-native';
import { Text, View as ThemedView } from '@/components/Themed';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { useColorScheme } from '@/components/useColorScheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const THEME_GREEN = '#064e4b';

// Mock Chat Data with Avatars
const MOCK_MESSAGES = [
  { 
    id: '1', 
    user: 'Dwi Prasetyo', 
    role: 'Ketua', 
    text: 'Halo selamat malam rekan-rekan. Topik diskusi hari ini tentang persiapan tenda untuk Halal Bihalal.', 
    time: '19:00', 
    isMe: false,
    avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=200'
  },
  { 
    id: '2', 
    user: 'Budi Santoso', 
    role: 'Warga', 
    text: 'Malam pak. Saya bisa bantu koordinasi dengan vendor tenda RT 01.', 
    time: '19:05', 
    isMe: false,
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200'
  },
  { 
    id: '3', 
    user: 'Siska Amalia', 
    role: 'Sekretaris', 
    text: 'Sudah saya list ya pak budgetnya di Proposal RAB. Silakan dicek di modul keuangan.', 
    time: '19:10', 
    isMe: false,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200'
  },
  { 
    id: '4', 
    user: 'Me', 
    role: 'User', 
    text: 'Saya siap bantu pasang spanduk dan bantu angkut logistiknya nanti!', 
    time: '19:15', 
    isMe: true,
    avatar: null // Will use initials
  },
];

export default function ChatRoomScreen() {
  const { id, title } = useLocalSearchParams();
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [message, setMessage] = useState('');

  return (
    <KeyboardAvoidingView 
      style={[styles.container as ViewStyle, { backgroundColor: '#f8fafc' }]} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* 🏙️ CHAT HEADER */}
      <LinearGradient
        colors={[colors.hero, colors.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.header as ViewStyle, { paddingTop: insets.top + 10 }]}
      >
        <View style={styles.navTop as ViewStyle}>
          <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn as ViewStyle}>
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </TouchableOpacity>
          <View style={styles.headerInfo as ViewStyle}>
            <Text style={styles.headerTitle as TextStyle} numberOfLines={1}>{title || 'Ruang Diskusi'}</Text>
            <Text style={styles.headerSub as TextStyle}>24 Peserta • 3 Online</Text>
          </View>
          <TouchableOpacity style={styles.headerBtn as ViewStyle}>
            <Ionicons name="call-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={[styles.scrollContent as ViewStyle, { paddingBottom: 40 }]}
        ref={ref => ref?.scrollToEnd()}
      >
        <Text style={styles.dateLabel as TextStyle}>Senin, 06 April 2026</Text>
        
        {MOCK_MESSAGES.map((msg) => (
          <View key={msg.id} style={[styles.msgWrapper as ViewStyle, msg.isMe ? styles.myMsgWrapper : styles.otherMsgWrapper]}>
            {!msg.isMe && (
              <View style={styles.avatarContainer as ViewStyle}>
                {msg.avatar ? (
                  <Image source={{ uri: msg.avatar }} style={styles.avatarImg as any} />
                ) : (
                  <View style={styles.avatarFallback as ViewStyle}>
                    <Text style={styles.avatarText as TextStyle}>{msg.user.charAt(0)}</Text>
                  </View>
                )}
              </View>
            )}
            
            <View style={[styles.bubble as ViewStyle, msg.isMe ? [styles.myBubble, { backgroundColor: colors.hero }] : [styles.otherBubble, { backgroundColor: '#fff' }]]}>
              {!msg.isMe && (
                <View style={styles.msgHeader as ViewStyle}>
                  <Text style={[styles.userName as TextStyle, { color: colors.hero }]}>{msg.user}</Text>
                  <Text style={styles.roleTag as TextStyle}>{msg.role}</Text>
                </View>
              )}
              <Text style={[styles.msgText as TextStyle, { color: msg.isMe ? '#fff' : '#1e293b' }]}>{msg.text}</Text>
              <View style={styles.msgFooter as ViewStyle}>
                <Text style={[styles.timeText as TextStyle, { color: msg.isMe ? 'rgba(255,255,255,0.7)' : '#94a3b8' }]}>{msg.time}</Text>
                {msg.isMe && <Ionicons name="checkmark-done" size={14} color="rgba(255,255,255,0.7)" style={{ marginLeft: 4 }} />}
              </View>
            </View>

            {msg.isMe && (
              <View style={[styles.avatarContainer as ViewStyle, { marginLeft: 10, marginRight: 0 }]}>
                <View style={[styles.avatarFallback as ViewStyle, { backgroundColor: '#e2e8f0' }]}>
                  <Text style={[styles.avatarText as TextStyle, { color: '#64748b' }]}>ME</Text>
                </View>
              </View>
            )}
          </View>
        ))}
      </ScrollView>

      {/* ⌨️ INPUT BAR */}
      <View style={[styles.inputBar as ViewStyle, { paddingBottom: insets.bottom + 15, backgroundColor: '#fff' }]}>
        <TouchableOpacity style={styles.attachBtn as ViewStyle}>
          <Ionicons name="add" size={24} color="#64748b" />
        </TouchableOpacity>
        <TextInput 
          placeholder="Tulis pesan warga..." 
          placeholderTextColor="#94a3b8"
          style={[styles.input as TextStyle, { color: '#1e293b' }]}
          value={message}
          onChangeText={setMessage}
          multiline
        />
        <TouchableOpacity style={[styles.sendBtn as ViewStyle, { backgroundColor: colors.hero }]}>
          <Ionicons name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 25,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
  },
  navTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'transparent' },
  headerBtn: { width: 44, height: 44, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center' },
  headerInfo: { flex: 1, paddingHorizontal: 16, backgroundColor: 'transparent' },
  headerTitle: { color: '#fff', fontSize: 17, fontWeight: '900' },
  headerSub: { color: 'rgba(255,255,255,0.7)', fontSize: 11, fontWeight: '600', marginTop: 2 },
  scrollContent: { padding: 16 },
  dateLabel: { textAlign: 'center', fontSize: 11, color: '#94a3b8', fontWeight: '800', textTransform: 'uppercase', marginBottom: 25, letterSpacing: 1.5 },
  msgWrapper: { flexDirection: 'row', marginBottom: 20, maxWidth: '88%', backgroundColor: 'transparent', alignItems: 'flex-end' },
  myMsgWrapper: { alignSelf: 'flex-end', justifyContent: 'flex-end' },
  otherMsgWrapper: { alignSelf: 'flex-start', justifyContent: 'flex-start' },
  avatarContainer: { width: 36, height: 36, borderRadius: 14, marginRight: 10, overflow: 'hidden' },
  avatarImg: { width: '100%', height: '100%' },
  avatarFallback: { width: '100%', height: '100%', backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#e2e8f0' },
  avatarText: { fontSize: 13, fontWeight: '900', color: THEME_GREEN },
  bubble: { 
    padding: 12, 
    borderRadius: 22, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.05, 
    shadowRadius: 5, 
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  myBubble: { borderBottomRightRadius: 4 },
  otherBubble: { borderBottomLeftRadius: 4 },
  msgHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6, backgroundColor: 'transparent' },
  userName: { fontSize: 12, fontWeight: '900', marginRight: 8 },
  roleTag: { fontSize: 9, fontWeight: '800', color: '#94a3b8', backgroundColor: '#f8fafc', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  msgText: { fontSize: 14, lineHeight: 21, fontWeight: '500' },
  msgFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', marginTop: 4, backgroundColor: 'transparent' },
  timeText: { fontSize: 10, fontWeight: '600' },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  attachBtn: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center' },
  input: { flex: 1, backgroundColor: '#f1f5f9', borderRadius: 22, paddingHorizontal: 16, paddingVertical: 10, maxHeight: 120, fontSize: 14, marginHorizontal: 8 },
  sendBtn: { width: 46, height: 46, borderRadius: 23, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
});
