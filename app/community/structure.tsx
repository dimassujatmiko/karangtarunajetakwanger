import React from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ViewStyle,
  TextStyle,
  Image,
  View, // Standard View
} from 'react-native';
import { Text, View as ThemedView } from '@/components/Themed';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { useRouter, Stack } from 'expo-router';
import { useColorScheme } from '@/components/useColorScheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const THEME_GREEN = '#064e4b';
const ACCENT_GREEN = '#10b981';

const STRUCTURE_DATA = {
  leader: { name: 'Dwi Prasetyo', role: 'Ketua Karang Taruna', avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=300', bio: 'Berkomitmen membangun sinergi antar pemuda Jetakwanger.' },
  executives: [
    { name: 'Siska Amalia', role: 'Sekretaris Umum', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200', tag: 'ADM' },
    { name: 'Aris Munandar', role: 'Bendahara Umum', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200', tag: 'FIN' },
  ],
  divisions: [
    { title: 'Bidang Keagamaan', lead: 'H. Mabrur', icon: 'heart-outline', color: '#10b981' },
    { title: 'Bidang Olahraga', lead: 'Indra Jaya', icon: 'football-outline', color: '#3b82f6' },
    { title: 'Bidang Kesenian', lead: 'Maya Sari', icon: 'brush-outline', color: '#f59e0b' },
    { title: 'Bidang Kerakyatan', lead: 'Doni Tata', icon: 'people-outline', color: '#8b5cf6' },
    { title: 'Humas & Media', lead: 'Refal Hady', icon: 'megaphone-outline', color: '#ec4899' },
    { title: 'Pemberdayaan', lead: 'Siti Aminah', icon: 'bulb-outline', color: '#14b8a6' },
  ]
};

export default function OrganizationalStructureScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ThemedView style={[styles.container as ViewStyle, { backgroundColor: THEME_GREEN }]}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* 🏛️ PREMIUM CUSTOM HEADER */}
      <View style={[styles.customHeader as ViewStyle, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity 
          style={styles.backBtn as ViewStyle}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={26} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitleText as TextStyle}>Struktur Organisasi</Text>
        <TouchableOpacity style={styles.addBtn as ViewStyle}>
          <Ionicons name="share-social-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={styles.heroSummary as ViewStyle}>
          <Text style={styles.heroTitle as TextStyle}>Kepengurusan</Text>
          <Text style={styles.heroSubtitle as TextStyle}>Periode Bakti 2024 - 2027{"\n"}Jetakwanger Bersatu.</Text>
        </View>

        <View style={[styles.mainContentWrapper as ViewStyle, { backgroundColor: '#f8fafc' }]}>
          
          {/* 🥇 THE LEADER (Chairman) */}
          <SectionTitle title="Pimpinan Utama" />
          <View style={styles.leaderCard as ViewStyle}>
            <Image source={{ uri: STRUCTURE_DATA.leader.avatar }} style={styles.leaderAvatar as any} />
            <View style={styles.leaderInfo as ViewStyle}>
              <Text style={styles.leaderName as TextStyle}>{STRUCTURE_DATA.leader.name}</Text>
              <Text style={styles.leaderRole as TextStyle}>{STRUCTURE_DATA.leader.role}</Text>
              <Text style={styles.leaderBio as TextStyle}>"{STRUCTURE_DATA.leader.bio}"</Text>
              <TouchableOpacity style={styles.contactBtn as ViewStyle}>
                <Ionicons name="chatbubble-ellipses" size={16} color="#fff" />
                <Text style={styles.contactBtnText as TextStyle}>Hubungi</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 🥈 SECOND TIER (Sec & Treas) */}
          <View style={styles.execGrid as ViewStyle}>
            {STRUCTURE_DATA.executives.map((exec, idx) => (
              <View key={idx} style={styles.smallExecCard as ViewStyle}>
                <View style={styles.execHeaderRow as ViewStyle}>
                  <Image source={{ uri: exec.avatar }} style={styles.smallAvatar as any} />
                  <View style={styles.smallTag as ViewStyle}>
                    <Text style={styles.smallTagText as TextStyle}>{exec.tag}</Text>
                  </View>
                </View>
                <Text style={styles.smallExecName as TextStyle}>{exec.name}</Text>
                <Text style={styles.smallExecRole as TextStyle}>{exec.role}</Text>
              </View>
            ))}
          </View>

          {/* 📊 DIVISIONS GRID */}
          <SectionTitle title="Divisi & Bidang" />
          <View style={styles.divisionGrid as ViewStyle}>
            {STRUCTURE_DATA.divisions.map((div, idx) => (
              <View key={idx} style={styles.divCard as ViewStyle}>
                <View style={[styles.divIconBox as ViewStyle, { backgroundColor: div.color + '15' }]}>
                  <Ionicons name={div.icon as any} size={22} color={div.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.divTitleText as TextStyle}>{div.title}</Text>
                  <Text style={styles.divLeadText as TextStyle}>Ketua: {div.lead}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.integrityBadge as ViewStyle}>
            <Ionicons name="shield-checkmark" size={20} color="#94a3b8" />
            <Text style={styles.integrityText as TextStyle}>Bekerja dengan Hati, Melayani dengan Aksi.</Text>
          </View>

        </View>
      </ScrollView>
    </ThemedView>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <View style={styles.sectionHeader as ViewStyle}>
      <View style={styles.sectionLine as ViewStyle} />
      <Text style={styles.sectionLabel as TextStyle}>{title.toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  customHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  backBtn: { width: 44, height: 44, justifyContent: 'center' },
  headerTitleText: { color: '#fff', fontSize: 18, fontWeight: '900' },
  addBtn: { width: 44, height: 44, justifyContent: 'center', alignItems: 'flex-end' },
  heroSummary: { paddingHorizontal: 25, paddingBottom: 40 },
  heroTitle: { fontSize: 28, fontWeight: '900', color: '#fff', marginBottom: 8 },
  heroSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.6)', fontWeight: '400', lineHeight: 22 },
  mainContentWrapper: { borderTopLeftRadius: 35, borderTopRightRadius: 35, padding: 22, paddingTop: 30, minHeight: 1000 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, marginTop: 10 },
  sectionLine: { width: 4, height: 16, backgroundColor: ACCENT_GREEN, borderRadius: 2, marginRight: 10 },
  sectionLabel: { fontSize: 11, color: '#94a3b8', fontWeight: '800', letterSpacing: 2 },
  leaderCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 16,
    flexDirection: 'row',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  leaderAvatar: { width: 100, height: 120, borderRadius: 18, marginRight: 16 },
  leaderInfo: { flex: 1, justifyContent: 'center' },
  leaderName: { fontSize: 18, fontWeight: '900', color: '#1e293b', marginBottom: 4 },
  leaderRole: { fontSize: 13, color: THEME_GREEN, fontWeight: '800', marginBottom: 8 },
  leaderBio: { fontSize: 12, color: '#64748b', fontWeight: '400', lineHeight: 18, fontStyle: 'italic', marginBottom: 12 },
  contactBtn: { backgroundColor: THEME_GREEN, flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
  contactBtnText: { color: '#fff', fontSize: 12, fontWeight: '800', marginLeft: 8 },
  execGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  smallExecCard: {
    width: (width - 60) / 2,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  execHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  smallAvatar: { width: 44, height: 44, borderRadius: 12 },
  smallTag: { backgroundColor: '#f8fafc', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  smallTagText: { fontSize: 9, color: '#94a3b8', fontWeight: '900' },
  smallExecName: { fontSize: 14, fontWeight: '900', color: '#1e293b', marginBottom: 2 },
  smallExecRole: { fontSize: 11, color: '#64748b', fontWeight: '500' },
  divisionGrid: { marginBottom: 30 },
  divCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  divIconBox: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  divTitleText: { fontSize: 14, fontWeight: '900', color: '#1e293b', marginBottom: 2 },
  divLeadText: { fontSize: 12, color: '#94a3b8', fontWeight: '500' },
  integrityBadge: { alignItems: 'center', paddingVertical: 40 },
  integrityText: { fontSize: 12, color: '#94a3b8', fontWeight: '500', marginTop: 10, fontStyle: 'italic' },
});
