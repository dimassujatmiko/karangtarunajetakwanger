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

// Mock Data for Finance
const MOCK_TRANSACTIONS = [
  { id: '1', title: 'Iuran Warga RT 01', amount: 250000, type: 'income', date: '06 Apr', icon: 'home' },
  { id: '2', title: 'Iuran Warga RT 02', amount: 300000, type: 'income', date: '06 Apr', icon: 'home' },
  { id: '3', title: 'Belanja Snack Rapat', amount: -75000, type: 'expense', date: '05 Apr', icon: 'fast-food' },
  { id: '4', title: 'Iuran Warga RT 04', amount: 125000, type: 'income', date: '05 Apr', icon: 'home' },
  { id: '5', title: 'Beli Sound System', amount: -1200000, type: 'expense', date: '04 Apr', icon: 'megaphone' },
  { id: '6', title: 'Kas Sosial (Sakit)', amount: -200000, type: 'expense', date: '03 Apr', icon: 'medkit' },
];

export default function FinanceManagement() {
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

  const totalBalance = MOCK_TRANSACTIONS.reduce((acc, curr) => acc + curr.amount, 12400000);

  return (
    <View style={[styles.container as ViewStyle, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* 🛡️ ELITE FINANCE HEADER */}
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
          <Text style={styles.headerTitle as TextStyle}>Rekap Keuangan</Text>
          <TouchableOpacity style={styles.headerBtn as ViewStyle}>
            <Ionicons name="stats-chart" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.balanceSection as ViewStyle}>
          <Text style={styles.balanceLabel as TextStyle}>Total Saldo Kas</Text>
          <Text style={styles.balanceValue as TextStyle}>Rp {totalBalance.toLocaleString('id-ID')}</Text>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent as ViewStyle}>
        
        {/* 📊 FINANCE INTEL BAR */}
        <View style={styles.intelBar as ViewStyle}>
          <View style={styles.intelItem as ViewStyle}>
            <View style={[styles.intelIconBox as ViewStyle, { backgroundColor: '#f0fdf4' }]}>
              <Ionicons name="arrow-down" size={16} color="#15803d" />
            </View>
            <View>
              <Text style={styles.intelLabel as TextStyle}>Pemasukan</Text>
              <Text style={[styles.intelValue as TextStyle, { color: '#15803d' }]}>+675rb</Text>
            </View>
          </View>
          <View style={styles.divider as ViewStyle} />
          <View style={styles.intelItem as ViewStyle}>
            <View style={[styles.intelIconBox as ViewStyle, { backgroundColor: '#fef2f2' }]}>
              <Ionicons name="arrow-up" size={16} color="#b91c1c" />
            </View>
            <View>
              <Text style={styles.intelLabel as TextStyle}>Pengeluaran</Text>
              <Text style={[styles.intelValue as TextStyle, { color: '#b91c1c' }]}>-1.4jt</Text>
            </View>
          </View>
        </View>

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

        {/* ⚖️ TRANSACTION LEDGER */}
        <View style={styles.listHeader as ViewStyle}>
          <Text style={styles.sectionTitle as TextStyle}>Riwayat Transaksi</Text>
          <TouchableOpacity><Text style={{ color: colors.hero, fontWeight: '700' } as TextStyle}>Unduh PDF</Text></TouchableOpacity>
        </View>

        <View style={styles.ledgerList as ViewStyle}>
          {filteredTransactions.map((item) => (
            <TransactionCard key={item.id} transaction={item} />
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ➕ ADD TRANSACTION FAB */}
      <TouchableOpacity 
        style={[styles.fab as ViewStyle, { backgroundColor: colors.hero }]}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

function TransactionCard({ transaction }: { transaction: any }) {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  const isIncome = transaction.type === 'income';
  
  return (
    <TouchableOpacity style={[styles.card as ViewStyle, { backgroundColor: colors.card }]}>
      <View style={[styles.iconBox as ViewStyle, { backgroundColor: isIncome ? '#f0fdf4' : '#fef2f2' }]}>
        <Ionicons name={transaction.icon} size={22} color={isIncome ? '#16a34a' : '#ef4444'} />
      </View>
      <View style={styles.cardInfo as ViewStyle}>
        <Text style={[styles.cardTitle as TextStyle, { color: colors.text }]}>{transaction.title}</Text>
        <Text style={styles.cardDate as TextStyle}>{transaction.date} • {isIncome ? 'Pemasukan' : 'Pengeluaran'}</Text>
      </View>
      <Text style={[styles.cardAmount as TextStyle, { color: isIncome ? '#16a34a' : '#ef4444' }]}>
        {isIncome ? '+' : ''}{transaction.amount.toLocaleString('id-ID')}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 22,
    paddingBottom: 35,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  navTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'transparent',
    marginBottom: 25,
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
  },
  balanceSection: {
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  balanceLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 5,
  },
  balanceValue: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '900',
  },
  scrollContent: { padding: 22, paddingTop: 10 },
  intelBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 28,
    marginTop: 15,
    shadowColor: '#134e4a',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 8,
  },
  intelItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'transparent' },
  intelIconBox: {
    width: 36,
    height: 36,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  intelLabel: { fontSize: 10, color: '#94a3b8', fontWeight: '700', textTransform: 'uppercase' },
  intelValue: { fontSize: 15, fontWeight: '900', marginTop: 2 },
  divider: { width: 1, height: 35, backgroundColor: '#f1f5f9' },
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
  tabText: { fontSize: 13, fontWeight: '700', color: '#64748b' },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'transparent',
    marginBottom: 16,
  },
  sectionTitle: { fontSize: 18, fontWeight: '900' },
  ledgerList: { backgroundColor: 'transparent' },
  card: {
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
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  cardInfo: { flex: 1, backgroundColor: 'transparent' },
  cardTitle: { fontSize: 14, fontWeight: '700' },
  cardDate: { fontSize: 11, color: '#94a3b8', marginTop: 3 },
  cardAmount: { fontSize: 15, fontWeight: '900' },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 22,
    width: 64,
    height: 64,
    borderRadius: 32,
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
