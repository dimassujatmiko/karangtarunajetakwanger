import React, { useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Text, View } from '@/components/Themed';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { useRouter, Stack } from 'expo-router';
import { useColorScheme } from '@/components/useColorScheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

// Mock Data for Discussion Topics
const FORUM_TOPICS = [
  { id: '1', title: 'Persiapan Halal Bihalal 2026', lastMsg: 'Budi: Kita butuh tenda tambahan...', time: '10m', participants: 12, category: 'Kegiatan', unreadCount: 5 },
  { id: '2', title: 'Laporan Lampu Jalan RW 05', lastMsg: 'Admin: Sudah diproses ke kelurahan.', time: '1h', participants: 8, category: 'Warga', unreadCount: 0 },
  { id: '3', title: 'Turnamen Badminton Antar RT', lastMsg: 'Siska: Jadwal pendaftaran dibuka!', time: 'Yesterday', participants: 24, category: 'Olahraga', unreadCount: 12 },
  { id: '4', title: 'Diskusi Iuran Kas (Maintenance)', lastMsg: 'Joko: Setuju dengan penyesuaian.', time: '2d', participants: 15, category: 'Keuangan', unreadCount: 2 },
];

export default function ForumScreen() {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState('Semua');

  return (
    <View style={[styles.container as ViewStyle, { backgroundColor: '#f8fafc' }]}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* 🏙️ PREMIUM FORUM HEADER */}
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
          <Text style={styles.headerTitle as TextStyle}>Ruang Diskusi</Text>
          <TouchableOpacity style={styles.headerBtn as ViewStyle}>
            <Ionicons name="search-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.heroBox as ViewStyle}>
          <Text style={styles.heroText as TextStyle}>Suara Warga, Solusi Bersama.</Text>
          <Text style={styles.heroSub as TextStyle}>Mari berdiskusi aktif untuk Jetakwanger lebih baik.</Text>
        </View>
      </LinearGradient>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent as ViewStyle}
      >
        
        {/* 🏷️ CATEGORY TABS */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabScroll as ViewStyle}>
          {['Semua', 'Kegiatan', 'Warga', 'Keuangan', 'Olahraga'].map((tab) => (
            <TouchableOpacity 
              key={tab} 
              style={[styles.tabItem as ViewStyle, activeFilter === tab && { backgroundColor: colors.hero }]}
              onPress={() => setActiveFilter(tab)}
            >
              <Text style={[styles.tabText as TextStyle, activeFilter === tab && { color: '#fff' }]}>{tab}</Text>
            </TouchableOpacity>
          ))}
          <View style={{ width: 40 }} />
        </ScrollView>

        <Text style={styles.sectionTitle as TextStyle}>Topik Diskusi Terkini</Text>
        
        {/* 💬 TOPIC LIST */}
        <View style={styles.topicList as ViewStyle}>
          {FORUM_TOPICS.map((topic) => (
            <TouchableOpacity 
              key={topic.id} 
              onPress={() => router.push({ pathname: '/community/forum/[id]', params: { id: topic.id, title: topic.title } })}
              style={[styles.topicCard as ViewStyle, { backgroundColor: '#fff', borderColor: '#f1f5f9' }]}
            >
              <View style={styles.topicHeader as ViewStyle}>
                <View style={[styles.categoryBadge as ViewStyle, { backgroundColor: colors.hero + '15' }]}>
                  <Text style={[styles.categoryText as TextStyle, { color: colors.hero }]}>{topic.category}</Text>
                </View>
                <Text style={styles.timeText as TextStyle}>{topic.time}</Text>
              </View>
              
              <View style={styles.titleWithBadgeRow as ViewStyle}>
                <Text style={[styles.topicTitle as TextStyle, { color: '#1e293b' }]}>{topic.title}</Text>
                {topic.unreadCount > 0 && (
                  <View style={[styles.unreadBadge as ViewStyle, { backgroundColor: colors.hero }]}>
                    <Text style={styles.unreadBadgeText as TextStyle}>{topic.unreadCount}</Text>
                  </View>
                )}
              </View>

              <Text style={styles.lastMsgText as TextStyle} numberOfLines={1}>{topic.lastMsg}</Text>
              
              <View style={styles.cardFooter as ViewStyle}>
                <View style={styles.participantRow as ViewStyle}>
                  <Ionicons name="people-outline" size={14} color="#94a3b8" />
                  <Text style={styles.participantText as TextStyle}>{topic.participants} warga bergabung</Text>
                </View>
                <View style={styles.chatIconWrapper as ViewStyle}>
                  <Ionicons name="chatbubble-ellipses-outline" size={18} color={topic.unreadCount > 0 ? colors.hero : '#94a3b8'} />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ➕ ADMIN FAB: CREATE TOPIC */}
      <TouchableOpacity 
        style={[styles.fab as ViewStyle, { backgroundColor: colors.hero }]}
        activeOpacity={0.8}
        onPress={() => {/* Admin create logic */}}
      >
        <Ionicons name="add" size={32} color="#fff" />
        <Text style={styles.fabLabel as TextStyle}>Buka Topik</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 22,
    paddingBottom: 40,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  navTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'transparent', marginBottom: 20 },
  headerBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center' },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '900' },
  heroBox: { alignItems: 'center', backgroundColor: 'transparent', marginTop: 10 },
  heroText: { color: '#fff', fontSize: 22, fontWeight: '900', textAlign: 'center', marginBottom: 8 },
  heroSub: { color: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: '600', textAlign: 'center' },
  scrollContent: { padding: 22, paddingTop: 10 },
  tabScroll: { marginTop: 20, flexDirection: 'row', backgroundColor: 'transparent', marginBottom: 25 },
  tabItem: { paddingHorizontal: 20, paddingVertical: 12, borderRadius: 16, backgroundColor: '#fff', marginRight: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 4 },
  tabText: { fontSize: 13, fontWeight: '700', color: '#64748b' },
  sectionTitle: { fontSize: 18, fontWeight: '900', marginBottom: 16 },
  topicList: { backgroundColor: 'transparent' },
  topicCard: {
    padding: 20,
    borderRadius: 28,
    borderWidth: 1,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 1,
  },
  topicHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'transparent', marginBottom: 12 },
  categoryBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  categoryText: { fontSize: 10, fontWeight: '800', textTransform: 'uppercase' },
  timeText: { fontSize: 11, color: '#94a3b8', fontWeight: '600' },
  titleWithBadgeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, backgroundColor: 'transparent' },
  topicTitle: { fontSize: 16, fontWeight: '800', flex: 1, marginRight: 10 },
  unreadBadge: { minWidth: 22, height: 22, borderRadius: 11, backgroundColor: '#f59e0b', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 6 },
  unreadBadgeText: { color: '#fff', fontSize: 10, fontWeight: '900' },
  lastMsgText: { fontSize: 13, color: '#64748b', fontWeight: '500', marginBottom: 16 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'transparent', borderTopWidth: 1, borderTopColor: '#f1f5f9', paddingTop: 12 },
  participantRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'transparent' },
  participantText: { fontSize: 12, color: '#94a3b8', fontWeight: '600', marginLeft: 6 },
  chatIconWrapper: { backgroundColor: 'transparent' },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 22,
    paddingHorizontal: 20,
    height: 60,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0d9488',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  fabLabel: { color: '#fff', fontSize: 16, fontWeight: '800', marginLeft: 10 },
});
