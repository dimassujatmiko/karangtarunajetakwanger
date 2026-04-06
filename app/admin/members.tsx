import React, { useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  TextInput,
  ViewStyle,
  TextStyle
} from 'react-native';
import { Text, View } from '@/components/Themed';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { useRouter, Stack } from 'expo-router';
import { useColorScheme } from '@/components/useColorScheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

// Mock Data for residents
const MOCK_RESIDENTS = [
  { id: '1', name: 'Budi Santoso', rt: '01', rw: '05', status: 'verified', role: 'member' },
  { id: '2', name: 'Ani Wijaya', rt: '02', rw: '05', status: 'pending', role: 'member' },
  { id: '3', name: 'Slamet Riyadi', rt: '01', rw: '05', status: 'verified', role: 'admin' },
  { id: '4', name: 'Dewi Lestari', rt: '03', rw: '05', status: 'verified', role: 'member' },
  { id: '5', name: 'Joko Susilo', rt: '02', rw: '05', status: 'pending', role: 'member' },
];

export default function MemberManagement() {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('Semua');

  const filteredResidents = MOCK_RESIDENTS.filter(res => 
    res.name.toLowerCase().includes(search.toLowerCase()) &&
    (activeTab === 'Semua' || (activeTab === 'Tertunda' && res.status === 'pending') || (activeTab === 'Pengurus' && res.role === 'admin'))
  );

  return (
    <View style={[styles.container as ViewStyle, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* 🛡️ ELITE SEARCH HEADER */}
      <LinearGradient
        colors={[colors.hero, colors.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.header as ViewStyle, { paddingTop: insets.top + 10 }]}
      >
        <View style={styles.headerTop as ViewStyle}>
          <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn as ViewStyle}>
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle as TextStyle}>Daftar Warga</Text>
          <View style={{ width: 44 }} />
        </View>

        <View style={styles.searchBar as ViewStyle}>
          <Ionicons name="search" size={20} color="rgba(255,255,255,0.6)" />
          <TextInput 
            placeholder="Cari nama warga atau RT..." 
            placeholderTextColor="rgba(255,255,255,0.6)"
            style={styles.searchInput as TextStyle}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent as ViewStyle}>
        
        {/* 📊 INTEL BAR */}
        <View style={styles.intelBar as ViewStyle}>
          <IntelItem label="Total" value={MOCK_RESIDENTS.length.toString()} color="#0d9488" />
          <IntelItem label="Tertunda" value={MOCK_RESIDENTS.filter(r => r.status === 'pending').length.toString()} color="#f59e0b" />
          <IntelItem label="RW 05" value="RT 01-08" color="#0ea5e9" />
        </View>

        {/* 🏷️ FILTER TABS */}
        <View style={styles.tabScrollBox as ViewStyle}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={styles.tabScroll as ViewStyle}
            contentContainerStyle={styles.tabScrollContent as ViewStyle}
          >
            {['Semua', 'Tertunda', 'Pengurus', 'RT 01', 'RT 02', 'RT 03', 'RT 04'].map((tab) => (
              <TouchableOpacity 
                key={tab} 
                style={[styles.tabItem as ViewStyle, activeTab === tab && { backgroundColor: colors.hero }]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabText as TextStyle, activeTab === tab && { color: '#fff' }]}>{tab}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* 👤 RESIDENT LIST */}
        <View style={styles.listSection as ViewStyle}>
          {filteredResidents.map((resident) => (
            <ResidentCard key={resident.id} resident={resident} />
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ➕ ADD RESIDENT FAB */}
      <TouchableOpacity 
        style={[styles.fab as ViewStyle, { backgroundColor: colors.hero }]}
        activeOpacity={0.8}
      >
        <Ionicons name="person-add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

function IntelItem({ label, value, color }: { label: string, value: string, color: string }) {
  return (
    <View style={styles.intelItem as ViewStyle}>
      <Text style={[styles.intelValue as TextStyle, { color }]}>{value}</Text>
      <Text style={styles.intelLabel as TextStyle}>{label}</Text>
    </View>
  );
}

function ResidentCard({ resident }: { resident: any }) {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  
  return (
    <TouchableOpacity style={[styles.residentCard as ViewStyle, { backgroundColor: colors.card }]}>
      <View style={styles.avatarBox as ViewStyle}>
        <Ionicons 
          name={resident.role === 'admin' ? "shield-checkmark" : "person"} 
          size={24} 
          color={resident.role === 'admin' ? "#0d9488" : "#94a3b8"} 
        />
      </View>
      <View style={styles.cardInfo as ViewStyle}>
        <Text style={[styles.residentName as TextStyle, { color: colors.text }]}>{resident.name}</Text>
        <Text style={styles.residentSub as TextStyle}>RT {resident.rt} / RW {resident.rw}</Text>
      </View>
      <View style={[styles.statusBadge as ViewStyle, { backgroundColor: resident.status === 'pending' ? '#fef3c7' : '#f0fdf4' }]}>
        <Text style={[styles.statusText as TextStyle, { color: resident.status === 'pending' ? '#b45309' : '#15803d' }]}>
          {resident.status === 'pending' ? 'Tertunda' : 'Aktif'}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={16} color="#cbd5e1" style={{ marginLeft: 8 }} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 25,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  headerTop: {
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
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 52,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  scrollContent: { padding: 22, paddingTop: 10 },
  intelBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 24,
    marginTop: 15, // Shifted further downwards for more space
    shadowColor: '#134e4a',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 8,
  },
  intelItem: { alignItems: 'center', backgroundColor: 'transparent' },
  intelValue: { fontSize: 18, fontWeight: '900' },
  intelLabel: { fontSize: 10, color: '#94a3b8', marginTop: 2, fontWeight: '700', textTransform: 'uppercase' },
  tabScrollBox: { marginTop: 24, marginBottom: 20, backgroundColor: 'transparent' },
  tabScroll: { marginHorizontal: -22 },
  tabScrollContent: { paddingHorizontal: 22 },
  tabItem: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: '#f1f5f9',
    marginRight: 10,
  },
  tabText: { fontSize: 13, fontWeight: '700', color: '#64748b' },
  listSection: { marginTop: 10, backgroundColor: 'transparent' },
  residentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 24,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 5,
    elevation: 1,
  },
  avatarBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  cardInfo: { flex: 1, backgroundColor: 'transparent' },
  residentName: { fontSize: 15, fontWeight: '700' },
  residentSub: { fontSize: 12, color: '#94a3b8', marginTop: 2 },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  statusText: { fontSize: 10, fontWeight: 'bold' },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#0d9488',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  errorContainer: { flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', padding: 40 },
  errorTitle: { fontSize: 24, fontWeight: 'bold', color: '#1e293b', marginTop: 24, marginBottom: 12 },
  errorSubtitle: { fontSize: 16, color: '#64748b', textAlign: 'center', marginBottom: 32, lineHeight: 24 },
  backButton: { backgroundColor: '#0d9488', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  backButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});
