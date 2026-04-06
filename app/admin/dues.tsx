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

// Mock Data for Admin Dues Management
const ADMIN_DUES_MASTER = [
  { id: '1', title: 'Iuran Keamanan & Kebersihan', month: 'April 2026', total: 50, paid: 42, amount: 50000, status: 'active' },
  { id: '2', title: 'Iuran Kematian (Sosial)', month: 'April 2026', total: 50, paid: 15, amount: 10000, status: 'active' },
  { id: '3', title: 'Iuran Kas (Perbaikan Balai)', month: 'Maret 2026', total: 50, paid: 50, amount: 100000, status: 'completed' },
  { id: '4', title: 'Iuran Kas Agustusan', month: 'Mei 2026', total: 50, paid: 0, amount: 25000, status: 'scheduled' },
];

export default function AdminDuesManagement() {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('Aktif');

  const filteredCategories = ADMIN_DUES_MASTER.filter(cat => 
    activeTab === 'Semua' || 
    (activeTab === 'Aktif' && cat.status === 'active') || 
    (activeTab === 'Selesai' && cat.status === 'completed')
  );

  return (
    <View style={[styles.container as ViewStyle, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* 🛡️ ELITE ADMIN DUES HEADER */}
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
          <Text style={styles.headerTitle as TextStyle}>Kelola Penagihan</Text>
          <TouchableOpacity style={styles.headerBtn as ViewStyle}>
            <Ionicons name="settings-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={styles.statsOverview as ViewStyle}>
          <View style={styles.statBox as ViewStyle}>
            <Text style={styles.statLabel as TextStyle}>Total Tertagih</Text>
            <Text style={styles.statValue as TextStyle}>Rp 4.2jt</Text>
          </View>
          <View style={styles.statDivider as ViewStyle} />
          <View style={styles.statBox as ViewStyle}>
            <Text style={styles.statLabel as TextStyle}>Masih Tunggakan</Text>
            <Text style={[styles.statValue as TextStyle, { color: '#fecaca' }]}>Rp 1.1jt</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent as ViewStyle}>
        
        {/* 🏷️ FILTER TABS */}
        <View style={styles.tabContainer as ViewStyle}>
          {['Aktif', 'Selesai', 'Semua'].map((tab) => (
            <TouchableOpacity 
              key={tab} 
              style={[styles.tabItem as ViewStyle, activeTab === tab && { backgroundColor: colors.hero }]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText as TextStyle, activeTab === tab && { color: '#fff' }]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 📋 MASTER BILLING LIST */}
        <View style={styles.listSection as ViewStyle}>
          {filteredCategories.map((group) => (
            <AdminBillingCard key={group.id} group={group} />
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ➕ CREATE NEW BILLING FAB */}
      <TouchableOpacity 
        style={[styles.fab as ViewStyle, { backgroundColor: colors.hero }]}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

function AdminBillingCard({ group }: { group: any }) {
  const theme = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const colors = Colors[theme];
  const router = useRouter();
  const progress = (group.paid / group.total) * 100;

  return (
    <TouchableOpacity 
      onPress={() => router.push({ pathname: '/finance/dues/[id]', params: { id: group.id } })}
      style={[styles.billingCard as ViewStyle, { backgroundColor: colors.card }]}
    >
      <View style={styles.cardTop as ViewStyle}>
        <View style={styles.cardHeaderInfo as ViewStyle}>
          <Text style={[styles.cardTitle as TextStyle, { color: colors.text }]}>{group.title}</Text>
          <Text style={styles.cardSub as TextStyle}>{group.month} • Target Rp {group.amount.toLocaleString('id-ID')}</Text>
        </View>
        <TouchableOpacity style={styles.actionBtn as ViewStyle}>
          <Ionicons name="notifications-outline" size={18} color={colors.hero} />
        </TouchableOpacity>
      </View>

      <View style={styles.progressContainer as ViewStyle}>
        <View style={styles.progressLabelRow as ViewStyle}>
          <Text style={styles.progressStats as TextStyle}>{group.paid}/{group.total} Warga Lunas</Text>
          <Text style={[styles.progressPercent as TextStyle, { color: colors.hero }]}>{Math.round(progress)}%</Text>
        </View>
        <View style={styles.progressBarBg as ViewStyle}>
          <View style={[styles.progressBarFill as ViewStyle, { width: `${progress}%`, backgroundColor: colors.hero }]} />
        </View>
      </View>

      <View style={styles.cardFooter as ViewStyle}>
        <TouchableOpacity style={styles.footerAction as ViewStyle}>
          <Ionicons name="create-outline" size={16} color="#64748b" />
          <Text style={styles.footerActionText as TextStyle}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerAction as ViewStyle}>
          <Ionicons name="download-outline" size={16} color="#64748b" />
          <Text style={styles.footerActionText as TextStyle}>Rekap</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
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
    marginBottom: 25,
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
  statsOverview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: 'transparent',
  },
  statBox: { alignItems: 'center', backgroundColor: 'transparent' },
  statLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 11, fontWeight: '700', textTransform: 'uppercase', marginBottom: 4 },
  statValue: { color: '#fff', fontSize: 20, fontWeight: '900' },
  statDivider: { width: 1, height: 35, backgroundColor: 'rgba(255,255,255,0.15)' },
  scrollContent: { padding: 22, paddingTop: 10 },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    borderRadius: 16,
    padding: 5,
    marginBottom: 25,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 8,
  },
  tabItem: { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: 'center' },
  tabText: { fontSize: 12, fontWeight: '700', color: '#64748b' },
  listSection: { backgroundColor: 'transparent' },
  billingCard: {
    padding: 20,
    borderRadius: 28,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 2,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: 'transparent', marginBottom: 16 },
  cardHeaderInfo: { flex: 1, backgroundColor: 'transparent' },
  cardTitle: { fontSize: 15, fontWeight: '800', marginBottom: 4 },
  cardSub: { fontSize: 12, color: '#94a3b8', fontWeight: '600' },
  actionBtn: { width: 36, height: 36, borderRadius: 12, backgroundColor: '#f0fdf4', justifyContent: 'center', alignItems: 'center' },
  progressContainer: { backgroundColor: 'transparent', marginBottom: 16 },
  progressLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8, backgroundColor: 'transparent' },
  progressStats: { fontSize: 12, color: '#64748b', fontWeight: '700' },
  progressPercent: { fontSize: 12, fontWeight: '800' },
  progressBarBg: { height: 8, backgroundColor: '#f1f5f9', borderRadius: 4, overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 4 },
  cardFooter: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#f1f5f9', paddingTop: 12, backgroundColor: 'transparent' },
  footerAction: { flexDirection: 'row', alignItems: 'center', marginRight: 20, backgroundColor: 'transparent' },
  footerActionText: { fontSize: 11, color: '#64748b', fontWeight: '700', marginLeft: 6 },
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
});
