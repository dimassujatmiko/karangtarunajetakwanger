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
  Platform
} from 'react-native';
import { Text, View } from '@/components/Themed';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { useColorScheme } from '@/components/useColorScheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

// Mock Chat Data
const MOCK_MESSAGES = [
  { id: '1', user: 'Admin', role: 'Ketua', text: 'Halo selamat malam rekan-rekan. Topik diskusi hari ini tentang persiapan tenda untuk Halal Bihalal.', time: '19:00', isMe: false },
  { id: '2', user: 'Budi Santoso', role: 'Warga', text: 'Malam pak. Saya bisa bantu koordinasi dengan vendor tenda RT 01.', time: '19:05', isMe: false },
  { id: '3', user: 'Ani Wijaya', role: 'Sekretaris', text: 'Sudah saya list ya pak budgetnya di Proposal RAB.', time: '19:10', isMe: false },
  { id: '4', user: 'Me', role: 'User', text: 'Saya siap bantu pasang spanduknya nanti!', time: '19:15', isMe: true },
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
      style={[styles.container as ViewStyle, { backgroundColor: colors.background }]} 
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
            <Text style={styles.headerSub as TextStyle}>24 Peserta Aktif • Online</Text>
          </View>
          <TouchableOpacity style={styles.headerBtn as ViewStyle}>
            <Ionicons name="ellipsis-vertical" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={[styles.scrollContent as ViewStyle, { paddingBottom: 20 }]}
        ref={ref => ref?.scrollToEnd()}
      >
        <Text style={styles.dateLabel as TextStyle}>Hari Ini</Text>
        
        {MOCK_MESSAGES.map((msg) => (
          <View key={msg.id} style={[styles.msgWrapper as ViewStyle, msg.isMe ? styles.myMsgWrapper : styles.otherMsgWrapper]}>
            {!msg.isMe && (
              <View style={styles.avatarMini as ViewStyle}>
                <Text style={styles.avatarText as TextStyle}>{msg.user.charAt(0)}</Text>
              </View>
            )}
            <View style={[styles.bubble as ViewStyle, msg.isMe ? [styles.myBubble, { backgroundColor: colors.hero }] : [styles.otherBubble, { backgroundColor: colors.card }]]}>
              {!msg.isMe && (
                <View style={styles.msgHeader as ViewStyle}>
                  <Text style={[styles.userName as TextStyle, { color: colors.hero }]}>{msg.user}</Text>
                  <Text style={styles.roleTag as TextStyle}>{msg.role}</Text>
                </View>
              )}
              <Text style={[styles.msgText as TextStyle, { color: msg.isMe ? '#fff' : colors.text }]}>{msg.text}</Text>
              <Text style={[styles.timeText as TextStyle, { color: msg.isMe ? 'rgba(255,255,255,0.7)' : '#94a3b8' }]}>{msg.time}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* ⌨️ INPUT BAR */}
      <View style={[styles.inputBar as ViewStyle, { paddingBottom: insets.bottom + 10, backgroundColor: colors.card }]}>
        <TouchableOpacity style={styles.attachBtn as ViewStyle}>
          <Ionicons name="add" size={24} color="#94a3b8" />
        </TouchableOpacity>
        <TextInput 
          placeholder="Tulis pesan..." 
          placeholderTextColor="#94a3b8"
          style={[styles.input as TextStyle, { color: colors.text }]}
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
    paddingBottom: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  navTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'transparent' },
  headerBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center' },
  headerInfo: { flex: 1, paddingHorizontal: 16, backgroundColor: 'transparent' },
  headerTitle: { color: '#fff', fontSize: 16, fontWeight: '900' },
  headerSub: { color: 'rgba(255,255,255,0.7)', fontSize: 11, fontWeight: '600', marginTop: 2 },
  scrollContent: { padding: 20 },
  dateLabel: { textAlign: 'center', fontSize: 11, color: '#94a3b8', fontWeight: '800', textTransform: 'uppercase', marginBottom: 20, letterSpacing: 1 },
  msgWrapper: { flexDirection: 'row', marginBottom: 16, maxWidth: '85%', backgroundColor: 'transparent' },
  myMsgWrapper: { alignSelf: 'flex-end', justifyContent: 'flex-end' },
  otherMsgWrapper: { alignSelf: 'flex-start', justifyContent: 'flex-start' },
  avatarMini: { width: 34, height: 34, borderRadius: 12, backgroundColor: '#f1f5f9', justifyContent: 'center', alignItems: 'center', marginRight: 10, marginTop: 4 },
  avatarText: { fontSize: 14, fontWeight: '800', color: '#64748b' },
  bubble: { padding: 12, borderRadius: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.02, shadowRadius: 8, elevation: 1 },
  myBubble: { borderBottomRightRadius: 4 },
  otherBubble: { borderBottomLeftRadius: 4 },
  msgHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6, backgroundColor: 'transparent' },
  userName: { fontSize: 12, fontWeight: '900', marginRight: 8 },
  roleTag: { fontSize: 9, fontWeight: '800', color: '#94a3b8', backgroundColor: 'rgba(0,0,0,0.05)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  msgText: { fontSize: 14, lineHeight: 20, fontWeight: '500' },
  timeText: { fontSize: 10, textAlign: 'right', marginTop: 4, fontWeight: '600' },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  attachBtn: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center' },
  input: { flex: 1, backgroundColor: '#f1f5f9', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8, maxHeight: 100, fontSize: 14, marginHorizontal: 8 },
  sendBtn: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
});
