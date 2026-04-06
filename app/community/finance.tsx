import React, { useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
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

// Mock Data for Finance (Same as Admin but with more context for public)
const MOCK_TRANSACTIONS = [
  { id: '1', title: 'Iuran Warga RT 01', amount: 250000, type: 'income', date: '06 Apr', desc: 'Pemasukan rutin bulanan warga' },
  { id: '2', title: 'Iuran Warga RT 02', amount: 300000, type: 'income', date: '06 Apr', desc: 'Pemasukan rutin bulanan warga' },
  { id: '3', title: 'Belanja Snack Rapat', amount: -75000, type: 'expense', date: '05 Apr', desc: 'Rapat koordinasi pengurus ramadhan' },
  { id: '4', title: 'Iuran Warga RT 04', amount: 125000, type: 'income', date: '05 Apr', desc: 'Pemasukan rutin bulanan warga' },
  { id: '5', title: 'Beli Sound System', amount: -1200000, type: 'expense', date: '04 Apr', desc: 'Inventaris Karang Taruna RW 05' },
  { id: '6', title: 'Kas Sosial (Sakit)', amount: -200000, type: 'expense', date: '03 Apr', desc: 'Bantuan warga sakit (Bpk. Ahmad)' },
];

export default function PublicFinance() {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('Semua');

  const filteredTransactions = MOCK_TRANSACTIONS.filter(t => 
    activeTab === 'Semua' || 
    (activeTab === 'Masuk' && t.type === 'income') || 
    (activeTab === 'Keluar' && t.type === 'expense')
  );

  const totalBalance = 12450000; // Match Beranda balance

  return (
    <View style={[styles.container as ViewStyle, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* 🏙️ TRANSPARENCY HEADER */}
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
          <Text style={styles.headerTitle as TextStyle}>Transparansi Kas</Text>
          <View style={{ width: 44 }} />
        </View>

        <View style={styles.heroBox as ViewStyle}>
          <View style={styles.trustBadge as ViewStyle}>
            <Ionicons name="checkmark-circle" size={14} color="#fff" />
            <Text style={styles.trustText as TextStyle}>Laporan Terverifikasi</Text>
          </View>
          <Text style={styles.balanceLabel as TextStyle}>Saldo Kas Karang Taruna</Text>
          <Text style={styles.balanceValue as TextStyle}>Rp {totalBalance.toLocaleString('id-ID')}</Text>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent as ViewStyle}>
        
        {/* 📊 SUMMARY ROW */}
        <View style={styles.intelBar as ViewStyle}>
          <View style={styles.intelItem as ViewStyle}>
            <Text style={styles.intelLabel as TextStyle}>Pemasukan Bulan Ini</Text>
            <Text style={[styles.intelValue as TextStyle, { color: '#059669' }]}>+ Rp 1.5M</Text>
          </View>
          <View style={styles.divider as ViewStyle} />
          <View style={styles.intelItem as ViewStyle}>
            <Text style={styles.intelLabel as TextStyle}>Pengeluaran Bulan Ini</Text>
            <Text style={[styles.intelValue as TextStyle, { color: '#dc2626' }]}>- Rp 450rb</Text>
          </View>
        </View>

        <Text style={styles.description as TextStyle}>
          Seluruh data keuangan organisasi bersifat transparan dan dapat dipantau oleh seluruh warga yang terdaftar.
        </Text>

        {/* 🏷️ FILTER TABS */}
        <View style={styles.tabContainer as ViewStyle}>
          {['Semua', 'Masuk', 'Keluar'].map((tab) => (
            <TouchableOpacity 
              key={tab} 
              style={[styles.tabItem as ViewStyle, activeTab === tab && { backgroundColor: colors.hero }]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText as TextStyle, activeTab === tab && { color: '#fff' }]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 📋 TRANSACTION FEED */}
        <Text style={styles.sectionTitle as TextStyle}>Riwayat Transaksi</Text>
        <View style={styles.ledgerList as ViewStyle}>
          {filteredTransactions.map((item) => (
            <View key={item.id} style={[styles.card as ViewStyle, { backgroundColor: colors.card }]}>
              <View style={styles.cardHeader as ViewStyle}>
                <View style={[styles.statusDot as ViewStyle, { backgroundColor: item.type === 'income' ? '#10b981' : '#ef4444' }]} />
                <Text style={styles.cardDate as TextStyle}>{item.date}</Text>
                <Text style={[styles.cardAmount as TextStyle, { color: item.type === 'income' ? '#059669' : '#dc2626' }]}>
                  {item.type === 'income' ? '+' : ''}Rp {Math.abs(item.amount).toLocaleString('id-ID')}
                </Text>
              </View>
              <Text style={[styles.cardTitle as TextStyle, { color: colors.text }]}>{item.title}</Text>
              <Text style={styles.cardDesc as TextStyle}>{item.desc}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 50 }} />
      </ScrollView>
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
  trustBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
  },
  trustText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 6,
    textTransform: 'uppercase',
  },
  balanceLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
  },
  balanceValue: {
    color: '#fff',
    fontSize: 34,
    fontWeight: '900',
  },
  scrollContent: { padding: 22, paddingTop: 10 },
  intelBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 24,
    marginTop: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 8,
  },
  intelItem: { flex: 1, alignItems: 'center', backgroundColor: 'transparent' },
  intelLabel: { fontSize: 10, color: '#94a3b8', fontWeight: '800', textTransform: 'uppercase', marginBottom: 4 },
  intelValue: { fontSize: 15, fontWeight: '900' },
  divider: { width: 1, height: 30, backgroundColor: '#f1f5f9' },
  description: {
    fontSize: 13,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 20,
    lineHeight: 20,
    paddingHorizontal: 10,
  },
  tabContainer: {
    flexDirection: 'row',
    marginTop: 24,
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
  ledgerList: { backgroundColor: 'transparent' },
  card: {
    padding: 18,
    borderRadius: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    backgroundColor: 'transparent',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 10,
  },
  cardDate: { flex: 1, fontSize: 12, color: '#94a3b8', fontWeight: '600' },
  cardAmount: { fontSize: 15, fontWeight: '900' },
  cardTitle: { fontSize: 15, fontWeight: '800', marginBottom: 4 },
  cardDesc: { fontSize: 12, color: '#64748b', lineHeight: 18 },
});
