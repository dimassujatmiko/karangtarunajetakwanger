import React, { useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ViewStyle,
  TextStyle,
  TextInput
} from 'react-native';
import { Text, View } from '@/components/Themed';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { useRouter, Stack } from 'expo-router';
import { useColorScheme } from '@/components/useColorScheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

// Mock Data for Public Resident Directory
const RESIDENT_DIRECTORY = [
  { id: '1', name: 'Budi Santoso', rt: '01', rw: '05', role: 'Warga', activity: 'Aktif', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200' },
  { id: '2', name: 'Ani Wijaya', rt: '01', rw: '05', role: 'Sekretaris RT', activity: 'Sangat Aktif', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200' },
  { id: '3', name: 'Slamet Riyadi', rt: '03', rw: '05', role: 'Ketua RW', activity: 'Aktif', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200' },
  { id: '4', name: 'Dewi Lestari', rt: '02', rw: '05', role: 'Warga', activity: 'Pasif', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200' },
  { id: '5', name: 'Joko Susilo', rt: '02', rw: '05', role: 'Bendahara Unit', activity: 'Sangat Aktif', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200' },
  { id: '6', name: 'Rina Kartika', rt: '04', rw: '05', role: 'Warga', activity: 'Aktif', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200' },
];

export default function PublicResidentDirectory() {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [filterRT, setFilterRT] = useState('Semua RT');

  const filteredResidents = RESIDENT_DIRECTORY.filter(res => 
    res.name.toLowerCase().includes(search.toLowerCase()) && 
    (filterRT === 'Semua RT' || `RT ${res.rt}` === filterRT)
  );

  return (
    <View style={[styles.container as ViewStyle, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* 🏙️ COMMUNITY HUB HEADER */}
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
          <Text style={styles.headerTitle as TextStyle}>Keluarga Besar Kita</Text>
          <TouchableOpacity style={styles.headerBtn as ViewStyle}>
            <Ionicons name="people-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.communityInfo as ViewStyle}>
          <Text style={styles.communityName as TextStyle}>Warga Karang Taruna</Text>
          <Text style={styles.communitySub as TextStyle}>Jetakwanger, Unit Geneng</Text>
        </View>

        <View style={styles.intelligenceBar as ViewStyle}>
          <View style={styles.intelItem as ViewStyle}>
            <Text style={styles.intelValue as TextStyle}>1.2k</Text>
            <Text style={styles.intelLabel as TextStyle}>Total Warga</Text>
          </View>
          <View style={styles.intelDivider as ViewStyle} />
          <View style={styles.intelItem as ViewStyle}>
            <Text style={styles.intelValue as TextStyle}>RT 05</Text>
            <Text style={styles.intelLabel as TextStyle}>Teraktif</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent as ViewStyle}>
        
        {/* 🔍 EXPLORER HUB */}
        <View style={styles.searchBar as ViewStyle}>
          <Ionicons name="search" size={18} color="#94a3b8" />
          <TextInput 
            placeholder="Cari nama tetangga..." 
            style={styles.searchInput as TextStyle}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* 🏷️ RT CAROUSEL FILTER */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterCarousel as ViewStyle}>
          {['Semua RT', 'RT 01', 'RT 02', 'RT 03', 'RT 04', 'RT 05'].map((rt) => (
            <TouchableOpacity 
              key={rt} 
              style={[styles.filterChip as ViewStyle, filterRT === rt && { backgroundColor: colors.hero }]}
              onPress={() => setFilterRT(rt)}
            >
              <Text style={[styles.filterText as TextStyle, filterRT === rt && { color: '#fff' }]}>{rt}</Text>
            </TouchableOpacity>
          ))}
          <View style={{ width: 40 }} />
        </ScrollView>

        <Text style={styles.sectionTitle as TextStyle}>Daftar Warga</Text>
        
        {/* 👥 RESIDENT GRID/LIST */}
        <View style={styles.residentGrid as ViewStyle}>
          {filteredResidents.map((res) => (
            <TouchableOpacity key={res.id} style={[styles.residentCard as ViewStyle, { backgroundColor: colors.card }]} activeOpacity={0.9}>
              <View style={styles.cardHeader as ViewStyle}>
                <View style={styles.avatarContainer as ViewStyle}>
                  <Text style={styles.avatarText as TextStyle}>{res.name.charAt(0)}</Text>
                </View>
                <View style={styles.roleBadge as ViewStyle}>
                  <Text style={styles.roleLabel as TextStyle}>{res.role}</Text>
                </View>
              </View>
              <Text style={[styles.resName as TextStyle, { color: colors.text }]} numberOfLines={1}>{res.name}</Text>
              <Text style={styles.resUnit as TextStyle}>RT {res.rt} / RW {res.rw}</Text>
              <View style={styles.activityRow as ViewStyle}>
                <View style={styles.activeDot as ViewStyle} />
                <Text style={styles.activityText as TextStyle}>{res.activity}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 22,
    paddingBottom: 25,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  navTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'transparent',
    marginBottom: 20,
  },
  headerBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
  },
  communityInfo: {
    alignItems: 'center',
    backgroundColor: 'transparent',
    marginBottom: 20,
  },
  communityName: { color: '#fff', fontSize: 22, fontWeight: '900', marginBottom: 6 },
  communitySub: { color: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: '600' },
  intelligenceBar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    justifyContent: 'space-around',
  },
  intelItem: { alignItems: 'center', backgroundColor: 'transparent' },
  intelValue: { color: '#fff', fontSize: 16, fontWeight: '800' },
  intelLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 10, fontWeight: '700', textTransform: 'uppercase', marginTop: 2 },
  intelDivider: { width: 1, height: 30, backgroundColor: 'rgba(255,255,255,0.1)' },
  scrollContent: { padding: 22, paddingTop: 10 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    height: 52,
    borderRadius: 16,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 8,
  },
  searchInput: { flex: 1, marginLeft: 12, fontSize: 14, color: '#1e293b' },
  filterCarousel: {
    marginTop: 25,
    flexDirection: 'row',
    backgroundColor: 'transparent',
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: '#f1f5f9',
    marginRight: 10,
  },
  filterText: { fontSize: 13, fontWeight: '700', color: '#64748b' },
  sectionTitle: { fontSize: 18, fontWeight: '900', marginTop: 30, marginBottom: 16 },
  residentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  residentCard: {
    width: (width - 60) / 2,
    padding: 16,
    borderRadius: 28,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    backgroundColor: 'transparent',
    marginBottom: 14,
  },
  avatarContainer: {
    width: 44,
    height: 44,
    borderRadius: 18,
    backgroundColor: '#f0fdf4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { fontSize: 18, fontWeight: '800', color: '#16a34a' },
  roleBadge: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  roleLabel: { fontSize: 8, fontWeight: '800', color: '#64748b', textTransform: 'uppercase' },
  resName: { fontSize: 15, fontWeight: '800', marginBottom: 4 },
  resUnit: { fontSize: 11, color: '#94a3b8', fontWeight: '600', marginBottom: 10 },
  activityRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'transparent' },
  activeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#22c55e', marginRight: 6 },
  activityText: { fontSize: 11, color: '#16a34a', fontWeight: '800' },
});
