import React, { useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  ViewStyle,
  TextStyle
} from 'react-native';
import { Text, View } from '@/components/Themed';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/Colors';
import { useRouter } from 'expo-router';
import { useColorScheme } from '@/components/useColorScheme';

const DUES_CATEGORIES = [
  { id: '1', title: 'Iuran Keamanan & Kebersihan', month: 'April 2026', total: 50, paid: 42, amount: 50000, deadline: '10 April' },
  { id: '2', title: 'Iuran Kematian (Sosial)', month: 'April 2026', total: 50, paid: 15, amount: 10000, deadline: '15 April' },
  { id: '3', title: 'Iuran Kas (Perbaikan Balai)', month: 'April 2026', total: 50, paid: 50, amount: 100000, deadline: 'Selesai' },
  { id: '4', title: 'Iuran Kas Agustusan', month: 'Mei 2026', total: 50, paid: 0, amount: 25000, deadline: '01 Mei' },
];

export default function DuesScreen() {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  const router = useRouter();
  const [filter, setFilter] = useState('Semua');

  return (
    <SafeAreaView style={[styles.container as ViewStyle, { backgroundColor: colors.background }]}>
      <View style={styles.header as ViewStyle}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton as ViewStyle}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle as TextStyle, { color: colors.text }]}>Daftar Penagihan</Text>
        <TouchableOpacity style={styles.receiptButton as ViewStyle}>
          <Ionicons name="receipt-outline" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchSection as ViewStyle}>
        <View style={[styles.searchBar as ViewStyle, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="search" size={20} color={colors.tabIconDefault} />
          <TextInput 
            placeholder="Cari jenis iuran..." 
            style={[styles.searchInput as TextStyle, { color: colors.text }]}
            placeholderTextColor={colors.tabIconDefault}
          />
        </View>
      </View>

      <View style={styles.filterContainer as ViewStyle}>
        {['Semua', 'Aktif', 'Selesai', 'Mendatang'].map(f => (
          <TouchableOpacity 
            key={f} 
            onPress={() => setFilter(f)}
            style={[
              styles.filterItem as ViewStyle, 
              { backgroundColor: colors.card, borderColor: colors.border },
              filter === f && [styles.filterItemActive as ViewStyle, { backgroundColor: colors.tint, borderColor: colors.tint }]
            ]}
          >
            <Text style={[styles.filterText as TextStyle, { color: colors.tabIconDefault }, filter === f && (styles.filterTextActive as TextStyle)]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listContent as ViewStyle}>
        <View style={[styles.summaryCard as ViewStyle, { backgroundColor: colors.tint, shadowColor: colors.tint }]}>
          <View style={styles.summaryItem as ViewStyle}>
            <Text style={styles.summaryValue as TextStyle}>74%</Text>
            <Text style={styles.summaryLabel as TextStyle}>Total Lunas</Text>
          </View>
          <View style={styles.summaryDivider as ViewStyle} />
          <View style={styles.summaryItem as ViewStyle}>
            <Text style={styles.summaryValue as TextStyle}>Rp 8.4M</Text>
            <Text style={styles.summaryLabel as TextStyle}>Target Dana</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle as TextStyle}>Iuran Aktif</Text>

        {DUES_CATEGORIES.map(category => {
          const progress = (category.paid / category.total) * 100;
          return (
            <TouchableOpacity 
              key={category.id} 
              activeOpacity={0.9}
              onPress={() => router.push({ pathname: '/finance/dues/[id]', params: { id: category.id } })}
              style={[styles.dueItem as ViewStyle, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <View style={styles.dueLeft as ViewStyle}>
                <View style={[styles.avatar as ViewStyle, { backgroundColor: colors.tint + '15' }]}>
                  <Ionicons name="card" size={20} color={colors.tint} />
                </View>
                <View style={styles.dueInfo as ViewStyle}>
                  <Text style={[styles.dueName as TextStyle, { color: colors.text }]}>{category.title}</Text>
                  <Text style={[styles.dueRoom as TextStyle, { color: colors.tabIconDefault }]}>{category.month} • Rp {category.amount.toLocaleString('id-ID')}</Text>
                </View>
              </View>
              <View style={styles.dueRight as ViewStyle}>
                <Text style={[styles.dueAmount as TextStyle, { color: colors.tint }]}>{category.paid}/{category.total}</Text>
                <Text style={styles.subStatusText as TextStyle}>Warga Lunas</Text>
              </View>
              
              {/* Simple progress bar */}
              <View style={styles.miniProgressBg as ViewStyle}>
                <View style={[styles.miniProgressFill as ViewStyle, { width: `${progress}%`, backgroundColor: colors.tint }]} />
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <TouchableOpacity style={[styles.fab as ViewStyle, { backgroundColor: colors.tint, shadowColor: colors.tint }]}>
        <Ionicons name="add-circle" size={28} color="#fff" />
        <Text style={styles.fabText as TextStyle}>Buat Penagihan Baru</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'transparent',
  },
  backButton: { padding: 8 },
  headerTitle: { fontSize: 20, fontWeight: 'bold' },
  receiptButton: { padding: 8 },
  searchSection: { paddingHorizontal: 20, marginBottom: 16, backgroundColor: 'transparent' },
  searchBar: { flexDirection: 'row', alignItems: 'center', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12, borderWidth: 1 },
  searchInput: { flex: 1, marginLeft: 12, fontSize: 14 },
  filterContainer: { flexDirection: 'row', paddingHorizontal: 20, marginBottom: 24, backgroundColor: 'transparent' },
  filterItem: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 8, borderWidth: 1 },
  filterItemActive: { },
  filterText: { fontSize: 12, fontWeight: '600' },
  filterTextActive: { color: '#fff' },
  listContent: { paddingHorizontal: 20, paddingBottom: 100 },
  summaryCard: {
    flexDirection: 'row',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  summaryItem: { flex: 1, alignItems: 'center', backgroundColor: 'transparent' },
  summaryDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.2)' },
  summaryValue: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  summaryLabel: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 4 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 16 },
  dueItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingBottom: 24,
    borderRadius: 20,
    marginBottom: 12,
    borderWidth: 1,
    position: 'relative',
  },
  dueLeft: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'transparent' },
  avatar: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  dueInfo: { marginLeft: 12, backgroundColor: 'transparent' },
  dueName: { fontSize: 14, fontWeight: 'bold', marginBottom: 4 },
  dueRoom: { fontSize: 11 },
  dueRight: { alignItems: 'flex-end', backgroundColor: 'transparent' },
  dueAmount: { fontSize: 15, fontWeight: 'bold' },
  subStatusText: { fontSize: 10, color: '#94a3b8', fontWeight: 'bold' },
  miniProgressBg: {
    position: 'absolute',
    bottom: 0,
    left: 16,
    right: 16,
    height: 4,
    backgroundColor: '#f1f5f9',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    overflow: 'hidden',
  },
  miniProgressFill: { height: '100%' },
  fab: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
    height: 60,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  fabText: { color: '#fff', fontSize: 15, fontWeight: 'bold', marginLeft: 12 },
});
