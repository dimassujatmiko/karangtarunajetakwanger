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
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { useColorScheme } from '@/components/useColorScheme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

// Mock Residents Data for this specific billing
const MOCK_BILLING_RESIDENTS = [
  { id: '1', name: 'Budi Santoso', rt: '01', status: 'paid', amount: 50000, date: '01 Apr' },
  { id: '2', name: 'Ani Wijaya', rt: '01', status: 'unpaid', amount: 50000, date: '-' },
  { id: '3', name: 'Slamet Riyadi', rt: '01', status: 'paid', amount: 50000, date: '02 Apr' },
  { id: '4', name: 'Dewi Lestari', rt: '03', status: 'pending', amount: 50000, date: '05 Apr' },
  { id: '5', name: 'Joko Susilo', rt: '02', status: 'unpaid', amount: 50000, date: '-' },
  { id: '6', name: 'Rina Kartika', rt: '04', status: 'paid', amount: 50000, date: '03 Apr' },
];

export default function BillingDetailScreen() {
  const { id } = useLocalSearchParams();
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('Semua');
  const [search, setSearch] = useState('');

  // Title simulation based on ID
  const title = id === '1' ? 'Iuran Keamanan April' : 'Iuran Kematian April';

  const filteredResidents = MOCK_BILLING_RESIDENTS.filter(res => 
    res.name.toLowerCase().includes(search.toLowerCase()) &&
    (activeTab === 'Semua' || 
     (activeTab === 'Lunas' && res.status === 'paid') || 
     (activeTab === 'Belum' && res.status === 'unpaid') ||
     (activeTab === 'Pending' && res.status === 'pending'))
  );

  return (
    <View style={[styles.container as ViewStyle, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* 🚀 BILLING STATUS HEADER */}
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
          <Text style={styles.headerTitle as TextStyle}>Status Penagihan</Text>
          <TouchableOpacity style={styles.headerBtn as ViewStyle}>
            <Ionicons name="filter-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.heroBox as ViewStyle}>
          <Text style={styles.activityTitle as TextStyle}>{title}</Text>
          <View style={styles.statsRow as ViewStyle}>
            <StatItem label="Warga Lunas" value="42/50" />
            <View style={styles.divider as ViewStyle} />
            <StatItem label="Dana Terkumpul" value="Rp 2.1jt" />
          </View>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent as ViewStyle}>
        
        {/* 🔍 SEARCH & FILTER HUB */}
        <View style={styles.searchBar as ViewStyle}>
          <Ionicons name="search" size={18} color="#94a3b8" />
          <TextInput 
            placeholder="Cari nama warga..." 
            style={styles.searchInput as TextStyle}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={styles.tabContainer as ViewStyle}>
          {['Semua', 'Lunas', 'Belum', 'Pending'].map((tab) => (
            <TouchableOpacity 
              key={tab} 
              style={[styles.tabItem as ViewStyle, activeTab === tab && { backgroundColor: colors.hero }]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText as TextStyle, activeTab === tab && { color: '#fff' }]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 👤 RESIDENT LIST FOR THIS BILLING */}
        <Text style={styles.sectionTitle as TextStyle}>Daftar Warga</Text>
        <View style={styles.residentList as ViewStyle}>
          {filteredResidents.map((res) => (
            <View key={res.id} style={[styles.card as ViewStyle, { backgroundColor: colors.card }]}>
              <View style={[styles.avatar as ViewStyle, { backgroundColor: res.status === 'paid' ? '#f0fdf4' : (res.status === 'pending' ? '#fffaf1' : '#fef2f2') }]}>
                <Text style={[styles.avatarText as TextStyle, { color: res.status === 'paid' ? '#16a34a' : (res.status === 'pending' ? '#d97706' : '#ef4444') }]}>{res.name.charAt(0)}</Text>
              </View>
              <View style={styles.cardInfo as ViewStyle}>
                <Text style={[styles.resName as TextStyle, { color: colors.text }]}>{res.name}</Text>
                <Text style={styles.resSub as TextStyle}>RT {res.rt} • {res.status === 'paid' ? `Bayar pd ${res.date}` : (res.status === 'pending' ? 'Menunggu Konfirmasi' : 'Belum Membayar')}</Text>
              </View>
              <View style={[styles.statusBadge as ViewStyle, { backgroundColor: res.status === 'paid' ? '#f0fdf4' : (res.status === 'pending' ? '#fffaf1' : '#fef2f2') }]}>
                <Text style={[styles.statusText as TextStyle, { color: res.status === 'paid' ? '#16a34a' : (res.status === 'pending' ? '#d97706' : '#ef4444') }]}>
                  {res.status === 'paid' ? 'LUNAS' : (res.status === 'pending' ? 'PENDING' : 'BELUM')}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

function StatItem({ label, value }: { label: string, value: string }) {
  return (
    <View style={styles.statItem as ViewStyle}>
      <Text style={styles.statValue as TextStyle}>{value}</Text>
      <Text style={styles.statLabel as TextStyle}>{label}</Text>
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
  heroBox: {
    alignItems: 'center',
    backgroundColor: 'transparent',
    marginTop: 10,
  },
  activityTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    width: '100%',
    justifyContent: 'space-around',
  },
  statItem: { alignItems: 'center', backgroundColor: 'transparent' },
  statValue: { color: '#fff', fontSize: 16, fontWeight: '800' },
  statLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 10, fontWeight: '700', textTransform: 'uppercase', marginTop: 2 },
  divider: { width: 1, height: 30, backgroundColor: 'rgba(255,255,255,0.1)' },
  scrollContent: { padding: 22, paddingTop: 10 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    height: 52,
    borderRadius: 16,
    marginTop: -26,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 8,
  },
  searchInput: { flex: 1, marginLeft: 12, fontSize: 14, color: '#1e293b' },
  tabContainer: {
    flexDirection: 'row',
    marginTop: 30,
    marginBottom: 20,
    backgroundColor: '#f1f5f9',
    borderRadius: 16,
    padding: 5,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  tabText: { fontSize: 12, fontWeight: '700', color: '#64748b' },
  sectionTitle: { fontSize: 18, fontWeight: '900', marginBottom: 16 },
  residentList: { backgroundColor: 'transparent' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 24,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarText: { fontSize: 18, fontWeight: '800' },
  cardInfo: { flex: 1, backgroundColor: 'transparent' },
  resName: { fontSize: 15, fontWeight: '800', marginBottom: 4 },
  resSub: { fontSize: 11, color: '#94a3b8', fontWeight: '600' },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  statusText: { fontSize: 10, fontWeight: '900' },
});
