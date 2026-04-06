import React from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  FlatList,
} from 'react-native';
import { Text, View } from '@/components/Themed';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/Colors';
import { useRouter } from 'expo-router';
import { useColorScheme } from '@/components/useColorScheme';

const { width } = Dimensions.get('window');

const TRANSACTIONS = [
  { id: '1', title: 'Iuran Warga RT 01', amount: 500000, type: 'in', date: '05 April 2026', category: 'Iuran Bulanan' },
  { id: '2', title: 'Pembelian Atribut Baksos', amount: -250000, type: 'out', date: '04 April 2026', category: 'Kegiatan' },
  { id: '3', title: 'Donasi Toko Berkah', amount: 1000000, type: 'in', date: '02 April 2026', category: 'Donasi' },
  { id: '4', title: 'Biaya Konsumsi Rapat', amount: -150000, type: 'out', date: '01 April 2026', category: 'Operasional' },
  { id: '5', title: 'Sisa Kas Bulan Maret', amount: 11350000, type: 'in', date: '31 Maret 2026', category: 'Saldo Awal' },
];

export default function CashflowScreen() {
  const theme = useColorScheme() ?? 'light';
  const colors = Colors[theme];
  const router = useRouter();

  const renderTransaction = ({ item }: { item: typeof TRANSACTIONS[0] }) => (
    <View style={[styles.transactionItem, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={[styles.iconContainer, { backgroundColor: item.type === 'in' ? (theme === 'dark' ? '#064e3b' : '#ecfdf5') : (theme === 'dark' ? '#7f1d1d' : '#fef2f2') }]}>
        <Ionicons 
          name={item.type === 'in' ? 'arrow-down' : 'arrow-up'} 
          size={20} 
          color={item.type === 'in' ? '#059669' : '#ef4444'} 
        />
      </View>
      <View style={styles.transactionInfo}>
        <Text style={[styles.transactionTitle, { color: colors.text }]}>{item.title}</Text>
        <Text style={[styles.transactionCategory, { color: colors.tabIconDefault }]}>{item.category} • {item.date}</Text>
      </View>
      <Text style={[styles.transactionAmount, { color: item.type === 'in' ? '#10b981' : '#ef4444' }]}>
        {item.type === 'in' ? '+' : ''}{item.amount.toLocaleString('id-ID')}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Manajemen Kas</Text>
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="filter-outline" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Total Balance Card */}
        <View style={[styles.mainCard, { backgroundColor: colors.tint, shadowColor: colors.tint }]}>
          <Text style={styles.mainCardLabel}>Total Saldo Saat Ini</Text>
          <Text style={styles.mainCardAmount}>Rp 12.450.000</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>Rp 1.500.000</Text>
              <Text style={styles.statLabel}>Masuk (Bulan Ini)</Text>
            </View>
            <View style={[styles.statBox, styles.statBorder]}>
              <Text style={styles.statValue}>Rp 400.000</Text>
              <Text style={styles.statLabel}>Keluar (Bulan Ini)</Text>
            </View>
          </View>
        </View>

        {/* Categories Charts Placeholder */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Alokasi Dana</Text>
          <View style={[styles.chartPlaceholder, { backgroundColor: colors.border }]}>
            <View style={[styles.chartBar, { width: '40%', backgroundColor: '#6366f1' }]} />
            <View style={[styles.chartBar, { width: '25%', backgroundColor: '#ec4899' }]} />
            <View style={[styles.chartBar, { width: '20%', backgroundColor: '#f59e0b' }]} />
            <View style={[styles.chartBar, { width: '15%', backgroundColor: '#94a3b8' }]} />
          </View>
          <View style={styles.legendGrid}>
            <LegendItem color="#6366f1" label="Iuran" />
            <LegendItem color="#ec4899" label="Kegiatan" />
            <LegendItem color="#f59e0b" label="Donasi" />
            <LegendItem color="#94a3b8" label="Lainnya" />
          </View>
        </View>

        {/* Transactions List */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Riwayat Transaksi</Text>
            <TouchableOpacity>
              <Text style={[styles.seeAll, { color: colors.tint }]}>Unduh PDF</Text>
            </TouchableOpacity>
          </View>
          {TRANSACTIONS.map(item => (
            <React.Fragment key={item.id}>
              {renderTransaction({ item })}
            </React.Fragment>
          ))}
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={[styles.fab, { backgroundColor: colors.tint, shadowColor: colors.tint }]}>
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

function LegendItem({ color, label }: { color: string, label: string }) {
  const theme = useColorScheme() ?? 'light';
  const colors = Colors[theme];
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={[styles.legendLabel, { color: colors.tabIconDefault }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'transparent',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  filterButton: {
    padding: 8,
  },
  mainCard: {
    margin: 20,
    borderRadius: 24,
    padding: 24,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  mainCardLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '600',
  },
  mainCardAmount: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    marginVertical: 12,
  },
  statsContainer: {
    flexDirection: 'row',
    marginTop: 16,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: 16,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statBorder: {
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(255,255,255,0.2)',
  },
  statValue: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  statLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 10,
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 32,
    backgroundColor: 'transparent',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: 'transparent',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 16,
  },
  chartPlaceholder: {
    flexDirection: 'row',
    height: 12,
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 16,
  },
  chartBar: {
    height: '100%',
  },
  legendGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    backgroundColor: 'transparent',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '45%',
    marginBottom: 12,
    backgroundColor: 'transparent',
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  legendLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    marginBottom: 12,
    borderWidth: 1,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  transactionInfo: {
    flex: 1,
    marginLeft: 16,
    backgroundColor: 'transparent',
  },
  transactionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  transactionCategory: {
    fontSize: 12,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
});
